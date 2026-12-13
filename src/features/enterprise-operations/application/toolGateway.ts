/**
 * MCP-inspired enterprise tool gateway simulation.
 * MCP is an interoperability protocol, not a security boundary.
 * This reference does NOT implement MCP transport; it simulates governed tool invocation.
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  ActionReceipt,
  BoundToolOperation,
  EnterpriseState,
  TicketPriority,
  TicketStatus,
} from '../domain/types';
import {
  assertPermission,
  audit,
  bumpVersion,
  consumeApprovalForOperation,
  hashPayload,
  isAuthorityAllowed,
  requestApproval,
  restoreState,
  snapshotState,
} from './governance';
import { searchKnowledge } from './knowledge';
import { createTicket, updateTicketStatus } from './ticketing';
import { attemptItsmSync } from './integrationCenter';
import { buildClientPortalReport } from './clientPortal';
import { redactSyntheticPii } from './identityGovernance';
import { rejectToolInvocationFromRetrievedText } from './retrievalSafety';

export { rejectToolInvocationFromRetrievedText };

const TICKET_PRIORITIES: TicketPriority[] = ['low', 'medium', 'high', 'critical'];
const TICKET_STATUSES: TicketStatus[] = [
  'new',
  'classified',
  'assigned',
  'in_progress',
  'resolved',
  'reopened',
  'escalated',
  'closed',
];

export interface ToolInvokeInput {
  toolName: string;
  tenantId: string;
  args: Record<string, unknown>;
  idempotencyKey: string;
  approvalId?: string;
  /** When true, L4 tools only prepare an approval request. */
  prepareOnly?: boolean;
  /**
   * Distinguishes AI/tool-driven execution from manual human domain commands.
   * Sensitive AI-driven writes always require the gateway approval path.
   */
  executionSource?: 'ai_tool' | 'human_manual';
}

export interface ToolInvokeResult {
  receipt: ActionReceipt;
  data?: unknown;
  approvalId?: string;
}

function minuteKey(iso: string): string {
  return iso.slice(0, 16);
}

function enforceRateLimit(state: EnterpriseState, toolName: string, limit: number): void {
  const key = `${state.currentIdentity}:${toolName}`;
  const mk = minuteKey(nowIso(state));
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
  args: Record<string, unknown>,
  toolName: string
): void {
  const allowed = new Set(Object.keys(schema));
  for (const k of Object.keys(args)) {
    if (!allowed.has(k)) {
      throw new Error(`Unexpected argument ${k} for ${toolName}`);
    }
  }
  for (const [k, t] of Object.entries(schema)) {
    if (!(k in args)) throw new Error(`Missing required argument: ${k}`);
    const v = args[k];
    if (t === 'string' && typeof v !== 'string') throw new Error(`Argument ${k} must be string`);
    if (t === 'number') {
      if (typeof v !== 'number' || !Number.isFinite(v)) {
        throw new Error(`Argument ${k} must be a finite number`);
      }
    }
    if (t === 'boolean' && typeof v !== 'boolean') throw new Error(`Argument ${k} must be boolean`);
  }

  if (toolName === 'ticket.create') {
    if (!TICKET_PRIORITIES.includes(args.priority as TicketPriority)) {
      throw new Error(`Invalid ticket priority: ${String(args.priority)}`);
    }
    if (typeof args.subject !== 'string' || args.subject.trim().length === 0) {
      throw new Error('subject must be a non-empty string');
    }
  }
  if (toolName === 'ticket.update_status') {
    if (!TICKET_STATUSES.includes(args.status as TicketStatus)) {
      throw new Error(`Invalid ticket status: ${String(args.status)}`);
    }
  }
}

function findIdempotentReceipt(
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
      r.requestingIdentity === state.currentIdentity &&
      (r.status === 'success' || r.status === 'delivery_failed')
  );
}

/**
 * Governed tool invocation with allowlist, tenant/role checks, validation,
 * rate limits, L4 approval binding, scoped idempotency, and audit receipts.
 */
