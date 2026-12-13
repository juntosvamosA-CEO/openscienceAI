import { SeedableRandom } from '../../../lib/seedableRandom';
import { evaluateHardConstraints } from '../domain/constraints';
import { occupancyPct } from '../domain/geometry';
import { shortestPathDistanceM } from '../domain/graph';
import { createSeedWarehouseState } from '../fixtures/seedState';
import { recommendSlots } from './dynamicSlotting';
import type { ExperimentArmResult, WarehouseState } from '../domain/types';

export type ExperimentArm = ExperimentArmResult['arm'];

export interface ExperimentParams {
  seeds: number[];
  tasksPerSeed: number;
  productId: string;
  units: number;
}

function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid];
}

function stddev(xs: number[]): number {
  if (xs.length < 2) return 0;
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  const v = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / (xs.length - 1);
  return Math.sqrt(v);
}

interface TrialMetrics {
  searchDurationSec: number;
  failedAttempts: number;
  travelDistanceM: number;
  completed: boolean;
  qualityViolation: boolean;
}

/**
 * Simulates one stow under an experimental arm with equivalent initial state (seeded).
 * Arms differ only in information / recommendation policy.
 */
function simulateOneStow(
  state: WarehouseState,
  arm: ExperimentArm,
  productId: string,
  units: number,
  rng: SeedableRandom
): TrialMetrics {
  const product = state.products.find((p) => p.id === productId);
  if (!product) throw new Error(`Unknown product ${productId}`);

  const available = state.locations.filter((l) => l.status === 'available');
  let searchDurationSec = 0;
  let failedAttempts = 0;
  let travelDistanceM = 0;
  let qualityViolation = false;
  let currentNode = 'NODE-DEPOT';

  let ordered = [...available];

  if (arm === 'A_manual') {
    // Random walk search order (deterministic via rng)
    ordered = [...available].sort((a, b) => {
      const ra = rng.next();
      const rb = rng.next();
      return ra - rb || a.id.localeCompare(b.id);
    });
  } else if (arm === 'B_visibility') {
    // Prefer lower occupancy zones / locations
    ordered = [...available].sort(
      (a, b) => occupancyPct(a) - occupancyPct(b) || a.id.localeCompare(b.id)
    );
  } else if (arm === 'C_ranked') {
    const ranked = recommendSlots(state, productId, units)
      .filter((c) => c.feasible)
      .map((c) => c.locationId);
    ordered = ranked
      .map((id) => available.find((l) => l.id === id)!)
      .filter(Boolean);
  } else {
    // D_combined: ranked + congestion-aware re-sort
    const ranked = recommendSlots(state, productId, units, 'NODE-DEPOT', {
      congestion: 1.6,
      failedSearch: 1.4,
    })
      .filter((c) => c.feasible)
      .map((c) => c.locationId);
    ordered = ranked
      .map((id) => available.find((l) => l.id === id)!)
      .filter(Boolean);
  }

  for (const loc of ordered) {
    const travel = shortestPathDistanceM(state.nodes, state.edges, currentNode, loc.graphNodeId);
    travelDistanceM += travel;
    currentNode = loc.graphNodeId;
    searchDurationSec += 8 + travel * 0.4 + rng.next() * 3;

    const hard = evaluateHardConstraints(loc, product, units);
    if (!hard.feasible) {
      failedAttempts += 1;
      searchDurationSec += 5 + rng.next() * 4;
      continue;
    }

    // Success — mutate occupancy for subsequent tasks in same seed run
    loc.occupiedUnits += units;
    loc.occupiedVolumeCm3 += product.unitVolumeCm3 * units;
    const existing = state.occupancy.find((o) => o.locationId === loc.id && o.productId === productId);
    if (existing) existing.units += units;
    else state.occupancy.push({ locationId: loc.id, productId, units });

    // Rare quality violation if operator force-fits under high pressure (manual only bias)
    if (arm === 'A_manual' && occupancyPct(loc) > 90 && rng.next() < 0.05) {
      qualityViolation = true;
    }

    return {
      searchDurationSec: Math.round(searchDurationSec * 10) / 10,
      failedAttempts,
      travelDistanceM: Math.round(travelDistanceM * 10) / 10,
      completed: true,
      qualityViolation,
    };
  }

  return {
    searchDurationSec: Math.round(searchDurationSec * 10) / 10,
    failedAttempts,
    travelDistanceM: Math.round(travelDistanceM * 10) / 10,
    completed: false,
    qualityViolation: false,
  };
}

