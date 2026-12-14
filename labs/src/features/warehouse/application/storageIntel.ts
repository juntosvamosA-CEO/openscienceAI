import { evaluateHardConstraints } from '../domain/constraints';
import { occupancyPct, remainingUnits, remainingVolumeCm3 } from '../domain/geometry';
import type { WarehouseState } from '../domain/types';

export interface StorageAvailabilityRow {
  locationId: string;
  code: string;
  occupancyPct: number;
  remainingVolumeCm3: number;
  remainingUnits: number;
  congestionScore: number;
  status: string;
  searchFrictionRisk: 'low' | 'medium' | 'high';
  feasibleForProduct?: boolean;
  infeasibleReasons?: string[];
}

function friction(occ: number, congestion: number, remaining: number): 'low' | 'medium' | 'high' {
  if (occ >= 85 || remaining <= 1 || congestion >= 70) return 'high';
  if (occ >= 60 || congestion >= 40) return 'medium';
  return 'low';
}

/** W03 — Storage Intelligence */
export function analyzeStorageAvailability(
  state: WarehouseState,
  productId?: string,
  units = 1
): StorageAvailabilityRow[] {
  const product = productId ? state.products.find((p) => p.id === productId) : undefined;
  if (productId && !product) throw new Error(`Unknown product ${productId}`);

  return state.locations.map((loc) => {
    const occ = occupancyPct(loc);
    const remU = remainingUnits(loc);
    const row: StorageAvailabilityRow = {
      locationId: loc.id,
      code: loc.code,
      occupancyPct: Math.round(occ * 10) / 10,
      remainingVolumeCm3: remainingVolumeCm3(loc),
      remainingUnits: remU,
      congestionScore: loc.congestionScore,
      status: loc.status,
      searchFrictionRisk: friction(occ, loc.congestionScore, remU),
    };
    if (product) {
      const hard = evaluateHardConstraints(loc, product, units);
      row.feasibleForProduct = hard.feasible;
      row.infeasibleReasons = hard.feasible ? undefined : hard.reasons;
    }
    return row;
  });
}

export function zoneAvailabilitySummary(state: WarehouseState): Array<{
  zoneId: string;
  code: string;
  meanOccupancyPct: number;
  highFrictionLocations: number;
  availableLocations: number;
}> {
  const rows = analyzeStorageAvailability(state);
  return state.zones
    .filter((z) => z.kind === 'stow' || z.kind === 'mixed' || z.kind === 'pick')
    .map((zone) => {
      const aisleIds = new Set(state.aisles.filter((a) => a.zoneId === zone.id).map((a) => a.id));
      const locs = state.locations.filter((l) => aisleIds.has(l.aisleId));
      const locRows = rows.filter((r) => locs.some((l) => l.id === r.locationId));
      const mean =
        locRows.length === 0 ? 0 : locRows.reduce((s, r) => s + r.occupancyPct, 0) / locRows.length;
      return {
        zoneId: zone.id,
        code: zone.code,
        meanOccupancyPct: Math.round(mean * 10) / 10,
        highFrictionLocations: locRows.filter((r) => r.searchFrictionRisk === 'high').length,
        availableLocations: locs.filter((l) => l.status === 'available').length,
      };
    });
}
