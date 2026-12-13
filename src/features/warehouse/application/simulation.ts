import { SeedableRandom } from '../../../lib/seedableRandom';
import { evaluateHardConstraints } from '../domain/constraints';
import { occupancyPct } from '../domain/geometry';
import { tryShortestPathDistanceM } from '../domain/graph';
import { assertPositiveSafeInt } from '../domain/quantities';
import { createSeedWarehouseState } from '../fixtures/seedState';
import { recommendSlots } from './dynamicSlotting';
import type {
  ExperimentArmResult,
  ExperimentPairedDifference,
  StorageLocation,
  WarehouseState,
} from '../domain/types';

export type ExperimentArm = ExperimentArmResult['arm'];

export interface ExperimentParams {
  seeds: number[];
  tasksPerSeed: number;
  productId: string;
  units: number;
  maxTasksPerSeed: number;
  maxSeeds: number;
}

const TIMING = {
  baseCheckSec: 8,
  travelSecPerM: 0.4,
  failedCheckExtraSec: 5,
  handleSuccessSec: 6,
  scanConfirmSec: 3,
} as const;

function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[mid - 1]! + s[mid]!) / 2 : s[mid]!;
}

function stddev(xs: number[]): number {
  if (xs.length < 2) return 0;
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  const v = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / (xs.length - 1);
  return Math.sqrt(v);
}

function ci95HalfWidth(xs: number[]): number | null {
  if (xs.length < 2) return null;
  // Approximate normal CI using t≈1.96 for n≥30; for small n still report as approximate.
  return (1.96 * stddev(xs)) / Math.sqrt(xs.length);
}

interface TrialMetrics {
  searchDurationSec: number;
  failedAttempts: number;
  travelDistanceM: number;
  completed: boolean;
  qualityViolation: boolean;
}

interface ReplicationMetrics {
  meanSearchSec: number;
  meanFailedAttempts: number;
  meanTravelM: number;
  completed: number;
  incomplete: number;
  attempted: number;
  qualityViolations: number;
  totalSearchSec: number;
}

function validateParams(params: ExperimentParams): void {
  if (!Array.isArray(params.seeds) || params.seeds.length === 0) {
    throw new Error('seeds must be a non-empty array');
  }
  if (params.seeds.length > params.maxSeeds) {
    throw new Error(`seeds length exceeds maxSeeds (${params.maxSeeds})`);
  }
  for (const s of params.seeds) {
    if (!Number.isSafeInteger(s)) throw new Error('each seed must be a safe integer');
  }
  assertPositiveSafeInt(params.tasksPerSeed, 'tasksPerSeed');
  assertPositiveSafeInt(params.units, 'units');
  if (params.tasksPerSeed > params.maxTasksPerSeed) {
    throw new Error(`tasksPerSeed exceeds maxTasksPerSeed (${params.maxTasksPerSeed})`);
  }
  if (typeof params.productId !== 'string' || params.productId.length === 0) {
    throw new Error('productId required');
  }
}

/**
 * Policy-only location ordering. Environmental noise uses a separate CRN stream
 * keyed by attempt index so arms share identical exogenous noise for the same attempt.
 */
function orderLocationsForPolicy(
  state: WarehouseState,
  arm: ExperimentArm,
  productId: string,
  units: number,
  policyRng: SeedableRandom
): StorageLocation[] {
  const candidates = state.locations.filter((l) => l.status === 'available' || l.status === 'reserved');

  if (arm === 'A_manual') {
    return policyRng.shuffle([...candidates]);
  }
  if (arm === 'B_visibility') {
    return [...candidates].sort(
      (a, b) => occupancyPct(a) - occupancyPct(b) || a.id.localeCompare(b.id)
    );
  }
  if (arm === 'C_ranked') {
    const ranked = recommendSlots(state, productId, units)
      .filter((c) => c.feasible)
      .map((c) => c.locationId);
    const ordered = ranked
      .map((id) => candidates.find((l) => l.id === id))
      .filter((l): l is StorageLocation => Boolean(l));
    // Append remaining unranked candidates deterministically (same rules for all arms).
    const seen = new Set(ordered.map((l) => l.id));
    for (const l of candidates.sort((a, b) => a.id.localeCompare(b.id))) {
      if (!seen.has(l.id)) ordered.push(l);
    }
    return ordered;
  }
  // D_combined: same hard constraints; congestion-emphasised ranking (policy difference only).
  const ranked = recommendSlots(state, productId, units, 'NODE-DEPOT', {
    congestion: 1.6,
    failedSearch: 1.4,
  })
    .filter((c) => c.feasible)
    .map((c) => c.locationId);
  const ordered = ranked
    .map((id) => candidates.find((l) => l.id === id))
    .filter((l): l is StorageLocation => Boolean(l));
  const seen = new Set(ordered.map((l) => l.id));
  for (const l of candidates.sort((a, b) => a.id.localeCompare(b.id))) {
    if (!seen.has(l.id)) ordered.push(l);
  }
  return ordered;
}

