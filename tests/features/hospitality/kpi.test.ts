import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { computeManagementMetrics, HOSPITALITY_METRIC_DEFINITIONS } from '../../../src/features/hospitality/engines/kpiEngine';

describe('Management Intelligence & KPI Engine', () => {
  it('computes standard benchmarks accurately on balanced scenario', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const kpis = computeManagementMetrics(dataset);

    expect(kpis.totalRooms).toBe(80);
    expect(kpis.occupiedRooms).toBeGreaterThan(0);
    expect(kpis.occupancyRatePercent).toBeGreaterThan(0);
    expect(kpis.occupancyRatePercent).toBeLessThanOrEqual(100);
    expect(kpis.adrEuros).toBeGreaterThan(0);
    expect(kpis.revParEuros).toBeGreaterThan(0);
    expect(kpis.trevParEuros).toBeGreaterThanOrEqual(kpis.revParEuros);
  });

  it('safely handles zero total available rooms without divide-by-zero NaN', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    dataset.totalRooms = 0;

    const kpis = computeManagementMetrics(dataset);
    expect(Number.isNaN(kpis.occupancyRatePercent)).toBe(false);
    expect(Number.isFinite(kpis.occupancyRatePercent)).toBe(true);
    expect(kpis.occupancyRatePercent).toBe(0);
    expect(kpis.revParEuros).toBe(0);
    expect(kpis.trevParEuros).toBe(0);
  });

  it('safely handles zero occupied rooms without divide-by-zero NaN for ADR', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    // Set all reservations to Cancelled
    dataset.reservations.forEach((r) => {
      r.status = 'Cancelled';
    });

    const kpis = computeManagementMetrics(dataset);
    expect(kpis.occupiedRooms).toBe(0);
    expect(kpis.occupancyRatePercent).toBe(0);
    expect(kpis.adrEuros).toBe(0);
    expect(Number.isNaN(kpis.adrEuros)).toBe(false);
  });

  it('provides all 4 core metric definitions with formula, source, and limitations', () => {
    expect(HOSPITALITY_METRIC_DEFINITIONS.length).toBe(4);
    for (const def of HOSPITALITY_METRIC_DEFINITIONS) {
      expect(def.name).toBeDefined();
      expect(def.code).toBeDefined();
      expect(def.formula).toBeDefined();
      expect(def.source).toBeDefined();
      expect(def.limitations).toBeDefined();
      expect(def.limitations.length).toBeGreaterThan(10);
    }
  });
});
