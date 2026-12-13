/**
 * E09 — Root Cause Analysis
 * Correlation must never be presented as proven causation.
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, RcaReport } from '../domain/types';
import { assertPermission, audit, bumpVersion } from './governance';

export const CAUSATION_DISCLAIMER =
  'Correlated symptoms and candidate explanations are hypotheses. Correlation is not proven causation. Human validation required before operational decisions.';

export function buildRcaReport(
  state: EnterpriseState,
  tenantId: string,
  incidentId: string
): RcaReport {
  assertPermission(state, 'rca.build');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const incident = state.incidents.find((i) => i.id === incidentId);
  if (!incident || incident.tenantId !== tenantId) throw new Error('Incident not in tenant');

  const timeline: RcaReport['timeline'] = [
    { at: incident.openedAt, event: `Incident opened: ${incident.title}`, evidenceRef: incident.id },
  ];
  for (const tid of incident.relatedTicketIds) {
    const t = state.tickets.find((x) => x.id === tid && x.tenantId === tenantId);
    if (t) {
      timeline.push({
        at: t.createdAt,
        event: `Related ticket ${t.id} (${t.status})`,
        evidenceRef: t.id,
      });
    }
  }
  const relatedEvents = state.integrationEvents.filter(
    (e) =>
      e.tenantId === tenantId &&
      e.relatedTicketId &&
      incident.relatedTicketIds.includes(e.relatedTicketId)
  );
  for (const e of relatedEvents) {
    timeline.push({
      at: e.createdAt,
      event: `Integration ${e.kind} → ${e.status}`,
      evidenceRef: e.id,
    });
  }
  timeline.sort((a, b) => a.at.localeCompare(b.at));

  const correlatedSymptoms: string[] = [];
  if (relatedEvents.some((e) => e.status === 'failed' || e.status === 'dead_letter')) {
    correlatedSymptoms.push('Outbound ITSM sync failures near incident window');
  }
  if (incident.severity === 'critical') {
    correlatedSymptoms.push('Critical severity clustering on related tickets');
  }

  const candidateExplanations = [
    'Upstream client system degradation (hypothesis)',
    'Integration adapter health regression (hypothesis)',
    'Process handoff delay under peak volume (hypothesis)',
  ];

  const report: RcaReport = {
    id: nextEnterpriseId('RCA'),
    tenantId,
    incidentId,
    timeline,
    correlatedSymptoms,
    candidateExplanations,
    humanValidated: false,
    causationDisclaimer: CAUSATION_DISCLAIMER,
    createdAt: nowIso(state),
  };
  state.rcaReports.push(report);
  bumpVersion(state);
  audit(state, 'rca_built', report.id, tenantId);
  return report;
}

export function validateRca(state: EnterpriseState, tenantId: string, reportId: string): RcaReport {
  assertPermission(state, 'rca.validate');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const report = state.rcaReports.find((r) => r.id === reportId);
  if (!report || report.tenantId !== tenantId) throw new Error('RCA not in tenant');
  report.humanValidated = true;
  audit(state, 'rca_validated', reportId, tenantId);
  return report;
}
