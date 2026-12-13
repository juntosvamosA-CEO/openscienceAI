/**
 * MCP-inspired enterprise tool gateway simulation.
 * MCP is an interoperability protocol, not a security boundary.
 * This reference does NOT implement MCP transport; it simulates governed tool invocation.
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  ActionReceipt,
  BoundToolOperation,
  EnterpriseState,
  TicketPriority,
  TicketStatus,
} from '../domain/types';
import {
  assertRoleCanMutate,
  audit,
  bumpVersion,
  consumeApprovalForOperation,
  hashPayload,
  requestApproval,
} from './governance';
import { searchKnowledge } from './knowledge';
import { createTicket, updateTicketStatus } from './ticketing';
import { attemptItsmSync } from './integrationCenter';
import { buildClientPortalReport } from './clientPortal';
import { redactSyntheticPii } from './identityGovernance';
import { rejectToolInvocationFromRetrievedText } from './retrievalSafety';

export { rejectToolInvocationFromRetrievedText };

export interface ToolInvokeInput {
  toolName: string;
  tenantId: string;
  args: Record<string, unknown>;
  idempotencyKey: string;
  approvalId?: string;
  /** When true, L4 tools only prepare an approval request. */
  prepareOnly?: boolean;
}

export interface ToolInvokeResult {
  receipt: ActionReceipt;
  data?: unknown;
  approvalId?: string;
}

function minuteKey(d = new Date()): string {
  return `${d.toISOString().slice(0, 16)}`;
}

function enforceRateLimit(state: EnterpriseState, toolName: string, limit: number): void {
  const key = `${state.currentIdentity}:${toolName}`;
  const mk = minuteKey();
  const bucket = state.toolRateBuckets[key];
  if (!bucket || bucket.minuteKey !== mk) {
    state.toolRateBuckets[key] = { minuteKey: mk, count: 1 };
    return;
  }
  if (bucket.count >= limit) {
    throw new Error(`Rate limit exceeded for ${toolName} (${limit}/min)`);
  }
  bucket.count += 1;
}

function validateArgs(
  schema: Record<string, 'string' | 'number' | 'boolean'>,
  args: Record<string, unknown>
): void {
  for (const [k, t] of Object.entries(schema)) {
    if (!(k in args)) throw new Error(`Missing required argument: ${k}`);
    const v = args[k];
    if (t === 'string' && typeof v !== 'string') throw new Error(`Argument ${k} must be string`);
    if (t === 'number' && typeof v !== 'number') throw new Error(`Argument ${k} must be number`);
    if (t === 'boolean' && typeof v !== 'boolean') throw new Error(`Argument ${k} must be boolean`);
  }
}

function findDuplicate(
  state: EnterpriseState,
  tenantId: string,
  toolName: string,
  idempotencyKey: string
): ActionReceipt | undefined {
  return state.actionReceipts.find(
    (r) =>
      r.tenantId === tenantId &&
      r.toolName === toolName &&
      r.idempotencyKey === idempotencyKey &&
      r.status === 'success'
  );
}

/**
 * Governed tool invocation with allowlist, tenant/role checks, validation,
 * rate limits, L4 approval binding, idempotency, and audit receipts.
 * Retrieved knowledge text must NEVER directly invoke tools — callers must
 * pass structured args from the application layer, not from document bodies.
 */
