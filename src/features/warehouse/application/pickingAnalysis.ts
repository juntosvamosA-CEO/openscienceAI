import { nearestNeighborTourM, sequentialTourM } from '../domain/graph';
import type { WarehouseState } from '../domain/types';

/**
 * W05 — Picking Analysis
 * Compares deterministic routing strategies on the synthetic graph.
 * Does NOT assume the real facility's routing is inefficient.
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
        note: 'Fixed task order as presented — diagnostic baseline, not a claim about production WMS logic.',
      },
      {
        id: 'nearest_neighbor_heuristic',
        tourDistanceM: Math.round(nn * 10) / 10,
        note: 'Greedy heuristic for comparison only; not proven optimal.',
      },
    ],
    deltaM: Math.round(delta * 10) / 10,
    interpretation:
      'Differences on synthetic graphs do not prove production routing inefficiency. Reconstruct real constraints before proposing optimization.',
  };
}

export function defaultPickSample(state: WarehouseState, limit = 6): string[] {
  return state.locations
    .filter((l) => l.status === 'available' && l.occupiedUnits > 0)
    .slice(0, limit)
    .map((l) => l.id);
}