/**
 * Environment noise for attempt k — identical across arms for the same (seed, taskIndex, attemptIndex).
 */
function envNoise(envRng: SeedableRandom, _attemptIndex: number): { travelJitter: number; failJitter: number } {
  return {
    travelJitter: envRng.next() * 3,
    failJitter: envRng.next() * 4,
  };
}

function simulateOneStow(
  state: WarehouseState,
  arm: ExperimentArm,
  productId: string,
  units: number,
  policyRng: SeedableRandom,
  envRng: SeedableRandom
): TrialMetrics {
  const product = state.products.find((p) => p.id === productId);
  if (!product) throw new Error(`Unknown product ${productId}`);

  let searchDurationSec = 0;
  let failedAttempts = 0;
  let travelDistanceM = 0;
  let currentNode = 'NODE-DEPOT';
  let attemptIndex = 0;

  const ordered = orderLocationsForPolicy(state, arm, productId, units, policyRng);

  for (const loc of ordered) {
    const travel = tryShortestPathDistanceM(state.nodes, state.edges, currentNode, loc.graphNodeId);
    if (travel === null) {
      // Unreachable: skip without counting as a capacity failure; still consume tiny policy time.
      searchDurationSec += 1;
      attemptIndex += 1;
      continue;
    }
    const noise = envNoise(envRng, attemptIndex);
    travelDistanceM += travel;
    currentNode = loc.graphNodeId;
    searchDurationSec += TIMING.baseCheckSec + travel * TIMING.travelSecPerM + noise.travelJitter;
    attemptIndex += 1;

    const hard = evaluateHardConstraints(loc, product, units);
    if (!hard.feasible) {
      failedAttempts += 1;
      searchDurationSec += TIMING.failedCheckExtraSec + noise.failJitter;
      continue;
    }

    // Identical quality/safety rules for all arms — no arm-exclusive violation probability.
    loc.occupiedUnits += units;
    loc.occupiedVolumeCm3 += product.unitVolumeCm3 * units;
    if (!Array.isArray(loc.compartmentOccupied) || loc.compartmentOccupied.length !== loc.maxUnits) {
      loc.compartmentOccupied = Array.from({ length: loc.maxUnits }, (_, i) => i < loc.occupiedUnits - units);
    }
    let placed = 0;
    for (let i = 0; i < loc.compartmentOccupied.length && placed < units; i++) {
      if (!loc.compartmentOccupied[i]) {
        loc.compartmentOccupied[i] = true;
        placed += 1;
      }
    }
    const existing = state.occupancy.find((o) => o.locationId === loc.id && o.productId === productId);
    if (existing) existing.units += units;
    else state.occupancy.push({ locationId: loc.id, productId, units });

    searchDurationSec += TIMING.handleSuccessSec + TIMING.scanConfirmSec;

    return {
      searchDurationSec: Math.round(searchDurationSec * 10) / 10,
      failedAttempts,
      travelDistanceM: Math.round(travelDistanceM * 10) / 10,
      completed: true,
      qualityViolation: false,
    };
  }

  // Unsuccessful task: full search effort retained in metrics.
  return {
    searchDurationSec: Math.round(searchDurationSec * 10) / 10,
    failedAttempts,
    travelDistanceM: Math.round(travelDistanceM * 10) / 10,
    completed: false,
    qualityViolation: false,
  };
}

