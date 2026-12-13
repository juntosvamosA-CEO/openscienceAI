import { evaluateHardConstraints } from '../domain/constraints';
import { occupancyPct } from '../domain/geometry';
import { shortestPathDistanceM } from '../domain/graph';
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

/**
 * Transparent constrained slotting.
 * Hard-filters infeasible locations, then ranks with a configurable weighted objective.
 * Does NOT claim global mathematical optimality.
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
  if (!Number.isInteger(units) || units <= 0) throw new Error('units must be a positive integer');

  const w: SlottingWeights = { ...state.slottingWeights, ...weights };
  const candidates: SlottingCandidate[] = [];
  const feasible: SlottingRecommendation[] = [];

  for (const loc of state.locations) {
    const hard = evaluateHardConstraints(loc, product, units);
    if (!hard.feasible) {
      candidates.push({ locationId: loc.id, feasible: false, reasons: hard.reasons });
      continue;
    }

    const travelCost = shortestPathDistanceM(state.nodes, state.edges, fromNodeId, loc.graphNodeId);
    const occ = occupancyPct(loc);
    const failedSearchRisk = occ / 20 + (loc.maxUnits - loc.occupiedUnits <= 1 ? 2 : 0);
    const congestionCost = loc.congestionScore / 20;
    const futurePickCost =
      (product.expectedPickFrequency / 10) *
      shortestPathDistanceM(state.nodes, state.edges, loc.graphNodeId, 'NODE-DEPOT') *
      0.05;
    const zoneId = aisleZoneId(state, loc.aisleId);
    const balancingCost = zoneOccupancyMean(state, zoneId) / 25;

    const score =
      w.travel * travelCost +
      w.failedSearch * failedSearchRisk +
      w.congestion * congestionCost +
      w.futurePick * futurePickCost +
      w.balancing * balancingCost;

    const explanation = [
      `Travel ${travelCost.toFixed(1)}m from start`,
      `occupancy ${occ.toFixed(0)}% → failed-search risk ${failedSearchRisk.toFixed(2)}`,
      `congestion ${loc.congestionScore}`,
      `future-pick proxy ${futurePickCost.toFixed(2)}`,
      `zone-balance ${balancingCost.toFixed(2)}`,
      `(weighted score ${score.toFixed(2)}; not claimed globally optimal)`,
    ].join('; ');

    feasible.push({
      locationId: loc.id,
      feasible: true,
      score,
      rank: 0,
      explanation,
      components: {
        travelCost,
        failedSearchRisk,
        congestionCost,
        futurePickCost,
        balancingCost,
      },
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
