import type { GraphEdge, GraphNode } from './types';

/** Undirected shortest-path distances (Dijkstra). Deterministic for fixed graph. */
export function shortestPathDistanceM(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  fromId: string,
  toId: string
): number {
  if (fromId === toId) return 0;
  const nodeIds = new Set(nodes.map((n) => n.id));
  if (!nodeIds.has(fromId) || !nodeIds.has(toId)) {
    throw new Error(`Unknown graph node: ${fromId} or ${toId}`);
  }

  const adj = new Map<string, Array<{ to: string; w: number }>>();
  for (const id of nodeIds) adj.set(id, []);
  for (const e of edges) {
    adj.get(e.from)!.push({ to: e.to, w: e.distanceM });
    adj.get(e.to)!.push({ to: e.from, w: e.distanceM });
  }

  const dist = new Map<string, number>();
  for (const id of nodeIds) dist.set(id, Number.POSITIVE_INFINITY);
  dist.set(fromId, 0);

  const visited = new Set<string>();
  while (visited.size < nodeIds.size) {
    let u: string | null = null;
    let best = Number.POSITIVE_INFINITY;
    for (const [id, d] of dist) {
      if (!visited.has(id) && d < best) {
        best = d;
        u = id;
      }
    }
    if (u === null || best === Number.POSITIVE_INFINITY) break;
    visited.add(u);
    if (u === toId) break;
    for (const { to, w } of adj.get(u)!) {
      const alt = best + w;
      if (alt < (dist.get(to) ?? Number.POSITIVE_INFINITY)) {
        dist.set(to, alt);
      }
    }
  }

  const d = dist.get(toId) ?? Number.POSITIVE_INFINITY;
  if (!Number.isFinite(d)) {
    throw new Error(`No path between ${fromId} and ${toId}`);
  }
  return d;
}

/** Returns null when unreachable instead of throwing (for candidate filtering). */
export function tryShortestPathDistanceM(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  fromId: string,
  toId: string
): number | null {
  try {
    return shortestPathDistanceM(nodes, edges, fromId, toId);
  } catch {
    return null;
  }
}

/** Nearest-neighbor tour length for pick locations starting at depot (diagnostic, not claimed optimal). */
export function nearestNeighborTourM(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  depotId: string,
  locationNodeIds: readonly string[]
): number {
  const remaining = new Set(locationNodeIds);
  let current = depotId;
  let total = 0;
  while (remaining.size > 0) {
    let bestId: string | null = null;
    let bestD = Number.POSITIVE_INFINITY;
    for (const id of remaining) {
      const d = shortestPathDistanceM(nodes, edges, current, id);
      if (d < bestD || (d === bestD && id < (bestId ?? ''))) {
        bestD = d;
        bestId = id;
      }
    }
    if (bestId === null) break;
    total += bestD;
    remaining.delete(bestId);
    current = bestId;
  }
  total += shortestPathDistanceM(nodes, edges, current, depotId);
  return total;
}

/** Sequence order as given (scanner-style fixed order). */
export function sequentialTourM(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  depotId: string,
  locationNodeIds: readonly string[]
): number {
  let current = depotId;
  let total = 0;
  for (const id of locationNodeIds) {
    total += shortestPathDistanceM(nodes, edges, current, id);
    current = id;
  }
  total += shortestPathDistanceM(nodes, edges, current, depotId);
  return total;
}
