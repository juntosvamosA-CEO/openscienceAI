import { nextWarehouseId } from '../domain/ids';
import { tryShortestPathDistanceM } from '../domain/graph';
import {
  applyPick,
  applyStow,
  assertGlobalInventoryConsistent,
  containerUnitsOnHand,
} from '../domain/inventory';
import { evaluateHardConstraints } from '../domain/constraints';
import { assertPositiveSafeInt } from '../domain/quantities';
import type {
  ApprovalOperation,
  StowExecutionMode,
  WarehouseRole,
  WarehouseState,
} from '../domain/types';
import {
  assertRoleCanMutate,
  consumeApprovalForOperation,
  requestApproval,
} from './governance';

function bumpVersion(state: WarehouseState): void {
  state.meta.stateVersion += 1;
}

/** Deep-clone helper for atomic rollback of mutating commands. */
function snapshot(state: WarehouseState): WarehouseState {
  return structuredClone(state);
}

function restore(state: WarehouseState, prior: WarehouseState): void {
  const keys = Object.keys(prior) as Array<keyof WarehouseState>;
  for (const k of keys) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state as any)[k] = (prior as any)[k];
  }
}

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
  reason:
    | 'no_capacity'
    | 'dimension_mismatch'
    | 'restriction'
    | 'unavailable'
    | 'safety'
    | 'reserved_for_other_product'
    | 'spatial_fragmentation'
): void {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) throw new Error(`Unknown task ${taskId}`);
  state.failedAttempts.push({
    id: nextWarehouseId('FAIL'),
    taskId,
    locationId,
    reason: reason === 'reserved_for_other_product' || reason === 'spatial_fragmentation' ? 'unavailable' : reason,
    at: new Date().toISOString(),
  });
  task.failedAttempts += 1;
}

export function requestBoundStowApproval(
  state: WarehouseState,
  taskId: string,
  locationId: string
): ReturnType<typeof requestApproval> {
  assertRoleCanMutate(state);
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) throw new Error(`Unknown task ${taskId}`);
  if (task.kind !== 'stow') throw new Error('Task is not a stow task');
  const operation: ApprovalOperation = {
    taskId,
    productId: task.productId,
    units: task.units,
    destinationLocationId: locationId,
    actionType: 'stow_assign',
    requestingRole: state.currentRole,
    stateVersion: state.meta.stateVersion,
  };
  return requestApproval(
    state,
    'stow_assign',
    `Stow ${taskId} → ${locationId} (${task.units}×${task.productId})`,
    'L3',
    operation
  );
}

/**
 * Attempt stow with transactional integrity.
 * - executionMode 'manual': operator-chosen location; no L3 approval.
 * - executionMode 'recommendation': system recommendation-driven; bound L3 approval required.
 * Safety-blocked locations cannot be overridden by approval.
 */
