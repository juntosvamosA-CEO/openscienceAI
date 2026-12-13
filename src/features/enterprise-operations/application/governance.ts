import { nextEnterpriseId } from '../domain/ids';
import { payloadHash } from '../domain/hash';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  ApprovalRecord,
  AuthorityLevel,
  BoundToolOperation,
  EnterpriseRole,
  EnterpriseState,
} from '../domain/types';
import { AUTHORITY_LABELS } from '../domain/types';

const ROLE_CAN_APPROVE: EnterpriseRole[] = [
  'supervisor',
  'ops_manager',
  'platform_admin',
  'integration_admin',
];

const ROLE_CAN_MUTATE: EnterpriseRole[] = [
  'agent',
  'supervisor',
  'qa_analyst',
  'ops_manager',
  'integration_admin',
  'platform_admin',
];

export function assertRoleCanMutate(state: EnterpriseState): void {
  if (!ROLE_CAN_MUTATE.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} is not authorized for mutating enterprise commands`);
  }
}

export function assertRoleCanApprove(state: EnterpriseState): void {
  if (!ROLE_CAN_APPROVE.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} cannot decide approvals`);
  }
}

export function isAuthorityAllowed(state: EnterpriseState, required: AuthorityLevel): boolean {
  return required <= state.meta.authorityCap;
}

export function bumpVersion(state: EnterpriseState): void {
  state.meta.stateVersion += 1;
}

export function audit(
  state: EnterpriseState,
  action: string,
  detail: string,
  tenantId?: string
): void {
  state.auditEvents.push({
    id: nextEnterpriseId('AUD'),
    tenantId,
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    actorIdentity: state.currentIdentity,
    action,
    detail,
  });
}

export function hashPayload(payload: unknown): string {
  return payloadHash(payload);
}

export function requestApproval(
  state: EnterpriseState,
  tenantId: string,
  actionType: string,
  payloadSummary: string,
  authorityRequired: AuthorityLevel,
  operation?: BoundToolOperation,
  ttlMinutes = 30
): ApprovalRecord {
  assertRoleCanMutate(state);
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);

  if (!isAuthorityAllowed(state, authorityRequired)) {
    throw new Error(
      `Authority L${authorityRequired} (${AUTHORITY_LABELS[authorityRequired]}) exceeds cap L${state.meta.authorityCap}`
    );
  }

  if (authorityRequired === 4 && !operation) {
    throw new Error('L4 Execute-with-approval requires an immutable bound operation descriptor');
  }

  if (operation) {
    if (operation.tenantId !== tenantId) {
      throw new Error('Approval operation tenant mismatch');
    }
    if (operation.stateVersion !== state.meta.stateVersion) {
      throw new Error('Bound operation stateVersion must match current state');
    }
  }

  const now = Date.now();
  const rec: ApprovalRecord = {
    id: nextEnterpriseId('APR'),
    tenantId,
    actionType,
    payloadSummary,
    requestedBy: state.currentRole,
    requestingIdentity: state.currentIdentity,
    authorityRequired,
    status: authorityRequired < 4 ? 'approved' : 'pending',
    operation: operation
      ? {
          ...operation,
          requestingIdentity: state.currentIdentity,
          requestingRole: state.currentRole,
          stateVersion: state.meta.stateVersion,
        }
      : undefined,
    expiresAt: new Date(now + ttlMinutes * 60_000).toISOString(),
  };

  if (authorityRequired < 4) {
    rec.decidedBy = state.currentRole;
    rec.decidedAt = new Date().toISOString();
    rec.reason = `Within L${authorityRequired} ${AUTHORITY_LABELS[authorityRequired]} advisory/prepare scope`;
  }

  state.approvals.push(rec);
  audit(state, 'approval_requested', `${rec.id}:${actionType}:L${authorityRequired}`, tenantId);
  return rec;
}