export function invokeTool(state: EnterpriseState, input: ToolInvokeInput): ToolInvokeResult {
  assertRoleCanMutate(state);
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);

  const tool = state.tools.find((t) => t.name === input.toolName);
  if (!tool) {
    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: input.toolName,
      idempotencyKey: input.idempotencyKey,
      requestingIdentity: state.currentIdentity,
      status: 'blocked',
      at: new Date().toISOString(),
      detail: 'Tool not on allowlist',
      payloadHash: hashPayload(input.args),
    };
    state.actionReceipts.push(receipt);
    audit(state, 'tool_blocked', receipt.detail, input.tenantId);
    return { receipt };
  }

  if (!tool.allowedRoles.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} cannot invoke ${tool.name}`);
  }

  validateArgs(tool.inputSchema, input.args);
  if (String(input.args.tenantId ?? input.tenantId) !== input.tenantId) {
    throw new Error('Argument tenantId must match invocation tenant');
  }

  enforceRateLimit(state, tool.name, tool.rateLimitPerMinute);

  const dup = findDuplicate(state, input.tenantId, tool.name, input.idempotencyKey);
  if (dup) {
    return {
      receipt: {
        id: nextEnterpriseId('RCPT'),
        tenantId: input.tenantId,
        toolName: tool.name,
        idempotencyKey: input.idempotencyKey,
        requestingIdentity: state.currentIdentity,
        status: 'duplicate',
        at: new Date().toISOString(),
        detail: `Idempotent replay of ${dup.id}`,
        payloadHash: dup.payloadHash,
      },
      data: { priorReceiptId: dup.id },
    };
  }

  const payloadHashValue = hashPayload({ tool: tool.name, args: input.args });
  const targetId = String(
    input.args.ticketId ?? input.args.targetId ?? input.args.query ?? tool.name
  );

  const bound: BoundToolOperation = {
    tenantId: input.tenantId,
    toolName: tool.name,
    targetId,
    payloadHash: payloadHashValue,
    requestingIdentity: state.currentIdentity,
    requestingRole: state.currentRole,
    stateVersion: state.meta.stateVersion,
    actionType: tool.name,
  };

  if (tool.sensitiveWrite && tool.requiredAuthority === 4) {
    if (input.prepareOnly || !input.approvalId) {
      const apr = requestApproval(
        state,
        input.tenantId,
        tool.name,
        JSON.stringify(input.args).slice(0, 200),
        4,
        bound
      );
      const receipt: ActionReceipt = {
        id: nextEnterpriseId('RCPT'),
        tenantId: input.tenantId,
        toolName: tool.name,
        idempotencyKey: input.idempotencyKey,
        approvalId: apr.id,
        requestingIdentity: state.currentIdentity,
        status: 'blocked',
        at: new Date().toISOString(),
        detail: 'Sensitive write prepared; awaiting L4 approval consumption',
        payloadHash: payloadHashValue,
      };
      state.actionReceipts.push(receipt);
      return { receipt, approvalId: apr.id };
    }
    consumeApprovalForOperation(state, input.approvalId, bound);
  }

  try {
    const data = executeToolBody(state, tool.name, input.tenantId, input.args);
    bumpVersion(state);
    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: tool.name,
      idempotencyKey: input.idempotencyKey,
      approvalId: input.approvalId,
      requestingIdentity: state.currentIdentity,
      status: 'success',
      at: new Date().toISOString(),
      detail: 'Executed under governed gateway',
      payloadHash: payloadHashValue,
    };
    state.actionReceipts.push(receipt);
    audit(state, 'tool_executed', `${tool.name}:${receipt.id}`, input.tenantId);
    return { receipt, data };
  } catch (e) {
    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: tool.name,
      idempotencyKey: input.idempotencyKey,
      approvalId: input.approvalId,
      requestingIdentity: state.currentIdentity,
      status: 'failed',
      at: new Date().toISOString(),
      detail: e instanceof Error ? e.message : String(e),
      payloadHash: payloadHashValue,
    };
    state.actionReceipts.push(receipt);
    audit(state, 'tool_failed', receipt.detail, input.tenantId);
    return { receipt };
  }
}

function executeToolBody(
  state: EnterpriseState,
  toolName: string,
  tenantId: string,
  args: Record<string, unknown>
): unknown {
  switch (toolName) {
    case 'knowledge.search':
      return searchKnowledge(state, tenantId, String(args.query));
    case 'ticket.create':
      return createTicket(state, {
        tenantId,
        subject: String(args.subject),
        priority: args.priority as TicketPriority,
        category: 'general',
      });
    case 'ticket.update_status':
      return updateTicketStatus(
        state,
        tenantId,
        String(args.ticketId),
        args.status as TicketStatus
      );
    case 'integration.itsm_sync':
      return attemptItsmSync(state, tenantId, String(args.ticketId));
    case 'report.export_client':
      return buildClientPortalReport(state, tenantId);
    case 'privacy.redact_preview':
      return redactSyntheticPii(String(args.text));
    default:
      throw new Error(`No executor for ${toolName}`);
  }
}