function runArm(arm: ExperimentArm, params: ExperimentParams): ExperimentArmResult {
  const searches: number[] = [];
  const fails: number[] = [];
  const travels: number[] = [];
  let completed = 0;
  let quality = 0;

  for (const seed of params.seeds) {
    const state = createSeedWarehouseState(seed);
    const rng = new SeedableRandom(seed + arm.charCodeAt(0));
    for (let i = 0; i < params.tasksPerSeed; i++) {
      const m = simulateOneStow(state, arm, params.productId, params.units, rng);
      searches.push(m.searchDurationSec);
      fails.push(m.failedAttempts);
      travels.push(m.travelDistanceM);
      if (m.completed) completed += 1;
      if (m.qualityViolation) quality += 1;
    }
  }

  const n = searches.length;
  const meanSearch = searches.reduce((a, b) => a + b, 0) / Math.max(1, n);
  const totalHours = searches.reduce((a, b) => a + b, 0) / 3600;
  const throughput = totalHours === 0 ? null : completed / totalHours;

  return {
    arm,
    seed: params.seeds[0] ?? 0,
    sampleSize: n,
    searchDurationSecMean: Math.round(meanSearch * 10) / 10,
    searchDurationSecMedian: Math.round(median(searches) * 10) / 10,
    failedAttemptsMean: Math.round((fails.reduce((a, b) => a + b, 0) / Math.max(1, n)) * 100) / 100,
    travelDistanceMMean: Math.round((travels.reduce((a, b) => a + b, 0) / Math.max(1, n)) * 10) / 10,
    completedTasks: completed,
    qualityViolations: quality,
    simulatedThroughputPerHour: throughput === null ? 0 : Math.round(throughput * 10) / 10,
    variabilityStdDevSearch: Math.round(stddev(searches) * 10) / 10,
  };
}

/** W08 — Simulation Laboratory */
export function runStowExperiment(params: Partial<ExperimentParams> = {}): {
  results: ExperimentArmResult[];
  assumptions: string[];
  disclaimer: string;
  params: ExperimentParams;
} {
  const resolved: ExperimentParams = {
    seeds: params.seeds ?? [42, 43, 44],
    tasksPerSeed: params.tasksPerSeed ?? 12,
    productId: params.productId ?? 'PRD-S',
    units: params.units ?? 1,
  };

  if (resolved.seeds.length === 0) throw new Error('seeds must be non-empty');
  if (resolved.tasksPerSeed < 1) throw new Error('tasksPerSeed must be >= 1');

  const arms: ExperimentArm[] = ['A_manual', 'B_visibility', 'C_ranked', 'D_combined'];
  const results = arms.map((arm) => runArm(arm, resolved));

  return {
    results,
    assumptions: [
      'Equivalent synthetic initial state per seed across arms',
      'Search duration model is synthetic (travel + attempt penalties)',
      'No claim that synthetic deltas equal measured warehouse improvements',
      'Volume alone does not prove fit; hard constraints enforced',
    ],
    disclaimer:
      'Synthetic experimental results for methodology demonstration only. Not measured facility improvements.',
    params: resolved,
  };
}

export function persistExperimentResults(state: WarehouseState, results: ExperimentArmResult[]): void {
  state.experimentResults = results;
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'experiment_run',
    detail: `Stored ${results.length} arm results (synthetic)`,
  });
}
