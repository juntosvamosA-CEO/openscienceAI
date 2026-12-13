/**
 * E08 — SLA Risk & Capacity Planning (explicit assumptions)
 */
import { nowMs } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { assertPermission } from './permissions';

export interface SlaRiskAssessment {
  tenantId: string;
  riskLevel: 'low' | 'medium' | 'high' | 'unavailable';
  backlogOpen: number;
  meanBacklogAgeHours: number | null;
  queueProjections: Array<{
    queueId: string;
    queued: number;
    staffingTarget: number;
    projectedWaitMin: number;
    assumption: string;
  }>;
  staffingRecommendation: string;
  assumptions: string[];
  limitations: string;
}

export function assessSlaRisk(state: EnterpriseState, tenantId: string): SlaRiskAssessment {
  assertPermission(state, 'metrics.read');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const assumptions = [
    'Average handle time assumed 10 minutes when historical AHT unavailable for a queue.',
    'Arrival rate assumed equal to current queued depth over next 60 minutes (naive).',
    'Staffing targets are contractual planning figures, not real-time roster facts.',
    'No Erlang-C calibration — illustrative projection only.',
  ];

  const tickets = state.tickets.filter(
    (t) => t.tenantId === tenantId && !['resolved', 'closed'].includes(t.status)
  );
  const clock = nowMs(state);
  const ages = tickets.map((t) => (clock - Date.parse(t.createdAt)) / 3_600_000);
  const meanBacklogAgeHours =
    ages.length === 0 ? null : ages.reduce((a, b) => a + b, 0) / ages.length;

  const queues = state.queues.filter((q) => q.tenantId === tenantId);
  const queueProjections = queues.map((q) => {
    const queued = state.interactions.filter(
      (i) => i.queueId === q.id && i.status === 'queued'
    ).length;
    const ahtMin = 10;
    const projectedWaitMin =
      q.staffingTarget <= 0 ? 999 : Math.round((queued * ahtMin) / q.staffingTarget);
    return {
      queueId: q.id,
      queued,
      staffingTarget: q.staffingTarget,
      projectedWaitMin,
      assumption: `AHT=${ahtMin}m; staff=${q.staffingTarget}`,
    };
  });

  const maxWait = Math.max(0, ...queueProjections.map((q) => q.projectedWaitMin));
  let riskLevel: SlaRiskAssessment['riskLevel'] = 'low';
  if (tickets.length === 0 && queueProjections.every((q) => q.queued === 0)) {
    riskLevel = 'low';
  } else if (maxWait > 30 || (meanBacklogAgeHours ?? 0) > 24) {
    riskLevel = 'high';
  } else if (maxWait > 15 || (meanBacklogAgeHours ?? 0) > 8) {
    riskLevel = 'medium';
  }

  const staffingRecommendation =
    riskLevel === 'high'
      ? 'Increase active staffing on highest-wait queues or divert overflow (proposal only).'
      : riskLevel === 'medium'
        ? 'Monitor backlog age; prepare overflow staffing within shift.'
        : 'Within planning envelope under stated assumptions.';

  return {
    tenantId,
    riskLevel,
    backlogOpen: tickets.length,
    meanBacklogAgeHours,
    queueProjections,
    staffingRecommendation,
    assumptions,
    limitations:
      'Illustrative capacity model for the reference laboratory. Not a validated workforce-management forecast.',
  };
}