function runReplication(
  arm: ExperimentArm,
  seed: number,
  params: ExperimentParams
): ReplicationMetrics {
  // Identical initial warehouse state for every arm given the same seed.
  const state = createSeedWarehouseState(seed);

  const searches: number[] = [];
  const fails: number[] = [];
  const travels: number[] = [];
  let completed = 0;
  let incomplete = 0;
  let quality = 0;

  for (let i = 0; i < params.tasksPerSeed; i++) {
    // Separate streams: environment CRN vs arm-specific policy RNG (task-keyed).
    const taskEnv = new SeedableRandom(seed * 1_000_003 + 17 + i * 911);
    const taskPolicy = new SeedableRandom(seed * 1_000_003 + 17 + arm.charCodeAt(0) * 97 + i * 913);
    const m = simulateOneStow(state, arm, params.productId, params.units, taskPolicy, taskEnv);
    searches.push(m.searchDurationSec);
    fails.push(m.failedAttempts);
    travels.push(m.travelDistanceM);
    if (m.completed) completed += 1;
    else incomplete += 1;
    if (m.qualityViolation) quality += 1;
  }

  const attempted = params.tasksPerSeed;
  return {
    meanSearchSec: searches.reduce((a, b) => a + b, 0) / attempted,
    meanFailedAttempts: fails.reduce((a, b) => a + b, 0) / attempted,
    meanTravelM: travels.reduce((a, b) => a + b, 0) / attempted,
    completed,
    incomplete,
    attempted,
    qualityViolations: quality,
    totalSearchSec: searches.reduce((a, b) => a + b, 0),
  };
}

function aggregateArm(
  arm: ExperimentArm,
  params: ExperimentParams,
  reps: ReplicationMetrics[]
): ExperimentArmResult {
  const n = reps.length;
  const meanSearches = reps.map((r) => r.meanSearchSec);
  const completed = reps.reduce((s, r) => s + r.completed, 0);
  const incomplete = reps.reduce((s, r) => s + r.incomplete, 0);
  const attempted = reps.reduce((s, r) => s + r.attempted, 0);
  const totalHours = reps.reduce((s, r) => s + r.totalSearchSec, 0) / 3600;
  const throughput =
    completed === 0 || totalHours === 0 ? null : Math.round((completed / totalHours) * 10) / 10;

  return {
    arm,
    seed: params.seeds[0] ?? 0,
    sampleSize: n,
    tasksAttempted: attempted,
    completedTasks: completed,
    incompleteTasks: incomplete,
    completionRate: attempted === 0 ? 0 : Math.round((completed / attempted) * 1000) / 1000,
    searchDurationSecMean: Math.round((meanSearches.reduce((a, b) => a + b, 0) / n) * 10) / 10,
    searchDurationSecMedian: Math.round(median(meanSearches) * 10) / 10,
    failedAttemptsMean:
      Math.round((reps.reduce((s, r) => s + r.meanFailedAttempts, 0) / n) * 100) / 100,
    travelDistanceMMean:
      Math.round((reps.reduce((s, r) => s + r.meanTravelM, 0) / n) * 10) / 10,
    qualityViolations: reps.reduce((s, r) => s + r.qualityViolations, 0),
    simulatedThroughputPerHour: throughput,
    variabilityStdDevSearch: Math.round(stddev(meanSearches) * 10) / 10,
    searchMeanCi95HalfWidth: (() => {
      const hw = ci95HalfWidth(meanSearches);
      return hw === null ? null : Math.round(hw * 10) / 10;
    })(),
  };
}

