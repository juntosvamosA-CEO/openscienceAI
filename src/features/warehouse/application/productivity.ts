import { occupancyPct } from '../domain/geometry';
import { assertNonNegativeFinite } from '../domain/quantities';
import type { ProductivityContext, ProductivityModelParams, WarehouseState } from '../domain/types';

const DISCLAIMER =
  'Illustrative context-adjusted model only. Residual is a diagnostic process signal — not causal evidence of worker performance, ranking, or employment decisions. Anonymous synthetic operator IDs only. Coefficients are not empirically calibrated.';

export const DEFAULT_PRODUCTIVITY_PARAMS: ProductivityModelParams = {
  // Configurable synthetic bases — deliberately NOT field-reported facility targets.
  syntheticStowBasePerHour: 200,
  syntheticPickBasePerHour: 100,
};

/**
 * Field-reported benchmarks are qualitative evidence (see EVID-WH-002).
 * Exact numeric targets are omitted here to reduce indirect re-identification risk.
 */
export const FIELD_REPORTED_BENCHMARK_NOTE = {
  evidenceClass: 'User-Reported' as const,
  note:
    'Trainers reportedly described pick/stow productivity targets as difficult to meet consistently under variable conditions. Exact numeric targets are withheld from the executable model; use configurable synthetic bases for illustration only.',
};

/**
 * W06 — Productivity Intelligence (strictly illustrative).
 */
export function analyzeProductivity(
  state: WarehouseState,
  operatorId: string,
  observedCompletedPerHour: number | null,
  params: Partial<ProductivityModelParams> = {}
): ProductivityContext {
  const model = { ...DEFAULT_PRODUCTIVITY_PARAMS, ...params };

  if (observedCompletedPerHour !== null) {
    if (!Number.isFinite(observedCompletedPerHour)) {
      throw new Error('observedCompletedPerHour must be finite or null');
    }
    assertNonNegativeFinite(observedCompletedPerHour, 'observedCompletedPerHour');
  }

  const operatorTasks = state.tasks.filter((t) => t.operatorId === operatorId && t.status === 'completed');
  if (operatorTasks.length === 0 || observedCompletedPerHour === null) {
    return {
      operatorId,
      workloadKind: 'unavailable',
      observedRatePerHour: observedCompletedPerHour,
      expectedRatePerHour: null,
      residualDiagnostic: null,
      drivers: [],
      unavailableReason:
        operatorTasks.length === 0
          ? 'No completed tasks for operator — expected rate unavailable'
          : 'Observed rate not provided',
      disclaimer: DISCLAIMER,
    };
  }

  const stowCount = operatorTasks.filter((t) => t.kind === 'stow').length;
  const pickCount = operatorTasks.filter((t) => t.kind === 'pick').length;
  const workloadKind =
    stowCount > 0 && pickCount > 0 ? 'mixed' : stowCount > 0 ? 'stow' : pickCount > 0 ? 'pick' : 'unavailable';

  const meanOcc =
    state.locations.reduce((s, l) => s + occupancyPct(l), 0) / Math.max(1, state.locations.length);
  const meanTravel =
    operatorTasks.reduce((s, t) => s + t.travelDistanceM, 0) / operatorTasks.length;
  const meanFail =
    operatorTasks.reduce((s, t) => s + t.failedAttempts, 0) / operatorTasks.length;
  const downtimeSec = state.equipmentDelays.reduce((s, e) => s + e.delaySec, 0);
  const mixWeight =
    workloadKind === 'mixed'
      ? (stowCount * model.syntheticStowBasePerHour + pickCount * model.syntheticPickBasePerHour) /
        (stowCount + pickCount)
      : workloadKind === 'pick'
        ? model.syntheticPickBasePerHour
        : model.syntheticStowBasePerHour;

  // Illustrative coefficients — not calibrated to facility data.
  const occPenalty = meanOcc * 0.8;
  const travelPenalty = meanTravel * 0.4;
  const failPenalty = meanFail * 12;
  const downtimePenalty = (downtimeSec / 3600) * mixWeight;
  const expected = Math.max(10, mixWeight - occPenalty - travelPenalty - failPenalty - downtimePenalty);
  const residual = observedCompletedPerHour - expected;

  return {
    operatorId,
    workloadKind,
    observedRatePerHour: observedCompletedPerHour,
    expectedRatePerHour: Math.round(expected * 10) / 10,
    residualDiagnostic: Math.round(residual * 10) / 10,
    drivers: [
      { factor: 'task_mix_base', contribution: Math.round(mixWeight * 10) / 10, note: 'Synthetic base for stow/pick/mix' },
      { factor: 'occupancy', contribution: Math.round(occPenalty * 10) / 10, note: 'Context friction proxy' },
      { factor: 'travel_distance', contribution: Math.round(travelPenalty * 10) / 10, note: 'Cycle-time proxy' },
      { factor: 'failed_attempts', contribution: Math.round(failPenalty * 10) / 10, note: 'Search friction proxy' },
      { factor: 'equipment_delay', contribution: Math.round(downtimePenalty * 10) / 10, note: 'Non-productive time' },
    ],
    disclaimer: DISCLAIMER,
  };
}

/** @deprecated Use FIELD_REPORTED_BENCHMARK_NOTE + DEFAULT_PRODUCTIVITY_PARAMS */
export const REPORTED_TARGETS = {
  ...FIELD_REPORTED_BENCHMARK_NOTE,
  picksPerHour: null as number | null,
  stowsPerHour: null as number | null,
};
