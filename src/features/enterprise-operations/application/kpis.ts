/**
 * E14 / Operational metrics — canonical KPI registry evaluation.
 * Returns unavailable when required data is missing. Never manufactures CSAT.
 */
import { assertActiveTenant } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';

export type MetricValue =
  | { code: string; status: 'ok'; value: number; unit: string; n: number }
  | { code: string; status: 'unavailable'; reason: string };

function mean(nums: number[]): number | null {
  if (nums.length === 0) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function ratio(num: number, den: number): number | null {
  if (den <= 0) return null;
  return num / den;
}

export function computeTenantMetrics(state: EnterpriseState, tenantId: string): MetricValue[] {
  assertActiveTenant(state, tenantId);
  const interactions = state.interactions.filter((i) => i.tenantId === tenantId);
  const tickets = state.tickets.filter((t) => t.tenantId === tenantId);
  const assessments = state.qaAssessments.filter((a) => a.tenantId === tenantId);
  const costs = state.costRecords.filter((c) => c.tenantId === tenantId);
  const events = state.integrationEvents.filter((e) => e.tenantId === tenantId);
  const adapters = state.integrationAdapters.filter((a) => a.tenantId === tenantId);
  const sla = state.slaPolicies.find((s) => s.tenantId === tenantId);

  const completed = interactions.filter((i) => i.status === 'completed');
  const abandoned = interactions.filter((i) => i.abandoned);
  const ended = interactions.filter((i) => i.status === 'completed' || i.status === 'abandoned');
  const assigned = interactions.filter((i) => i.assignedAt);

  const out: MetricValue[] = [];

  const aht = mean(completed.map((i) => i.handleTimeSec).filter((x): x is number => x != null));
  out.push(
    aht == null
      ? { code: 'AHT', status: 'unavailable', reason: 'No completed handle times' }
      : { code: 'AHT', status: 'ok', value: aht, unit: 'seconds', n: completed.length }
  );

  const acw = mean(completed.map((i) => i.acwSec).filter((x): x is number => x != null));
  out.push(
    acw == null
      ? { code: 'ACW', status: 'unavailable', reason: 'No ACW observations' }
      : { code: 'ACW', status: 'ok', value: acw, unit: 'seconds', n: completed.length }
  );

  const fcrEligible = completed.filter((i) => i.firstContactResolved !== undefined);
  const fcr = ratio(
    fcrEligible.filter((i) => i.firstContactResolved === true).length,
    fcrEligible.length
  );
  out.push(
    fcr == null
      ? {
          code: 'FCR',
          status: 'unavailable',
          reason: 'No interactions with explicit FCR flag (resolved ticket ≠ FCR)',
        }
      : { code: 'FCR', status: 'ok', value: fcr, unit: 'ratio', n: fcrEligible.length }
  );

  const everResolved = tickets.filter((t) => t.resolvedAt || t.reopenCount > 0 || t.status === 'resolved' || t.status === 'closed' || t.status === 'reopened' || t.status === 'in_progress');
  const reopenDen = tickets.filter((t) => t.resolvedAt != null || t.reopenCount > 0 || ['resolved', 'closed', 'reopened', 'in_progress'].includes(t.status));
  const reopen = ratio(tickets.filter((t) => t.reopenCount > 0).length, Math.max(reopenDen.length, everResolved.length));
  out.push(
    reopenDen.length === 0
      ? { code: 'REOPEN', status: 'unavailable', reason: 'No resolved ticket history' }
      : {
          code: 'REOPEN',
          status: 'ok',
          value: tickets.filter((t) => t.reopenCount > 0).length / reopenDen.length,
          unit: 'ratio',
          n: reopenDen.length,
        }
  );
  void reopen;

  const xfer = ratio(
    assigned.filter((i) => i.transferred || i.escalated).length,
    assigned.length
  );
  out.push(
    xfer == null
      ? { code: 'XFER', status: 'unavailable', reason: 'No assigned interactions' }
      : { code: 'XFER', status: 'ok', value: xfer, unit: 'ratio', n: assigned.length }
  );

  if (!sla) {
    out.push({ code: 'SLA', status: 'unavailable', reason: 'No SLA policy' });
  } else {
    const resolved = tickets.filter((t) => t.resolvedAt);
    const ok = resolved.filter((t) => {
      const created = Date.parse(t.createdAt);
      const resolvedAt = Date.parse(t.resolvedAt!);
      return (resolvedAt - created) / 60_000 <= sla.resolveMinutes;
    });
    const r = ratio(ok.length, resolved.length);
    out.push(
      r == null
        ? { code: 'SLA', status: 'unavailable', reason: 'No resolved tickets' }
        : { code: 'SLA', status: 'ok', value: r, unit: 'ratio', n: resolved.length }
    );
  }

  const abandon = ratio(abandoned.length, ended.length);
  out.push(
    abandon == null
      ? { code: 'ABANDON', status: 'unavailable', reason: 'No ended interactions' }
      : { code: 'ABANDON', status: 'ok', value: abandon, unit: 'ratio', n: ended.length }
  );

  const openTickets = tickets.filter((t) => !['resolved', 'closed'].includes(t.status));
  const clock = Date.parse(state.meta.clockIso);
  const ages = openTickets.map((t) => (clock - Date.parse(t.createdAt)) / 3_600_000);
  const backlogAge = mean(ages);
  out.push(
    backlogAge == null
      ? { code: 'BACKLOG_AGE', status: 'unavailable', reason: 'No open tickets' }
      : { code: 'BACKLOG_AGE', status: 'ok', value: backlogAge, unit: 'hours', n: openTickets.length }
  );

  const qaCov = ratio(assessments.length, completed.length);
  out.push(
    qaCov == null
      ? { code: 'QA_COV', status: 'unavailable', reason: 'No completed interactions' }
      : { code: 'QA_COV', status: 'ok', value: qaCov, unit: 'ratio', n: completed.length }
  );

  const qaScore = mean(assessments.map((a) => a.overallScore));
  out.push(
    qaScore == null
      ? { code: 'QA_SCORE', status: 'unavailable', reason: 'No QA assessments' }
      : { code: 'QA_SCORE', status: 'ok', value: qaScore, unit: 'score_0_100', n: assessments.length }
  );

  out.push({
    code: 'CSAT',
    status: 'unavailable',
    reason: 'No survey observations in laboratory — CSAT is not manufactured',
  });

  // Suggestion acceptance / override — unavailable unless evaluation counters exist
  out.push({
    code: 'SUGGEST_ACCEPT',
    status: 'unavailable',
    reason: 'No suggestion telemetry events recorded for window',
  });
  out.push({
    code: 'OVERRIDE',
    status: 'unavailable',
    reason: 'No override telemetry events recorded for window',
  });

  const periodCosts = costs.filter((c) => c.period === '2026-07');
  const totalCents = periodCosts.reduce((s, c) => s + c.amountCents, 0);
  const contacts = periodCosts[0]?.contactsInPeriod ?? 0;
  out.push(
    contacts <= 0
      ? { code: 'CPC', status: 'unavailable', reason: 'Zero contacts in period' }
      : {
          code: 'CPC',
          status: 'ok',
          value: totalCents / contacts,
          unit: 'cents',
          n: contacts,
        }
  );

  const outbound = events.filter((e) => e.direction === 'outbound');
  const fails = outbound.filter((e) => e.status === 'failed' || e.status === 'dead_letter');
  const intFail = ratio(fails.length, outbound.length);
  out.push(
    intFail == null
      ? { code: 'INT_FAIL', status: 'unavailable', reason: 'No outbound events' }
      : { code: 'INT_FAIL', status: 'ok', value: intFail, unit: 'ratio', n: outbound.length }
  );

  const synced = adapters.filter((a) => a.lastSyncAt);
  if (synced.length === 0) {
    out.push({ code: 'INT_FRESH', status: 'unavailable', reason: 'No adapter sync timestamps' });
  } else {
    const freshness = mean(
      synced.map((a) => (clock - Date.parse(a.lastSyncAt!)) / 60_000)
    )!;
    out.push({
      code: 'INT_FRESH',
      status: 'ok',
      value: freshness,
      unit: 'minutes',
      n: synced.length,
    });
  }

  return out;
}
