import { nextWarehouseId } from '../domain/ids';
import type {
  ApprovalOperation,
  ApprovalRecord,
  AutonomyLevel,
  WarehouseRole,
  WarehouseState,
} from '../domain/types';

/** Aligned with field blueprint progressive authority model. */
export const AUTONOMY_LABELS: Record<AutonomyLevel, string> = {
  L0: 'Observe',
  L1: 'Explain',
  L2: 'Recommend',
  L3: 'Human-approved action',
  L4: 'Constrained automation',
  L5: 'Autonomous orchestration',
};

const LEVEL_ORDER: AutonomyLevel[] = ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'];

export function parseAutonomyLevel(raw: string): AutonomyLevel {
  if ((LEVEL_ORDER as string[]).includes(raw)) return raw as AutonomyLevel;
  throw new Error(`Invalid autonomy level: ${raw}`);
}

export function autonomyRank(level: AutonomyLevel): number {
  return LEVEL_ORDER.indexOf(level);
}

export function isAutonomyAllowed(state: WarehouseState, required: AutonomyLevel): boolean {
  return autonomyRank(required) <= autonomyRank(state.meta.autonomyCap);
}

const ROLE_CAN_APPROVE: WarehouseRole[] = ['team_leader', 'ops_manager', 'control_room', 'platform_admin'];

const ROLE_CAN_MUTATE: WarehouseRole[] = [
  'operator',
  'team_leader',
  'problem_solver',
  'control_room',
  'ops_manager',
  'platform_admin',
];

export function assertRoleCanMutate(state: WarehouseState): void {
  if (!ROLE_CAN_MUTATE.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} is not authorized for mutating warehouse commands`);
  }
}

export function assertRoleCanApprove(state: WarehouseState): void {
  if (!ROLE_CAN_APPROVE.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} cannot decide approvals`);
  }
}

function operationsEqual(a: ApprovalOperation, b: ApprovalOperation): boolean {
  return (
    a.taskId === b.taskId &&
    a.productId === b.productId &&
    a.units === b.units &&
    a.destinationLocationId === b.destinationLocationId &&
    a.actionType === b.actionType &&
    a.stateVersion === b.stateVersion
  );
}

/**
 * W12 — Governance
 * L0 Observe · L1 Explain · L2 Recommend · L3 Human-approved action
 * L4 Constrained automation · L5 Autonomous orchestration (conceptual only)
 */
export function requestApproval(
  state: WarehouseState,
  actionType: string,
  payloadSummary: string,
  autonomyRequired: AutonomyLevel | string,
  operation?: ApprovalOperation
): ApprovalRecord {
  const level = typeof autonomyRequired === 'string' ? parseAutonomyLevel(autonomyRequired) : autonomyRequired;

  if (autonomyRank(level) >= autonomyRank('L4')) {
    throw new Error(
      'L4/L5 actions are conceptual only in this reference implementation and must not execute'
    );
  }
  if (!isAutonomyAllowed(state, level)) {
    throw new Error(
      `Autonomy ${level} (${AUTONOMY_LABELS[level]}) exceeds reference cap ${state.meta.autonomyCap}`
    );
  }

  if (level === 'L3' && !operation) {
    throw new Error('L3 approvals require an immutable bound operation descriptor');
  }

  const rec: ApprovalRecord = {
    id: nextWarehouseId('APR'),
    actionType,
    payloadSummary,
    requestedBy: state.currentRole,
    autonomyRequired: level,
    status: 'pending',
    operation: operation
      ? {
          ...operation,
          requestingRole: state.currentRole,
          stateVersion: state.meta.stateVersion,
        }
      : undefined,
  };

  // L0–L2 advisory scope auto-acknowledged; L3 stays pending until human decision.
  if (autonomyRank(level) < autonomyRank('L3')) {
    rec.status = 'approved';
    rec.decidedBy = state.currentRole;
    rec.decidedAt = new Date().toISOString();
    rec.reason = `Within ${level} ${AUTONOMY_LABELS[level]} advisory scope`;
  }

  state.approvals.push(rec);
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'approval_requested',
    detail: `${rec.id}:${actionType}:${level}`,
  });
  return rec;
}

