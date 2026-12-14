/**
 * E14 — Data & Business Intelligence projections
 */
import { assertActiveTenant } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { computeTenantMetrics } from './kpis';

export function buildBiDashboard(state: EnterpriseState, tenantId: string) {
  assertActiveTenant(state, tenantId);
  const metrics = computeTenantMetrics(state, tenantId);
  const interactions = state.interactions.filter((i) => i.tenantId === tenantId);
  const byChannel: Record<string, number> = {};
  for (const i of interactions) {
    byChannel[i.channel] = (byChannel[i.channel] ?? 0) + 1;
  }
  const dataQuality = {
    interactionsMissingHandleTime: interactions.filter(
      (i) => i.status === 'completed' && i.handleTimeSec == null
    ).length,
    ticketsPendingSync: state.tickets.filter(
      (t) => t.tenantId === tenantId && t.syncStatus === 'pending'
    ).length,
    ticketsFailedSync: state.tickets.filter(
      (t) => t.tenantId === tenantId && t.syncStatus === 'failed'
    ).length,
  };
  return {
    tenantId,
    metrics,
    segmentation: { byChannel },
    dataQuality,
    canonicalDefinitions: state.metricDefinitions,
    limitations:
      'Synthetic event aggregation only. Looker/BigQuery are target architecture mappings, not deployed.',
  };
}
