import { nextWarehouseId } from '../domain/ids';
import { shortestPathDistanceM } from '../domain/graph';
import { applyPick, applyStow } from '../domain/inventory';
import { evaluateHardConstraints } from '../domain/constraints';
import type { WarehouseRole, WarehouseState } from '../domain/types';
import { assertHumanApprovalBoundary, requestApproval } from './governance';

export function setRole(state: WarehouseState, role: WarehouseRole): void {
  state.currentRole = role;
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: role,
    action: 'role_set',
    detail: role,
  });
}

export function recordFailedAttempt(
  state: WarehouseState,
  taskId: string,
  locationId: string,
  reason: 'no_capacity' | 'dimension_mismatch' | 'restriction' | 'unavailable' | 'safety'
): void {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) throw new Error(`Unknown task ${taskId}`);
  const attempt = {
    id: nextWarehouseId('FAIL'),
    taskId,
    locationId,
    reason,
    at: new Date().toISOString(),
  };
  state.failedAttempts.push(attempt);
  task.failedAttempts += 1;
}

/**
 * Attempt stow at a location. Records failure attempts when hard constraints fail.
 * Optional L3 approval gate for forced assignment.
 */
export function attemptStow(
  state: WarehouseState,
  taskId: string,
  locationId: string,
  opts?: { approvalId?: string; forceWithL3?: boolean }
): { ok: boolean; reasons?: string[] } {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) throw new Error(`Unknown task ${taskId}`);
  if (task.kind !== 'stow') throw new Error('Task is not a stow task');
  if (task.status === 'completed') throw new Error('Task already completed');

  const product = state.products.find((p) => p.id === task.productId);
  if (!product) throw new Error(`Unknown product ${task.productId}`);
  const loc = state.locations.find((l) => l.id === locationId);
  if (!loc) throw new Error(`Unknown location ${locationId}`);

  if (opts?.forceWithL3) {
    if (!opts.approvalId) throw new Error('L3 force stow requires approvalId');
    assertHumanApprovalBoundary(state, opts.approvalId);
  }

  const hard = evaluateHardConstraints(loc, product, task.units);
  if (!hard.feasible) {
    const reasonMap: Record<string, 'no_capacity' | 'dimension_mismatch' | 'restriction' | 'unavailable' | 'safety'> = {
      insufficient_volume: 'no_capacity',
      insufficient_unit_slots: 'no_capacity',
      dimension_mismatch: 'dimension_mismatch',
      storage_restriction: 'restriction',
      location_unavailable: 'unavailable',
      safety_blocked: 'safety',
    };
    recordFailedAttempt(state, taskId, locationId, reasonMap[hard.reasons[0]] ?? 'no_capacity');
    task.searchDurationSec += 12;
    return { ok: false, reasons: hard.reasons };
  }

  const from = 'NODE-DEPOT';
  const travel = shortestPathDistanceM(state.nodes, state.edges, from, loc.graphNodeId);
  applyStow(state, locationId, product, task.units);
  task.assignedLocationId = locationId;
  task.status = 'completed';
  task.completedAt = new Date().toISOString();
  task.travelDistanceM += travel;
  task.searchDurationSec += Math.round(8 + travel * 0.4);

  const container = task.containerId ? state.containers.find((c) => c.id === task.containerId) : undefined;
  if (container) {
    const left = (container.unitsByProduct[task.productId] ?? 0) - task.units;
    container.unitsByProduct[task.productId] = Math.max(0, left);
  }

  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'stow_completed',
    detail: `${taskId} → ${locationId}`,
  });
  return { ok: true };
}

export function completePick(state: WarehouseState, taskId: string): void {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) throw new Error(`Unknown task ${taskId}`);
  if (task.kind !== 'pick') throw new Error('Task is not a pick task');
  if (!task.assignedLocationId) throw new Error('Pick task missing location');
  applyPick(state, task.assignedLocationId, task.productId, task.units);
  const loc = state.locations.find((l) => l.id === task.assignedLocationId)!;
  task.travelDistanceM = shortestPathDistanceM(state.nodes, state.edges, 'NODE-DEPOT', loc.graphNodeId);
  task.status = 'completed';
  task.completedAt = new Date().toISOString();
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'pick_completed',
    detail: taskId,
  });
}

export function requestSlottingAction(
  state: WarehouseState,
  summary: string
): ReturnType<typeof requestApproval> {
  return requestApproval(state, 'slotting_rebalance', summary, 'L3');
}

export function updateSlottingWeights(
  state: WarehouseState,
  weights: Partial<WarehouseState['slottingWeights']>
): void {
  state.slottingWeights = { ...state.slottingWeights, ...weights };
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'slotting_weights_updated',
    detail: JSON.stringify(state.slottingWeights),
  });
}
