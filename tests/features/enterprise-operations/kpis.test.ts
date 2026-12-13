import { describe, expect, it } from 'vitest';
import {
  computeTenantMetrics,
  createSeedEnterpriseState,
  setTenant,
} from '../../../src/features/enterprise-operations';

describe('Canonical KPI registry', () => {
  it('computes AHT and does not equate resolved ticket with FCR', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const metrics = computeTenantMetrics(state, 'TEN-AURORA');
    const aht = metrics.find((m) => m.code === 'AHT');
    expect(aht?.status).toBe('ok');
    if (aht?.status === 'ok') expect(aht.value).toBe(660);

    const fcr = metrics.find((m) => m.code === 'FCR');
    expect(fcr?.status).toBe('ok');
    // INT-AUR-001 has firstContactResolved=true; resolved tickets alone must not invent FCR
    if (fcr?.status === 'ok') expect(fcr.value).toBe(1);

    const csat = metrics.find((m) => m.code === 'CSAT');
    expect(csat?.status).toBe('unavailable');
  });

  it('reports reopen rate using reopenCount', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const reopen = computeTenantMetrics(state, 'TEN-AURORA').find((m) => m.code === 'REOPEN');
    expect(reopen?.status).toBe('ok');
    if (reopen?.status === 'ok') expect(reopen.value).toBeGreaterThan(0);
  });

  it('Borealis shows abandonment unavailable or computed and integration failure signal', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-BOREALIS');
    const metrics = computeTenantMetrics(state, 'TEN-BOREALIS');
    const intFail = metrics.find((m) => m.code === 'INT_FAIL');
    expect(intFail?.status).toBe('ok');
    if (intFail?.status === 'ok') expect(intFail.value).toBe(1);
  });
});
