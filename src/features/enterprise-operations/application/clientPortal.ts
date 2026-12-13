/**
 * E10 — Client Portal (tenant-scoped transparency)
 */
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseRole, EnterpriseState } from '../domain/types';
import { computeTenantMetrics } from './kpis';

const PORTAL_ROLES: EnterpriseRole[] = [
  'client_viewer',
  'ops_manager',
  'platform_admin',
  'supervisor',
];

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
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  if (!PORTAL_ROLES.includes(state.currentRole)) {
    throw new Error(`Role ${state.currentRole} cannot export client portal report`);
  }

  const client = state.clients.find((c) => c.tenantId === tenantId);
  const contract = state.contracts.find((c) => c.tenantId === tenantId);
  if (!client || !contract) throw new Error('Client/contract missing');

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
    generatedAt: new Date().toISOString(),
  };
}
