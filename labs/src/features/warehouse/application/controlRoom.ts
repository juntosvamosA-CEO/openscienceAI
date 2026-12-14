import { zoneAvailabilitySummary } from './storageIntel';
import type { WarehouseState } from '../domain/types';

/** W01 — Control Room snapshot */
export function buildControlRoomSnapshot(state: WarehouseState) {
  const queued = state.tasks.filter((t) => t.status === 'queued' || t.status === 'active');
  const completed = state.tasks.filter((t) => t.status === 'completed');
  const openExceptions = state.exceptions.filter((e) => !['resolved', 'closed'].includes(e.state));
  const totalCap = state.locations.reduce((s, l) => s + l.capacityVolumeCm3, 0);
  const totalOcc = state.locations.reduce((s, l) => s + l.occupiedVolumeCm3, 0);
  const occupancyPct = totalCap === 0 ? null : Math.round((totalOcc / totalCap) * 1000) / 10;

  const stowCompleted = completed.filter((t) => t.kind === 'stow');
  const throughputPerHour =
    stowCompleted.length === 0
      ? null
      : Math.round(
          (stowCompleted.length /
            Math.max(
              1 / 60,
              stowCompleted.reduce((s, t) => s + t.searchDurationSec, 0) / 3600
            )) *
            10
        ) / 10;

  return {
    backlog: {
      stowQueued: queued.filter((t) => t.kind === 'stow').length,
      pickQueued: queued.filter((t) => t.kind === 'pick').length,
      totalQueued: queued.length,
    },
    throughput: {
      completedTasks: completed.length,
      /** Null when denominator unavailable — never fabricate a rate. */
      simulatedStowPerHour: throughputPerHour,
    },
    occupancyPct,
    exceptionsOpen: openExceptions.length,
    congestionActive: state.congestionEvents.filter((c) => !c.endedAt).length,
    equipmentDelaysActive: state.equipmentDelays.length,
    zones: zoneAvailabilitySummary(state),
    actionableNavigation: [
      { module: 'W03', reason: 'Inspect high-friction storage locations' },
      { module: 'W04', reason: 'Rank feasible stow locations for queued containers' },
      { module: 'W07', reason: 'Resolve open exceptions with audit trail' },
      { module: 'W08', reason: 'Compare search strategies under synthetic workload' },
    ],
    disclaimer:
      'Synthetic control-room view only. Not connected to live WMS/WES/WCS or industrial equipment.',
  };
}
