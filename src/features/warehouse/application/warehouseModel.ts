import { occupancyPct } from '../domain/geometry';
import type { WarehouseState } from '../domain/types';

/** W02 — Warehouse Model visualization projection */
export function projectFacilityModel(state: WarehouseState) {
  return {
    floors: state.floors.map((f) => ({
      ...f,
      zones: state.zones
        .filter((z) => z.floorId === f.id)
        .map((z) => {
          const aisleIds = new Set(state.aisles.filter((a) => a.zoneId === z.id).map((a) => a.id));
          const locs = state.locations.filter((l) => aisleIds.has(l.aisleId));
          return {
            ...z,
            locationCount: locs.length,
            meanOccupancyPct:
              locs.length === 0
                ? 0
                : Math.round((locs.reduce((s, l) => s + occupancyPct(l), 0) / locs.length) * 10) / 10,
            blockedCount: locs.filter((l) => l.status !== 'available').length,
            locations: locs.map((l) => ({
              id: l.id,
              code: l.code,
              occupancyPct: Math.round(occupancyPct(l) * 10) / 10,
              status: l.status,
              congestionScore: l.congestionScore,
              graphNodeId: l.graphNodeId,
            })),
          };
        }),
    })),
    graph: {
      nodeCount: state.nodes.length,
      edgeCount: state.edges.length,
    },
    disclaimer:
      'Interactive synthetic facility model. Layout is deliberately unrelated to any real warehouse.',
  };
}