export function decideApproval(
  state: WarehouseState,
  approvalId: string,
  decision: 'approved' | 'rejected',
  reason: string
): ApprovalRecord {
  assertRoleCanApprove(state);
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.status !== 'pending') throw new Error('Approval already decided or consumed');

  rec.status = decision;
  rec.decidedBy = state.currentRole;
  rec.decidedAt = new Date().toISOString();
  rec.reason = reason;
  state.auditLog.push({
    at: rec.decidedAt,
    actorRole: state.currentRole,
    action: `approval_${decision}`,
    detail: `${rec.id}: ${reason}`,
  });
  return rec;
}

/**
 * Validates and consumes an L3 approval for an exact bound operation.
 * Rejects stale, unrelated, reused, or unapproved records.
 */
export function consumeApprovalForOperation(
  state: WarehouseState,
  approvalId: string,
  intended: ApprovalOperation
): ApprovalRecord {
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.autonomyRequired !== 'L3') {
    throw new Error('Only L3 approvals can authorize human-approved actions');
  }
  if (rec.status === 'consumed') throw new Error('Approval already consumed');
  if (rec.status === 'rejected') throw new Error('Approval was rejected');
  if (rec.status !== 'approved') throw new Error('L3 action blocked: human approval required');
  if (!rec.operation) throw new Error('Approval missing bound operation');

  const bound: ApprovalOperation = {
    ...rec.operation,
    requestingRole: rec.operation.requestingRole,
  };
  const intendedNorm: ApprovalOperation = {
    ...intended,
    requestingRole: bound.requestingRole,
    stateVersion: bound.stateVersion,
  };
  // Compare operational fields; stateVersion must match current or bound version check below.
  if (
    bound.taskId !== intended.taskId ||
    bound.productId !== intended.productId ||
    bound.units !== intended.units ||
    bound.destinationLocationId !== intended.destinationLocationId ||
    bound.actionType !== intended.actionType
  ) {
    throw new Error('Approval does not match the intended operation (unrelated reuse rejected)');
  }
  if (bound.stateVersion !== state.meta.stateVersion) {
    throw new Error('Approval is stale relative to warehouse stateVersion');
  }
  void operationsEqual;
  void intendedNorm;

  rec.status = 'consumed';
  rec.consumedAt = new Date().toISOString();
  state.auditLog.push({
    at: rec.consumedAt,
    actorRole: state.currentRole,
    action: 'approval_consumed',
    detail: rec.id,
  });
  return rec;
}

/** @deprecated Prefer consumeApprovalForOperation for L3 execution. */
export function assertHumanApprovalBoundary(state: WarehouseState, approvalId: string): void {
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.autonomyRequired === 'L3' && rec.status !== 'approved') {
    throw new Error('L3 action blocked: human approval required');
  }
  if (rec.status === 'consumed') throw new Error('Approval already consumed');
}

export function responsibleAiLimitations(): string[] {
  return [
    'Purpose limitation: process improvement, not employee surveillance',
    'Data minimization: anonymous synthetic operator IDs only',
    'No automated employment discipline or ranking',
    'Human oversight required for L3 Human-approved actions',
    'Explainability required for slotting recommendations',
    'Model drift monitoring required before any production use',
    'Hard separation from PLC / safety-critical industrial controls',
    'Safety constraints cannot be overridden by human approval',
    'Legal/DPIA review required before worker-data processing in production',
    'L4 Constrained automation / L5 Autonomous orchestration are conceptual only',
  ];
}

export function roleCanAccessModule(role: WarehouseRole, moduleId: string): boolean {
  if (role === 'viewer') return ['W01', 'W02', 'W11', 'W12'].includes(moduleId);
  if (role === 'operator') return moduleId !== 'W10';
  return true;
}
