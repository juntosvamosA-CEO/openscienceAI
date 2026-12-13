/**
 * E10 — Client Portal (tenant-scoped transparency)
 */
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { assertPermission } from './permissions';
import { computeTenantMetrics } from './kpis';

export interface ClientPortalReport {
  tenantId: string;
  clientName: string;
  contractCode: string;
  serviceScopes: string[];
  metrics: ReturnType<typeof computeTenantMetrics>;
  qualitySummary: { assessments: number; meanScore: number | null };
  incidents: Array<{ id: string; title: string; severity: string; status: string }>;
  evidenceNote: string;
  generatedAt: string;
}

export function buildClientPortalReport(state: EnterpriseState, tenantId: string): ClientPortalReport {
  assertPermission(state, 'report.export');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);

  const client = state.clients.find((c) => c.tenantId === tenantId);
  const contract = state.contracts.find((c) => c.tenantId === tenantId);
  if (!client || !contract) throw new Error('Client/contract missing');
  if (contract.clientId !== client.id) {
    throw new Error('Contract/client relationship violates tenant integrity');
  }
  const assessments = state.qaAssessments.filter((a) => a.tenantId === tenantId);
  const meanScore =
    assessments.length === 0
      ? null
      : assessments.reduce((s, a) => s + a.overallScore, 0) / assessments.length;

  const incidents = state.incidents
    .filter((i) => i.tenantId === tenantId)
    .map((i) => ({
      id: i.id,
      title: i.title,
      severity: i.severity,
      status: i.status,
    }));

  // Ensure no other-tenant identifiers leak
  const metrics = computeTenantMetrics(state, tenantId);

  return {
    tenantId,
    clientName: client.displayName,
    contractCode: contract.code,
    serviceScopes: contract.serviceScopes,
    metrics,
    qualitySummary: { assessments: assessments.length, meanScore },
    incidents,
    evidenceNote:
      'Tenant-scoped synthetic report. Browser role simulation is not production authentication.',
    generatedAt: nowIso(state),
  };
}
