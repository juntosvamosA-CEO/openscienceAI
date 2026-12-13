/**
 * E01 — Enterprise Operations Command Center snapshot
 */
import { filterByActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { assertPermission } from './permissions';
import { computeTenantMetrics } from './kpis';
import { assessSlaRisk } from './slaCapacity';

export interface CommandCenterSnapshot {
  tenantId: string;
  queuedInteractions: number;
  openTickets: number;
  slaRisk: ReturnType<typeof assessSlaRisk>;
  openIncidents: number;
  qaSignals: { assessments: number; policyFlags: number };
  integrationHealth: Array<{ adapterId: string; name: string; healthy: boolean }>;
  metrics: ReturnType<typeof computeTenantMetrics>;
  navigationHints: string[];
}

export function buildCommandCenterSnapshot(state: EnterpriseState): CommandCenterSnapshot {
  assertPermission(state, 'metrics.read');
  const tenantId = state.currentTenantId;
  assertAgentTenantAccess(state, tenantId);
  const interactions = filterByActiveTenant(state, state.interactions);
  const tickets = filterByActiveTenant(state, state.tickets);
  const incidents = filterByActiveTenant(state, state.incidents);
  const assessments = filterByActiveTenant(state, state.qaAssessments);
  const adapters = filterByActiveTenant(state, state.integrationAdapters);

  const queuedInteractions = interactions.filter((i) => i.status === 'queued').length;
  const openTickets = tickets.filter((t) => !['resolved', 'closed'].includes(t.status)).length;
  const policyFlags = assessments.reduce((n, a) => n + a.policyFlags.length, 0);

  const navigationHints: string[] = [];
  if (queuedInteractions > 0) navigationHints.push('E03 Contact Center — clear queue backlog');
  if (openTickets > 0) navigationHints.push('E05 Ticketing — work open cases');
  if (adapters.some((a) => !a.healthy)) navigationHints.push('E13 Integration Center — unhealthy adapters');
  if (policyFlags > 0) navigationHints.push('E07 QA Intelligence — review policy flags');

  return {
    tenantId,
    queuedInteractions,
    openTickets,
    slaRisk: assessSlaRisk(state, tenantId),
    openIncidents: incidents.filter((i) => i.status !== 'closed').length,
    qaSignals: { assessments: assessments.length, policyFlags },
    integrationHealth: adapters.map((a) => ({
      adapterId: a.id,
      name: a.name,
      healthy: a.healthy,
    })),
    metrics: computeTenantMetrics(state, tenantId),
    navigationHints,
  };
}
