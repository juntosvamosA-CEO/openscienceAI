import { occupancyPct } from '../domain/geometry';
import type { ProductivityContext, WarehouseState } from '../domain/types';

const DISCLAIMER =
  'Context-adjusted estimates support process diagnosis only. They do not establish individual responsibility, ranking, or employment decisions. Anonymous synthetic operator IDs only.';

/**
 * W06 — Productivity Intelligence
 * Decomposes observed throughput against context drivers.
 */
export function analyzeProductivity(
  state: WarehouseState,
  operatorId: string,
  observedCompletedPerHour: number
): ProductivityContext {
  if (!(observedCompletedPerHour >= 0) || Number.isNaN(observedCompletedPerHour)) {
    throw new Error('observedCompletedPerHour must be a non-negative number');
  }

  const operatorTasks = state.tasks.filter((t) => t.operatorId === operatorId && t.status === 'completed');
  const meanOcc =
    state.locations.reduce((s, l) => s + occupancyPct(l), 0) / Math.max(1, state.locations.length);
  const meanTravel =
    operatorTasks.length === 0
      ? 30
      : operatorTasks.reduce((s, t) => s + t.travelDistanceM, 0) / operatorTasks.length;
  const meanFail =
    operatorTasks.length === 0
      ? 1
      : operatorTasks.reduce((s, t) => s + t.failedAttempts, 0) / operatorTasks.length;
  const downtimeSec = state.equipmentDelays.reduce((s, e) => s + e.delaySec, 0);

  // Simple transparent expected-rate model (synthetic coefficients).
  const base = operatorTasks.some((t) => t.kind === 'pick') ? 120 : 260;
  const occPenalty = meanOcc * 0.8;
  const travelPenalty = meanTravel * 0.4;
  const failPenalty = meanFail * 12;
  const downtimePenalty = (downtimeSec / 3600) * base;
  const expected = Math.max(10, base - occPenalty - travelPenalty - failPenalty - downtimePenalty);
  const variance = observedCompletedPerHour - expected;

  return {
    operatorId,
    observedRatePerHour: observedCompletedPerHour,
    expectedRatePerHour: Math.round(expected * 10) / 10,
    variance: Math.round(variance * 10) / 10,
    drivers: [
      { factor: 'occupancy', contribution: Math.round(occPenalty * 10) / 10, note: 'Higher occupancy → more search friction' },
      { factor: 'travel_distance', contribution: Math.round(travelPenalty * 10) / 10, note: 'Longer paths consume cycle time' },
      { factor: 'failed_attempts', contribution: Math.round(failPenalty * 10) / 10, note: 'Failed location checks' },
      { factor: 'equipment_delay', contribution: Math.round(downtimePenalty * 10) / 10, note: 'Non-productive downtime' },
    ],
    disclaimer: DISCLAIMER,
  };
}

/** Field-reported targets (trainer-reported; not statistically validated). */
export const REPORTED_TARGETS = {
  picksPerHour: 120,
  stowsPerHour: 260,
  evidenceClass: 'User-Reported' as const,
  note: 'Trainer-reported approximate targets from August 2026 immersion. Not validated distributions.',
};
