import { describe, expect, it } from 'vitest';
import {
  assignException,
  buildControlRoomSnapshot,
  comparePickRoutingStrategies,
  createSeedWarehouseState,
  defaultPickSample,
  defaultSensitivityScenarios,
  forecastCapacity,
  openException,
  projectFacilityModel,
  resolveException,
  runStowExperiment,
  zoneAvailabilitySummary,
} from '../../../src/features/warehouse';

describe('W01–W12 acceptance smoke', () => {
  it('W01 control room exposes actionable navigation and null-safe throughput', () => {
    const snap = buildControlRoomSnapshot(createSeedWarehouseState(42));
    expect(snap.backlog.totalQueued).toBeGreaterThan(0);
    expect(snap.actionableNavigation.length).toBeGreaterThanOrEqual(3);
    expect(snap.disclaimer.toLowerCase()).toContain('synthetic');
  });

  it('W02 facility model is synthetic and multi-floor', () => {
    const model = projectFacilityModel(createSeedWarehouseState(42));
    expect(model.floors.length).toBe(2);
    expect(model.disclaimer.toLowerCase()).toContain('unrelated');
  });

  it('W03 zone availability summary returns stow/mixed zones', () => {
    const zones = zoneAvailabilitySummary(createSeedWarehouseState(42));
    expect(zones.some((z) => z.code === 'A')).toBe(true);
  });

  it('W05 picking analysis does not claim production inefficiency', () => {
    const state = createSeedWarehouseState(42);
    const cmp = comparePickRoutingStrategies(state, defaultPickSample(state, 4));
    expect(cmp.interpretation.toLowerCase()).toContain('do not prove');
  });

  it('W07 exception lifecycle retains audit history', () => {
    const state = createSeedWarehouseState(42);
    const exc = openException(state, {
      code: 'TEST',
      title: 'Test',
      severity: 'low',
      detail: 'opened',
    });
    assignException(state, exc.id, 'OP-ANON-99');
    resolveException(state, exc.id, 'done');
    const stored = state.exceptions.find((e) => e.id === exc.id)!;
    expect(stored.audit.length).toBeGreaterThanOrEqual(3);
    expect(stored.state).toBe('resolved');
  });

  it('W08 reports required experimental statistics at replication level', () => {
    const exp = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 4 });
    for (const r of exp.results) {
      expect(r.sampleSize).toBe(2);
      expect(r.tasksAttempted).toBe(8);
      expect(r.completedTasks + r.incompleteTasks).toBe(r.tasksAttempted);
      expect(r.searchDurationSecMean).toBeGreaterThanOrEqual(0);
      expect(r.searchDurationSecMedian).toBeGreaterThanOrEqual(0);
      expect(r.variabilityStdDevSearch).toBeGreaterThanOrEqual(0);
    }
    expect(exp.pairedDifferences.length).toBeGreaterThan(0);
    expect(exp.disclaimer.toLowerCase()).toContain('not measured');
  });

  it('W09 forecast exposes assumptions', () => {
    const f = forecastCapacity(createSeedWarehouseState(42), { inboundUnitsPerHour: 50, outboundUnitsPerHour: 40 });
    expect(f.points[0].assumptions.length).toBeGreaterThan(0);
  });

  it('W10 sensitivity scenarios are illustrative', () => {
    const s = defaultSensitivityScenarios();
    expect(s.length).toBe(3);
    expect(s.every((x) => x.estimatedNetBenefitMinor !== null)).toBe(true);
    expect(s[0].notes.toLowerCase()).toContain('synthetic');
  });
});
