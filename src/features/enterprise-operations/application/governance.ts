import { nextEnterpriseId } from '../domain/ids';
import { payloadHash } from '../domain/hash';
import { nowIso, nowMs } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  ApprovalRecord,
  AuthorityLevel,
  BoundToolOperation,
  EnterpriseState,
} from '../domain/types';
import { AUTHORITY_LABELS } from '../domain/types';
import {
  AUTH_SIMULATION_DISCLAIMER,
  assertPermission,
  effectiveRole,
  roleMayDecideApproval,
} from './permissions';

export { AUTH_SIMULATION_DISCLAIMER, assertPermission, effectiveRole };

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
    at: nowIso(state),
    actorRole: effectiveRole(state),
    actorIdentity: state.currentIdentity,
    action,
    detail,
  });
}

export function hashPayload(payload: unknown): string {
  return payloadHash(payload);
}

/** Deep clone + restore for atomic domain/gateway mutations. */
export function snapshotState(state: EnterpriseState): EnterpriseState {
  return structuredClone(state);
}

export function restoreState(state: EnterpriseState, prior: EnterpriseState): void {
  const keys = Object.keys(prior) as Array<keyof EnterpriseState>;
  for (const k of keys) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state as any)[k] = (prior as any)[k];
  }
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
  assertPermission(state, 'approval.request');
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
    if (operation.requestingIdentity !== state.currentIdentity) {
      throw new Error('Bound operation requestingIdentity must match session identity');
    }
  }

  const role = effectiveRole(state);
  const rec: ApprovalRecord = {
    id: nextEnterpriseId('APR'),
    tenantId,
    actionType,
    payloadSummary,
    requestedBy: role,
    requestingIdentity: state.currentIdentity,
    authorityRequired,
    status: authorityRequired < 4 ? 'approved' : 'pending',
    operation: operation
      ? {
          ...operation,
          requestingIdentity: state.currentIdentity,
          requestingRole: role,
          stateVersion: state.meta.stateVersion,
        }
      : undefined,
    expiresAt: new Date(nowMs(state) + ttlMinutes * 60_000).toISOString(),
  };

  if (authorityRequired < 4) {
    rec.decidedBy = role;
    rec.decidedAt = nowIso(state);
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
  assertPermission(state, 'approval.decide');
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  assertActiveTenant(state, rec.tenantId);
  assertAgentTenantAccess(state, rec.tenantId);
  if (!roleMayDecideApproval(state, rec.actionType)) {
    throw new Error(`Role ${effectiveRole(state)} cannot decide approvals for ${rec.actionType}`);
  }
  if (rec.status !== 'pending') throw new Error('Approval already decided, consumed, expired, or revoked');

  if (rec.expiresAt && Date.parse(rec.expiresAt) < nowMs(state)) {
    rec.status = 'expired';
    throw new Error('Approval expired before decision');
  }

  // Separation of duties: requester cannot approve their own L4 request
  if (
    rec.authorityRequired === 4 &&
    rec.requestingIdentity === state.currentIdentity &&
    effectiveRole(state) !== 'platform_admin'
  ) {
    throw new Error('Requester cannot approve their own L4 request (separation of duties)');
  }

  rec.status = decision;
  rec.decidedBy = effectiveRole(state);
  rec.decidedAt = nowIso(state);
  rec.reason = reason;
  audit(state, `approval_${decision}`, `${rec.id}: ${reason}`, rec.tenantId);
  return rec;
}

export function revokeApproval(state: EnterpriseState, approvalId: string, reason: string): ApprovalRecord {
  assertPermission(state, 'approval.revoke');
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  assertActiveTenant(state, rec.tenantId);
  assertAgentTenantAccess(state, rec.tenantId);
  if (!roleMayDecideApproval(state, rec.actionType)) {
    throw new Error(`Role ${effectiveRole(state)} cannot revoke approvals for ${rec.actionType}`);
  }
  if (rec.status === 'consumed') throw new Error('Cannot revoke consumed approval');
  if (rec.status === 'expired' || rec.status === 'revoked') {
    throw new Error(`Approval already ${rec.status}`);
  }
  rec.status = 'revoked';
  rec.reason = reason;
  audit(state, 'approval_revoked', `${rec.id}: ${reason}`, rec.tenantId);
  return rec;
}

/**
 * Consume-once L4 approval bound to tenant, action, target, payload, identity, and state version.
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
  assertAgentTenantAccess(state, rec.tenantId);
  if (rec.tenantId !== intended.tenantId) {
    throw new Error('Cross-tenant approval reuse rejected');
  }
  if (rec.status === 'consumed') throw new Error('Approval already consumed');
  if (rec.status === 'rejected') throw new Error('Approval was rejected');
  if (rec.status === 'revoked') throw new Error('Approval was revoked');
  if (rec.status === 'expired') throw new Error('Approval expired');
  if (rec.expiresAt && Date.parse(rec.expiresAt) < nowMs(state)) {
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
  // Executor must be the original requester (bound identity) unless platform_admin executes on behalf
  if (
    intended.requestingIdentity !== state.currentIdentity &&
    effectiveRole(state) !== 'platform_admin'
  ) {
    throw new Error('Only the requesting identity (or platform_admin) may execute the bound approval');
  }
  if (b.stateVersion !== state.meta.stateVersion) {
    throw new Error('Approval is stale relative to enterprise stateVersion');
  }

  rec.status = 'consumed';
  rec.consumedAt = nowIso(state);
  audit(state, 'approval_consumed', rec.id, rec.tenantId);
  return rec;
}

/**
 * Educational identity switch — role is always derived from the identity.
 * Arbitrary role elevation is not permitted.
 */
export function setIdentity(state: EnterpriseState, identityId: string): void {
  assertPermission(state, 'identity.switch');
  const agent = state.agents.find((a) => a.id === identityId);
  if (!agent) throw new Error(`Unknown identity ${identityId}`);
  if (!agent.active) throw new Error(`Identity ${identityId} is inactive`);
  state.currentIdentity = identityId;
  state.currentRole = agent.role;
  if (!agent.tenantIds.includes(state.currentTenantId) && agent.role !== 'platform_admin') {
    state.currentTenantId = agent.tenantIds[0]!;
  }
  audit(state, 'identity_set', identityId, state.currentTenantId);
}

export function setTenant(state: EnterpriseState, tenantId: string): void {
  assertPermission(state, 'tenant.switch');
  if (!state.tenants.some((t) => t.id === tenantId)) {
    throw new Error(`Unknown tenant ${tenantId}`);
  }
  const agent = state.agents.find((a) => a.id === state.currentIdentity);
  if (!agent) throw new Error(`Unknown identity ${state.currentIdentity}`);
  if (agent.role !== 'platform_admin' && !agent.tenantIds.includes(tenantId)) {
    throw new Error(`Identity ${state.currentIdentity} cannot switch to tenant ${tenantId}`);
  }
  state.currentTenantId = tenantId;
  audit(state, 'tenant_set', tenantId, tenantId);
}

/**
 * @deprecated Role elevation is blocked. Use setIdentity — role follows the identity.
 */
export function setRole(_state: EnterpriseState, _role: string): never {
  throw new Error(
    'Arbitrary role elevation is blocked. Switch identity instead; effective permissions derive from the selected identity.'
  );
}