export function decideApproval(
  state: EnterpriseState,
  approvalId: string,
  decision: 'approved' | 'rejected',
  reason: string
): ApprovalRecord {
  assertRoleCanApprove(state);
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  assertActiveTenant(state, rec.tenantId);
  if (rec.status !== 'pending') throw new Error('Approval already decided, consumed, expired, or revoked');

  if (rec.expiresAt && Date.parse(rec.expiresAt) < Date.now()) {
    rec.status = 'expired';
    throw new Error('Approval expired before decision');
  }

  rec.status = decision;
  rec.decidedBy = state.currentRole;
  rec.decidedAt = new Date().toISOString();
  rec.reason = reason;
  audit(state, `approval_${decision}`, `${rec.id}: ${reason}`, rec.tenantId);
  return rec;
}

export function revokeApproval(state: EnterpriseState, approvalId: string, reason: string): ApprovalRecord {
  assertRoleCanApprove(state);
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  assertActiveTenant(state, rec.tenantId);
  if (rec.status === 'consumed') throw new Error('Cannot revoke consumed approval');
  rec.status = 'revoked';
  rec.reason = reason;
  audit(state, 'approval_revoked', `${rec.id}: ${reason}`, rec.tenantId);
  return rec;
}

/**
 * Consume-once L4 approval bound to tenant, action, target, payload, identity, and state version.
 * Cross-tenant reuse is rejected.
 */
export function consumeApprovalForOperation(
  state: EnterpriseState,
  approvalId: string,
  intended: BoundToolOperation
): ApprovalRecord {
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.authorityRequired !== 4) {
    throw new Error('Only L4 approvals can authorize execute-with-approval actions');
  }
  assertActiveTenant(state, rec.tenantId);
  if (rec.tenantId !== intended.tenantId) {
    throw new Error('Cross-tenant approval reuse rejected');
  }
  if (rec.status === 'consumed') throw new Error('Approval already consumed');
  if (rec.status === 'rejected') throw new Error('Approval was rejected');
  if (rec.status === 'revoked') throw new Error('Approval was revoked');
  if (rec.status === 'expired') throw new Error('Approval expired');
  if (rec.expiresAt && Date.parse(rec.expiresAt) < Date.now()) {
    rec.status = 'expired';
    throw new Error('Approval expired');
  }
  if (rec.status !== 'approved') throw new Error('L4 action blocked: human approval required');
  if (!rec.operation) throw new Error('Approval missing bound operation');

  const b = rec.operation;
  if (
    b.tenantId !== intended.tenantId ||
    b.toolName !== intended.toolName ||
    b.targetId !== intended.targetId ||
    b.payloadHash !== intended.payloadHash ||
    b.actionType !== intended.actionType ||
    b.requestingIdentity !== intended.requestingIdentity
  ) {
    throw new Error('Approval does not match the intended operation (binding mismatch)');
  }
  if (b.stateVersion !== state.meta.stateVersion) {
    throw new Error('Approval is stale relative to enterprise stateVersion');
  }

  rec.status = 'consumed';
  rec.consumedAt = new Date().toISOString();
  audit(state, 'approval_consumed', rec.id, rec.tenantId);
  return rec;
}

export function setRole(state: EnterpriseState, role: EnterpriseRole): void {
  state.currentRole = role;
  audit(state, 'role_set', role, state.currentTenantId);
}

export function setTenant(state: EnterpriseState, tenantId: string): void {
  if (!state.tenants.some((t) => t.id === tenantId)) {
    throw new Error(`Unknown tenant ${tenantId}`);
  }
  const agent = state.agents.find((a) => a.id === state.currentIdentity);
  if (
    state.currentRole !== 'platform_admin' &&
    agent &&
    !agent.tenantIds.includes(tenantId)
  ) {
    throw new Error(`Identity ${state.currentIdentity} cannot switch to tenant ${tenantId}`);
  }
  state.currentTenantId = tenantId;
  audit(state, 'tenant_set', tenantId, tenantId);
}

export function setIdentity(state: EnterpriseState, identityId: string): void {
  const agent = state.agents.find((a) => a.id === identityId);
  if (!agent) throw new Error(`Unknown identity ${identityId}`);
  state.currentIdentity = identityId;
  state.currentRole = agent.role;
  if (!agent.tenantIds.includes(state.currentTenantId) && agent.role !== 'platform_admin') {
    state.currentTenantId = agent.tenantIds[0]!;
  }
  audit(state, 'identity_set', identityId, state.currentTenantId);
}
