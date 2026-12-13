import { nextWarehouseId } from '../domain/ids';
import type { AutonomyLevel, ApprovalRecord, WarehouseRole, WarehouseState } from '../domain/types';

const LEVEL_ORDER: AutonomyLevel[] = ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'];

export function autonomyRank(level: AutonomyLevel): number {
  return LEVEL_ORDER.indexOf(level);
}

export function isAutonomyAllowed(state: WarehouseState, required: AutonomyLevel): boolean {
  return autonomyRank(required) <= autonomyRank(state.meta.autonomyCap);
}

const ROLE_CAN_APPROVE: WarehouseRole[] = ['team_leader', 'ops_manager', 'control_room', 'platform_admin'];

/**
 * W12 — Governance
 * Simulated access controls, evidence provenance, human approvals, autonomy gates.
 * L4–L5 remain conceptual: reference cap is L3.
 */
export function requestApproval(
  state: WarehouseState,
  actionType: string,
  payloadSummary: string,
  autonomyRequired: AutonomyLevel
): ApprovalRecord {
  if (!isAutonomyAllowed(state, autonomyRequired)) {
    throw new Error(
      `Autonomy ${autonomyRequired} exceeds reference cap ${state.meta.autonomyCap}. L4–L5 require independent safety validation.`
    );
  }
  if (autonomyRank(autonomyRequired) >= autonomyRank('L4')) {
    throw new Error('L4/L5 actions are conceptual only in this reference implementation');
  }

  const rec: ApprovalRecord = {
    id: nextWarehouseId('APR'),
    actionType,
    payloadSummary,
    requestedBy: state.currentRole,
    autonomyRequired,
    status: autonomyRequired === 'L0' || autonomyRequired === 'L1' || autonomyRequired === 'L2'
      ? 'pending'
      : 'pending',
  };

  // L0–L2 can proceed as recommendations without approval; L3 requires human approval.
  if (autonomyRank(autonomyRequired) < autonomyRank('L3')) {
    rec.status = 'approved';
    rec.decidedBy = state.currentRole;
    rec.decidedAt = new Date().toISOString();
    rec.reason = 'Within L0–L2 advisory scope';
  }

  state.approvals.push(rec);
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'approval_requested',
    detail: `${rec.id}:${actionType}:${autonomyRequired}`,
  });
  return rec;
}

export function decideApproval(
  state: WarehouseState,
  approvalId: string,
  decision: 'approved' | 'rejected',
  reason: string
): ApprovalRecord {
  if (!ROLE_CAN_APPROVE.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} cannot decide approvals`);
  }
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.status !== 'pending') throw new Error('Approval already decided');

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

export function assertHumanApprovalBoundary(
  state: WarehouseState,
  approvalId: string
): void {
  const rec = state.approvals.find((a) => a.id === approvalId);
  if (!rec) throw new Error(`Unknown approval ${approvalId}`);
  if (rec.autonomyRequired === 'L3' && rec.status !== 'approved') {
    throw new Error('L3 action blocked: human approval required');
  }
}

export function responsibleAiLimitations(): string[] {
  return [
    'Purpose limitation: process improvement, not employee surveillance',
    'Data minimization: anonymous synthetic operator IDs only',
    'No automated employment discipline or ranking',
    'Human oversight required for L3 actions',
    'Explainability required for slotting recommendations',
    'Model drift monitoring required before any production use',
    'Hard separation from PLC / safety-critical industrial controls',
    'Legal/DPIA review required before worker-data processing in production',
    'L4–L5 conceptual only until independent safety validation',
  ];
}

export function roleCanAccessModule(role: WarehouseRole, moduleId: string): boolean {
  if (role === 'viewer') return ['W01', 'W02', 'W11', 'W12'].includes(moduleId);
  if (role === 'operator') return !['W10', 'W12'].includes(moduleId) || moduleId === 'W12';
  return true;
}
