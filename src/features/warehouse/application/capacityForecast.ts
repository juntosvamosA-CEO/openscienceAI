import type { CapacityForecastPoint, WarehouseState } from '../domain/types';

export interface ForecastAssumptions {
  inboundUnitsPerHour: number;
  outboundUnitsPerHour: number;
  averageUnitVolumeCm3: number;
  horizonHours: number[];
}

/**
 * W09 — Capacity Forecasting under explicit synthetic assumptions.
 */
export function forecastCapacity(
  state: WarehouseState,
  assumptions: Partial<ForecastAssumptions> = {}
): { points: CapacityForecastPoint[]; assumptions: ForecastAssumptions } {
  const resolved: ForecastAssumptions = {
    inboundUnitsPerHour: assumptions.inboundUnitsPerHour ?? 40,
    outboundUnitsPerHour: assumptions.outboundUnitsPerHour ?? 35,
    averageUnitVolumeCm3: assumptions.averageUnitVolumeCm3 ?? 1200,
    horizonHours: assumptions.horizonHours ?? [1, 4, 8, 24],
  };

  if (resolved.inboundUnitsPerHour < 0 || resolved.outboundUnitsPerHour < 0) {
    throw new Error('Rates must be non-negative');
  }

  const totalCap = state.locations.reduce((s, l) => s + l.capacityVolumeCm3, 0);
  const totalOcc = state.locations.reduce((s, l) => s + l.occupiedVolumeCm3, 0);
  const backlog0 = state.tasks.filter((t) => t.status === 'queued' || t.status === 'active').length;

  const netVolumePerHour =
    (resolved.inboundUnitsPerHour - resolved.outboundUnitsPerHour) * resolved.averageUnitVolumeCm3;

  const points: CapacityForecastPoint[] = resolved.horizonHours.map((h) => {
    const projectedOcc = Math.max(0, totalOcc + netVolumePerHour * h);
    const pct = totalCap === 0 ? null : (projectedOcc / totalCap) * 100;
    const backlogDelta = Math.max(0, Math.round((resolved.inboundUnitsPerHour - resolved.outboundUnitsPerHour) * h));
    return {
      horizonHours: h,
      projectedOccupancyPct: pct === null ? 0 : Math.round(pct * 10) / 10,
      projectedBacklogTasks: backlog0 + backlogDelta,
      assumptions: [
        `inbound=${resolved.inboundUnitsPerHour}/h`,
        `outbound=${resolved.outboundUnitsPerHour}/h`,
        `avgUnitVolume=${resolved.averageUnitVolumeCm3}cm³`,
        'Linear synthetic model; not a calibrated facility forecast',
      ],
    };
  });

  return { points, assumptions: resolved };
}