export function invokeTool(state: EnterpriseState, input: ToolInvokeInput): ToolInvokeResult {
  assertPermission(state, 'tool.invoke');
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);

  if (!input.idempotencyKey || input.idempotencyKey.trim().length === 0) {
    throw new Error('idempotencyKey is required');
  }

  const tool = state.tools.find((t) => t.name === input.toolName);
  if (!tool) {
    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: input.toolName,
      idempotencyKey: input.idempotencyKey,
      requestingIdentity: state.currentIdentity,
      status: 'blocked',
      at: nowIso(state),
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

  if (!isAuthorityAllowed(state, tool.requiredAuthority)) {
    throw new Error(
      `Tool ${tool.name} requires L${tool.requiredAuthority} but authorityCap is L${state.meta.authorityCap}`
    );
  }

  validateArgs(tool.inputSchema, input.args, tool.name);
  if (String(input.args.tenantId ?? input.tenantId) !== input.tenantId) {
    throw new Error('Argument tenantId must match invocation tenant');
  }

  enforceRateLimit(state, tool.name, tool.rateLimitPerMinute);

  const payloadHashValue = hashPayload({ tool: tool.name, args: input.args });
  const prior = findIdempotentReceipt(state, input.tenantId, tool.name, input.idempotencyKey);
  if (prior) {
    if (prior.payloadHash !== payloadHashValue) {
      throw new Error(
        'Idempotency key reuse with a different payload is rejected (identity+tenant scoped)'
      );
    }
    return {
      receipt: {
        id: nextEnterpriseId('RCPT'),
        tenantId: input.tenantId,
        toolName: tool.name,
        idempotencyKey: input.idempotencyKey,
        requestingIdentity: state.currentIdentity,
        status: 'duplicate',
        at: nowIso(state),
        detail: `Idempotent replay of ${prior.id}`,
        payloadHash: prior.payloadHash,
      },
      data: { priorReceiptId: prior.id },
    };
  }

  // Conflicting key with blocked/failed prior of different payload
  const anyPrior = state.actionReceipts.find(
    (r) =>
      r.tenantId === input.tenantId &&
      r.toolName === tool.name &&
      r.idempotencyKey === input.idempotencyKey &&
      r.requestingIdentity === state.currentIdentity
  );
  if (anyPrior && anyPrior.payloadHash !== payloadHashValue) {
    throw new Error('Idempotency key reuse with a different payload is rejected');
  }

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

  const source = input.executionSource ?? 'ai_tool';
  if (tool.sensitiveWrite && tool.requiredAuthority === 4) {
    // Sensitive AI/tool-driven writes cannot bypass the approval path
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
        at: nowIso(state),
        detail: `Sensitive write prepared (${source}); awaiting L4 approval consumption`,
        payloadHash: payloadHashValue,
      };
      state.actionReceipts.push(receipt);
      return { receipt, approvalId: apr.id };
    }
  }

  const priorState = snapshotState(state);
  try {
    if (tool.sensitiveWrite && tool.requiredAuthority === 4) {
      if (!input.approvalId) throw new Error('Sensitive write requires approvalId');
      consumeApprovalForOperation(state, input.approvalId, bound);
    }
    const data = executeToolBody(state, tool.name, input.tenantId, input.args);
    bumpVersion(state);

    let status: ActionReceipt['status'] = 'success';
    let detail = `Executed under governed gateway (${source})`;
    if (tool.name === 'integration.itsm_sync' && data && typeof data === 'object') {
      const sync = data as { event?: { status?: string }; projection?: { status?: string } };
      const delivery = sync.event?.status;
      if (delivery === 'delivered') {
        detail = 'Gateway executed; external delivery succeeded';
      } else if (delivery === 'failed' || delivery === 'dead_letter' || delivery === 'retrying') {
        status = 'delivery_failed';
        detail = `Gateway executed attempt; external delivery=${delivery} (not SoR success)`;
      }
    }

    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: tool.name,
      idempotencyKey: input.idempotencyKey,
      approvalId: input.approvalId,
      requestingIdentity: state.currentIdentity,
      status,
      at: nowIso(state),
      detail,
      payloadHash: payloadHashValue,
    };
    state.actionReceipts.push(receipt);
    audit(state, 'tool_executed', `${tool.name}:${receipt.id}:${status}`, input.tenantId);
    return { receipt, data };
  } catch (e) {
    restoreState(state, priorState);
    const msg = e instanceof Error ? e.message : String(e);
    // Policy / governance violations must surface as hard rejections (not soft receipts)
    if (
      /Approval|expired|revoked|consumed|binding|Cross-tenant|not authorized|Authority|stale|separation of duties|Idempotency|Rate limit|Missing required|Unexpected argument|Invalid ticket|Argument |cannot invoke|requires approval/i.test(
        msg
      )
    ) {
      throw e instanceof Error ? e : new Error(msg);
    }
    const receipt: ActionReceipt = {
      id: nextEnterpriseId('RCPT'),
      tenantId: input.tenantId,
      toolName: tool.name,
      idempotencyKey: input.idempotencyKey,
      approvalId: input.approvalId,
      requestingIdentity: state.currentIdentity,
      status: 'failed',
      at: nowIso(state),
      detail: msg,
      payloadHash: payloadHashValue,
    };
    // After rollback, append failure receipt + audit only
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