export function attemptStow(
  state: WarehouseState,
  taskId: string,
  locationId: string,
  opts?: {
    approvalId?: string;
    /** @deprecated use executionMode: 'recommendation' */
    requireL3?: boolean;
    executionMode?: StowExecutionMode;
  }
): { ok: boolean; reasons?: string[] } {
  assertRoleCanMutate(state);
  const prior = snapshot(state);
  try {
    const mode: StowExecutionMode =
      opts?.executionMode ??
      (opts?.requireL3 || opts?.approvalId ? 'recommendation' : 'manual');

    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) throw new Error(`Unknown task ${taskId}`);
    if (task.kind !== 'stow') throw new Error('Task is not a stow task');
    if (task.status === 'completed') throw new Error('Task already completed');
    if (task.status === 'cancelled') throw new Error('Task cancelled');
    assertPositiveSafeInt(task.units, 'task.units');

    const product = state.products.find((p) => p.id === task.productId);
    if (!product) throw new Error(`Unknown product ${task.productId}`);
    const loc = state.locations.find((l) => l.id === locationId);
    if (!loc) throw new Error(`Unknown location ${locationId}`);

    if (mode === 'recommendation') {
      if (!opts?.approvalId) {
        throw new Error('Recommendation-driven stow requires a bound L3 approvalId');
      }
    }

    if (task.containerId) {
      const available = containerUnitsOnHand(state, task.containerId, task.productId);
      if (available < task.units) {
        throw new Error('Insufficient inbound container inventory for stow');
      }
    }

    const hard = evaluateHardConstraints(loc, product, task.units);
    if (!hard.feasible) {
      if (hard.reasons.includes('safety_blocked')) {
        // Absolute: approval cannot override safety.
        recordFailedAttempt(state, taskId, locationId, 'safety');
        task.searchDurationSec += 12;
        bumpVersion(state);
        return { ok: false, reasons: hard.reasons };
      }
      if (mode === 'recommendation') {
        // Even with approval, hard constraints (reserved, fit, etc.) still apply.
        recordFailedAttempt(
          state,
          taskId,
          locationId,
          (hard.reasons[0] as 'no_capacity') ?? 'no_capacity'
        );
        task.searchDurationSec += 12;
        bumpVersion(state);
        return { ok: false, reasons: [...hard.reasons, 'approval_cannot_override_hard_constraints'] };
      }
      const reasonMap: Record<string, 'no_capacity' | 'dimension_mismatch' | 'restriction' | 'unavailable' | 'safety' | 'reserved_for_other_product' | 'spatial_fragmentation'> = {
        insufficient_volume: 'no_capacity',
        insufficient_unit_slots: 'no_capacity',
        dimension_mismatch: 'dimension_mismatch',
        storage_restriction: 'restriction',
        location_unavailable: 'unavailable',
        safety_blocked: 'safety',
        reserved_for_other_product: 'reserved_for_other_product',
        spatial_fragmentation: 'spatial_fragmentation',
      };
      recordFailedAttempt(state, taskId, locationId, reasonMap[hard.reasons[0]!] ?? 'no_capacity');
      task.searchDurationSec += 12;
      bumpVersion(state);
      return { ok: false, reasons: hard.reasons };
    }

    if (mode === 'recommendation') {
      consumeApprovalForOperation(state, opts!.approvalId!, {
        taskId,
        productId: task.productId,
        units: task.units,
        destinationLocationId: locationId,
        actionType: 'stow_assign',
        requestingRole: state.currentRole,
        stateVersion: state.meta.stateVersion,
      });
    }

    const travel =
      tryShortestPathDistanceM(state.nodes, state.edges, 'NODE-DEPOT', loc.graphNodeId) ??
      (() => {
        throw new Error('Destination location unreachable from depot');
      })();

    applyStow(state, locationId, product, task.units);

    if (task.containerId) {
      const container = state.containers.find((c) => c.id === task.containerId)!;
      const left = (container.unitsByProduct[task.productId] ?? 0) - task.units;
      if (left < 0) throw new Error('Container inventory underflow');
      container.unitsByProduct[task.productId] = left;
    }

    task.assignedLocationId = locationId;
    task.status = 'completed';
    task.completedAt = new Date().toISOString();
    task.travelDistanceM += travel;
    task.searchDurationSec += Math.round(8 + travel * 0.4 + 9);

    assertGlobalInventoryConsistent(state);
    bumpVersion(state);
    state.auditLog.push({
      at: new Date().toISOString(),
      actorRole: state.currentRole,
      action: 'stow_completed',
      detail: `${taskId} → ${locationId} [${mode}]`,
    });
    return { ok: true };
  } catch (e) {
    restore(state, prior);
    throw e;
  }
}

export function completePick(state: WarehouseState, taskId: string): void {
  assertRoleCanMutate(state);
  const prior = snapshot(state);
  try {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) throw new Error(`Unknown task ${taskId}`);
    if (task.kind !== 'pick') throw new Error('Task is not a pick task');
    if (task.status === 'completed') throw new Error('Task already completed');
    if (task.status === 'cancelled') throw new Error('Task cancelled');
    if (!task.assignedLocationId) throw new Error('Pick task missing location');
    assertPositiveSafeInt(task.units, 'task.units');

    applyPick(state, task.assignedLocationId, task.productId, task.units);
    const loc = state.locations.find((l) => l.id === task.assignedLocationId)!;
    const travel = tryShortestPathDistanceM(state.nodes, state.edges, 'NODE-DEPOT', loc.graphNodeId);
    if (travel === null) throw new Error('Pick location unreachable from depot');
    task.travelDistanceM = travel;
    task.status = 'completed';
    task.completedAt = new Date().toISOString();
    assertGlobalInventoryConsistent(state);
    bumpVersion(state);
    state.auditLog.push({
      at: new Date().toISOString(),
      actorRole: state.currentRole,
      action: 'pick_completed',
      detail: taskId,
    });
  } catch (e) {
    restore(state, prior);
    throw e;
  }
}

export function requestSlottingAction(
  state: WarehouseState,
  summary: string,
  operation?: ApprovalOperation
): ReturnType<typeof requestApproval> {
  assertRoleCanMutate(state);
  if (!operation) {
    // Advisory-only path requires explicit bound op for L3.
    throw new Error('L3 slotting action requires a bound ApprovalOperation');
  }
  return requestApproval(state, operation.actionType, summary, 'L3', operation);
}

export function updateSlottingWeights(
  state: WarehouseState,
  weights: Partial<WarehouseState['slottingWeights']>
): void {
  assertRoleCanMutate(state);
  const next = { ...state.slottingWeights, ...weights };
  for (const [k, v] of Object.entries(next)) {
    if (!Number.isFinite(v) || (v as number) < 0) {
      throw new Error(`Invalid slotting weight ${k}: must be finite and >= 0`);
    }
  }
  state.slottingWeights = next;
  bumpVersion(state);
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'slotting_weights_updated',
    detail: JSON.stringify(state.slottingWeights),
  });
}
