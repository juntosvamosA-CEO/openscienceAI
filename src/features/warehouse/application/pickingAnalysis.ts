import { nearestNeighborTourM, sequentialTourM } from '../domain/graph';
import type { WarehouseState } from '../domain/types';

/**
 * W05 — Picking Analysis
 * Compares deterministic routing strategies on identical task sets.
 * Heuristics are not claimed optimal; includes cases where NN can lose to sequential.
 */
export function comparePickRoutingStrategies(
  state: WarehouseState,
  locationIds: string[]
): {
  strategies: Array<{
    id: 'sequential_scanner_style' | 'nearest_neighbor_heuristic';
    tourDistanceM: number;
    note: string;
  }>;
  deltaM: number;
  interpretation: string;
  counterexampleNote: string;
} {
  if (locationIds.length === 0) {
    throw new Error('locationIds must be non-empty');
  }
  const nodeIds = locationIds.map((id) => {
    const loc = state.locations.find((l) => l.id === id);
    if (!loc) throw new Error(`Unknown location ${id}`);
    return loc.graphNodeId;
  });

  const sequential = sequentialTourM(state.nodes, state.edges, 'NODE-DEPOT', nodeIds);
  const nn = nearestNeighborTourM(state.nodes, state.edges, 'NODE-DEPOT', nodeIds);
  const delta = sequential - nn;

  return {
    strategies: [
      {
        id: 'sequential_scanner_style',
        tourDistanceM: Math.round(sequential * 10) / 10,
        note: 'Fixed task order on the identical stop set — diagnostic baseline, not production WMS logic.',
      },
      {
        id: 'nearest_neighbor_heuristic',
        tourDistanceM: Math.round(nn * 10) / 10,
        note: 'Greedy heuristic on the identical stop set — not a proven optimum.',
      },
    ],
    deltaM: Math.round(delta * 10) / 10,
    interpretation:
      'Differences on synthetic graphs do not prove production routing inefficiency. Reconstruct real constraints before proposing optimization.',
    counterexampleNote:
      'Nearest-neighbor can exceed sequential tour length on some stop orders (classic greedy suboptimality). A positive deltaM (sequential − NN) is not guaranteed.',
  };
}

/** Construct a stop order where NN may differ materially from a pathological sequential order. */
export function buildNnCounterexampleOrder(state: WarehouseState): string[] {
  // Take distant locations in an order that zig-zags relative to NN.
  const locs = [...state.locations]
    .filter((l) => l.status === 'available')
    .sort((a, b) => a.graphNodeId.localeCompare(b.graphNodeId));
  if (locs.length < 4) return locs.map((l) => l.id);
  // Interleave first/last to create a poor sequential order vs NN.
  const ids = locs.map((l) => l.id);
  const out: string[] = [];
  let i = 0;
  let j = ids.length - 1;
  while (i <= j) {
    out.push(ids[i]!);
    if (i !== j) out.push(ids[j]!);
    i += 1;
    j -= 1;
  }
  return out.slice(0, 8);
}

export function defaultPickSample(state: WarehouseState, limit = 6): string[] {
  return state.locations
    .filter((l) => l.status === 'available' && l.occupiedUnits > 0)
    .slice(0, limit)
    .map((l) => l.id);
}
