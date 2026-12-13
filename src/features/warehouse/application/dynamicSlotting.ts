import { evaluateHardConstraints } from '../domain/constraints';
import { occupancyPct } from '../domain/geometry';
import { tryShortestPathDistanceM } from '../domain/graph';
import { assertPositiveSafeInt } from '../domain/quantities';
import type {
  Product,
  SlottingCandidate,
  SlottingRecommendation,
  SlottingWeights,
  WarehouseState,
} from '../domain/types';

function aisleZoneId(state: WarehouseState, aisleId: string): string {
  const aisle = state.aisles.find((a) => a.id === aisleId);
  if (!aisle) throw new Error(`Unknown aisle ${aisleId}`);
  return aisle.zoneId;
}

function zoneOccupancyMean(state: WarehouseState, zoneId: string): number {
  const locs = state.locations.filter((l) => aisleZoneId(state, l.aisleId) === zoneId);
  if (locs.length === 0) return 0;
  return locs.reduce((s, l) => s + occupancyPct(l), 0) / locs.length;
}

export function assertFiniteNonNegativeWeights(w: SlottingWeights): void {
  for (const [k, v] of Object.entries(w)) {
    if (!Number.isFinite(v) || v < 0) {
      throw new Error(`Invalid objective weight ${k}: must be finite and >= 0`);
    }
  }
}

/**
 * Normalize heterogeneous components to roughly comparable scales before weighting.
 * Travel (m), risks (unitless proxies) are divided by reference scales — documented, not claimed optimal.
 */
function normalizeComponents(raw: SlottingRecommendation['components']): SlottingRecommendation['components'] {
  return {
    travelCost: raw.travelCost / 50, // ~50m reference aisle walk
    failedSearchRisk: raw.failedSearchRisk / 5,
    congestionCost: raw.congestionCost / 5,
    futurePickCost: raw.futurePickCost / 5,
    balancingCost: raw.balancingCost / 5,
  };
}

/**
 * Transparent constrained slotting — heuristic ranking, not a proven mathematical optimum.
 */
export function recommendSlots(
  state: WarehouseState,
  productId: string,
  units: number,
  fromNodeId = 'NODE-DEPOT',
  weights?: Partial<SlottingWeights>
): SlottingCandidate[] {
  const product = state.products.find((p) => p.id === productId);
  if (!product) throw new Error(`Unknown product ${productId}`);
  assertPositiveSafeInt(units, 'units');

  const w: SlottingWeights = { ...state.slottingWeights, ...weights };
  assertFiniteNonNegativeWeights(w);

  const candidates: SlottingCandidate[] = [];
  const feasible: SlottingRecommendation[] = [];

  for (const loc of state.locations) {
    const hard = evaluateHardConstraints(loc, product, units);
    if (!hard.feasible) {
      candidates.push({ locationId: loc.id, feasible: false, reasons: hard.reasons });
      continue;
    }

    const travel = tryShortestPathDistanceM(state.nodes, state.edges, fromNodeId, loc.graphNodeId);
    if (travel === null) {
      candidates.push({ locationId: loc.id, feasible: false, reasons: ['unreachable'] });
      continue;
    }
    const returnTravel =
      tryShortestPathDistanceM(state.nodes, state.edges, loc.graphNodeId, 'NODE-DEPOT') ?? travel;

    const occ = occupancyPct(loc);
    const raw = {
      travelCost: travel,
      failedSearchRisk: occ / 20 + (loc.maxUnits - loc.occupiedUnits <= 1 ? 2 : 0),
      congestionCost: loc.congestionScore / 20,
      futurePickCost: (product.expectedPickFrequency / 10) * returnTravel * 0.05,
      balancingCost: zoneOccupancyMean(state, aisleZoneId(state, loc.aisleId)) / 25,
    };
    const norm = normalizeComponents(raw);

    const score =
      w.travel * norm.travelCost +
      w.failedSearch * norm.failedSearchRisk +
      w.congestion * norm.congestionCost +
      w.futurePick * norm.futurePickCost +
      w.balancing * norm.balancingCost;

    const explanation = [
      `travel ${raw.travelCost.toFixed(1)}m (norm ${norm.travelCost.toFixed(2)})`,
      `failed-search risk ${raw.failedSearchRisk.toFixed(2)}`,
      `congestion ${raw.congestionCost.toFixed(2)}`,
      `future-pick ${raw.futurePickCost.toFixed(2)}`,
      `balance ${raw.balancingCost.toFixed(2)}`,
      `weighted score ${score.toFixed(3)} — heuristic recommendation, not proven global optimum`,
    ].join('; ');

    feasible.push({
      locationId: loc.id,
      feasible: true,
      score,
      rank: 0,
      explanation,
      components: raw,
    });
  }

  feasible.sort((a, b) => a.score - b.score || a.locationId.localeCompare(b.locationId));
  feasible.forEach((f, i) => {
    f.rank = i + 1;
  });

  return [...feasible, ...candidates.filter((c) => !c.feasible)];
}

export function topFeasibleRecommendations(
  state: WarehouseState,
  productId: string,
  units: number,
  limit = 5
): SlottingRecommendation[] {
  return recommendSlots(state, productId, units)
    .filter((c): c is SlottingRecommendation => c.feasible)
    .slice(0, limit);
}

export function assertProductKnown(state: WarehouseState, productId: string): Product {
  const p = state.products.find((x) => x.id === productId);
  if (!p) throw new Error(`Unknown product ${productId}`);
  return p;
}
