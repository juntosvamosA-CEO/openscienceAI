import type { BiSensitivityScenario, WarehouseState } from '../domain/types';

/** W10 — Business Intelligence + economic sensitivity (synthetic). */
export function computeOperationalIndicators(state: WarehouseState) {
  const completed = state.tasks.filter((t) => t.status === 'completed');
  const failedAttempts = state.failedAttempts.length;
  const openExc = state.exceptions.filter((e) => !['resolved', 'closed'].includes(e.state)).length;
  const totalCap = state.locations.reduce((s, l) => s + l.capacityVolumeCm3, 0);
  const totalOcc = state.locations.reduce((s, l) => s + l.occupiedVolumeCm3, 0);

  const meanSearch =
    completed.length === 0
      ? null
      : completed.reduce((s, t) => s + t.searchDurationSec, 0) / completed.length;

  return {
    completedTasks: completed.length,
    failedStorageAttempts: failedAttempts,
    openExceptions: openExc,
    occupancyPct: totalCap === 0 ? null : Math.round((totalOcc / totalCap) * 1000) / 10,
    meanSearchDurationSec: meanSearch === null ? null : Math.round(meanSearch * 10) / 10,
    /** Explicit null when no completed tasks — avoid undefined KPI denominators. */
    tasksPerActiveException:
      openExc === 0 ? null : Math.round((completed.length / openExc) * 100) / 100,
  };
}

export function runEconomicSensitivity(
  scenarios: Array<Omit<BiSensitivityScenario, 'estimatedNetBenefitMinor' | 'id'> & { id?: string }>
): BiSensitivityScenario[] {
  return scenarios.map((s, i) => {
    const laborGain =
      (s.searchTimeReductionPct / 100) * 160 /* synthetic hours/month proxy */ * s.laborHourValueMinor;
    const failGain = (s.failedAttemptReductionPct / 100) * s.qualityCostAvoidedMinor;
    const net = laborGain + failGain - s.implementationCostMinor;
    return {
      id: s.id ?? `SENS-${i + 1}`,
      label: s.label,
      searchTimeReductionPct: s.searchTimeReductionPct,
      failedAttemptReductionPct: s.failedAttemptReductionPct,
      laborHourValueMinor: s.laborHourValueMinor,
      qualityCostAvoidedMinor: s.qualityCostAvoidedMinor,
      implementationCostMinor: s.implementationCostMinor,
      estimatedNetBenefitMinor: Math.round(net),
      notes:
        s.notes ||
        'Illustrative sensitivity only. Not a measured ROI. Requires baseline data before investment decisions.',
    };
  });
}

export function defaultSensitivityScenarios(): BiSensitivityScenario[] {
  return runEconomicSensitivity([
    {
      label: 'Conservative',
      searchTimeReductionPct: 5,
      failedAttemptReductionPct: 10,
      laborHourValueMinor: 3500,
      qualityCostAvoidedMinor: 50000,
      implementationCostMinor: 250000,
      notes: 'Requires validated baseline; synthetic inputs',
    },
    {
      label: 'Base',
      searchTimeReductionPct: 15,
      failedAttemptReductionPct: 25,
      laborHourValueMinor: 3500,
      qualityCostAvoidedMinor: 80000,
      implementationCostMinor: 250000,
      notes: 'Aligns with illustrative pilot gates; not measured',
    },
    {
      label: 'Optimistic',
      searchTimeReductionPct: 25,
      failedAttemptReductionPct: 40,
      laborHourValueMinor: 3500,
      qualityCostAvoidedMinor: 120000,
      implementationCostMinor: 250000,
      notes: 'Upper bound for sensitivity; do not present as forecast',
    },
  ]);
}