/** W08 — Simulation Laboratory (paired CRN design). */
export function runStowExperiment(params: Partial<ExperimentParams> = {}): {
  results: ExperimentArmResult[];
  pairedDifferences: ExperimentPairedDifference[];
  assumptions: string[];
  disclaimer: string;
  params: ExperimentParams;
  protocolNotes: string[];
} {
  const resolved: ExperimentParams = {
    seeds: params.seeds ?? [42, 43, 44],
    tasksPerSeed: params.tasksPerSeed ?? 12,
    productId: params.productId ?? 'PRD-S',
    units: params.units ?? 1,
    maxTasksPerSeed: params.maxTasksPerSeed ?? 200,
    maxSeeds: params.maxSeeds ?? 50,
  };
  validateParams(resolved);

  // Probe product exists on default seed
  const probe = createSeedWarehouseState(resolved.seeds[0]!);
  if (!probe.products.some((p) => p.id === resolved.productId)) {
    throw new Error(`Unknown product ${resolved.productId}`);
  }

  const arms: ExperimentArm[] = ['A_manual', 'B_visibility', 'C_ranked', 'D_combined'];
  const repsByArm = new Map<ExperimentArm, ReplicationMetrics[]>();
  for (const arm of arms) repsByArm.set(arm, []);

  // Paired: for each seed, run all arms on identical initial state / task count.
  for (const seed of resolved.seeds) {
    for (const arm of arms) {
      repsByArm.get(arm)!.push(runReplication(arm, seed, resolved));
    }
  }

  const results = arms.map((arm) => aggregateArm(arm, resolved, repsByArm.get(arm)!));

  const baseline = 'A_manual' as const;
  const pairedDifferences: ExperimentPairedDifference[] = arms
    .filter((a) => a !== baseline)
    .map((treatment) => {
      const baseReps = repsByArm.get(baseline)!;
      const treatReps = repsByArm.get(treatment)!;
      const nPairs = baseReps.length;
      let searchDelta = 0;
      let failDelta = 0;
      let completionDelta = 0;
      for (let i = 0; i < nPairs; i++) {
        searchDelta += treatReps[i]!.meanSearchSec - baseReps[i]!.meanSearchSec;
        failDelta += treatReps[i]!.meanFailedAttempts - baseReps[i]!.meanFailedAttempts;
        const bRate = baseReps[i]!.completed / baseReps[i]!.attempted;
        const tRate = treatReps[i]!.completed / treatReps[i]!.attempted;
        completionDelta += tRate - bRate;
      }
      return {
        baselineArm: baseline,
        treatmentArm: treatment,
        meanSearchDeltaSec: Math.round((searchDelta / nPairs) * 10) / 10,
        meanFailedAttemptsDelta: Math.round((failDelta / nPairs) * 100) / 100,
        completionRateDelta: Math.round((completionDelta / nPairs) * 1000) / 1000,
        nPairs,
        note: 'Paired differences on common seeds; synthetic only — not measured facility improvements.',
      };
    });

  return {
    results,
    pairedDifferences,
    assumptions: [
      'Identical seeded initial warehouse state across arms (paired design)',
      'Workload size identical per seed; policy RNG separated from environment CRN',
      'Manual search uses Fisher–Yates shuffle (not random sort comparator)',
      'Identical hard safety/quality constraints for all arms',
      'No arm-exclusive quality-violation probability',
      'Sample size = replications (seeds); within-replication tasks are not independent',
      'Timing includes travel, scan/check, failed-attempt handling, and success confirm',
      'Throughput is null when undefined (no completed work / zero time) — never coerced to 0',
    ],
    disclaimer:
      'Synthetic experimental results for methodology demonstration only. Not measured facility improvements. Policy differences only — do not attribute deltas to confounded assumptions.',
    params: resolved,
    protocolNotes: [
      'Common random numbers: environment noise keyed by (seed, taskIndex, attemptIndex).',
      'Policy stream differs by arm so selection order can diverge without contaminating exogenous noise.',
      'Incomplete tasks remain in reported completion rates and timing totals.',
    ],
  };
}

export function persistExperimentResults(state: WarehouseState, results: ExperimentArmResult[]): void {
  state.experimentResults = results;
  state.meta.stateVersion += 1;
  state.auditLog.push({
    at: new Date().toISOString(),
    actorRole: state.currentRole,
    action: 'experiment_run',
    detail: `Stored ${results.length} arm results (synthetic paired design)`,
  });
}
