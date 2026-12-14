/**
 * E14 / Operational metrics — canonical KPI registry evaluation.
 * Returns unavailable when required data is missing. Never manufactures CSAT.
 *
 * AHT uses talk/handle time only — ACW is reported separately and is NOT included in AHT.
 */
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import { nowMs, parseTimestamp } from '../domain/clock';
import type { EnterpriseState } from '../domain/types';
import { assertPermission } from './permissions';

export type MetricValue =
  | { code: string; status: 'ok'; value: number; unit: string; n: number; note?: string }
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
  assertPermission(state, 'metrics.read');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);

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
  const clock = nowMs(state);

  const ahtObs = completed
    .map((i) => i.handleTimeSec)
    .filter((x): x is number => x != null && Number.isFinite(x) && x >= 0);
  const aht = mean(ahtObs);
  out.push(
    aht == null
      ? { code: 'AHT', status: 'unavailable', reason: 'No eligible completed handle-time observations' }
      : {
          code: 'AHT',
          status: 'ok',
          value: aht,
          unit: 'seconds',
          n: ahtObs.length,
          note: 'AHT excludes ACW; ACW is a separate metric',
        }
  );

  const acwObs = completed
    .map((i) => i.acwSec)
    .filter((x): x is number => x != null && Number.isFinite(x) && x >= 0);
  const acw = mean(acwObs);
  out.push(
    acw == null
      ? { code: 'ACW', status: 'unavailable', reason: 'No eligible ACW observations' }
      : {
          code: 'ACW',
          status: 'ok',
          value: acw,
          unit: 'seconds',
          n: acwObs.length,
          note: 'ACW is not included in AHT',
        }
  );

  // FCR: completed interactions with explicit flag in observation window (laboratory clock day)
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
      : {
          code: 'FCR',
          status: 'ok',
          value: fcr,
          unit: 'ratio',
          n: fcrEligible.length,
          note: 'Requires explicit firstContactResolved; observation = completed interactions',
        }
  );

  // Reopen rate: denominator = tickets that were previously resolved (resolvedAt ever set OR reopenCount>0)
  const previouslyResolved = tickets.filter((t) => t.resolvedAt != null || t.reopenCount > 0);
  const reopened = previouslyResolved.filter((t) => t.reopenCount > 0);
  out.push(
    previouslyResolved.length === 0
      ? { code: 'REOPEN', status: 'unavailable', reason: 'No previously resolved tickets' }
      : {
          code: 'REOPEN',
          status: 'ok',
          value: reopened.length / previouslyResolved.length,
          unit: 'ratio',
          n: previouslyResolved.length,
        }
  );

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
      try {
        const created = parseTimestamp(t.createdAt, 'ticket.createdAt');
        const resolvedAt = parseTimestamp(t.resolvedAt!, 'ticket.resolvedAt');
        if (resolvedAt < created) return false;
        return (resolvedAt - created) / 60_000 <= sla.resolveMinutes;
      } catch {
        return false;
      }
    });
    const r = ratio(ok.length, resolved.length);
    out.push(
      r == null
        ? { code: 'SLA', status: 'unavailable', reason: 'No resolved tickets' }
        : {
            code: 'SLA',
            status: 'ok',
            value: r,
            unit: 'ratio',
            n: resolved.length,
            note: 'Resolved-ticket compliance only; see SLA_RISK for open-ticket breach risk',
          }
    );

    // Open-ticket breach risk (separate from resolved adherence)
    const open = tickets.filter((t) => !['resolved', 'closed'].includes(t.status));
    const atRisk = open.filter((t) => {
      try {
        const created = parseTimestamp(t.createdAt, 'ticket.createdAt');
        return (clock - created) / 60_000 > sla.resolveMinutes;
      } catch {
        return false;
      }
    });
    out.push(
      open.length === 0
        ? { code: 'SLA_RISK', status: 'unavailable', reason: 'No open tickets' }
        : {
            code: 'SLA_RISK',
            status: 'ok',
            value: atRisk.length / open.length,
            unit: 'ratio',
            n: open.length,
            note: 'Share of open tickets already past resolveMinutes (breach risk)',
          }
    );
  }

  const abandon = ratio(abandoned.length, ended.length);
  out.push(
    abandon == null
      ? { code: 'ABANDON', status: 'unavailable', reason: 'No ended interactions' }
      : { code: 'ABANDON', status: 'ok', value: abandon, unit: 'ratio', n: ended.length }
  );

  const openTickets = tickets.filter((t) => !['resolved', 'closed'].includes(t.status));
  const ages: number[] = [];
  for (const t of openTickets) {
    try {
      const created = parseTimestamp(t.createdAt, 'ticket.createdAt');
      if (created > clock) continue; // reject contradictory future timestamps
      ages.push((clock - created) / 3_600_000);
    } catch {
      // skip invalid
    }
  }
  const backlogAge = mean(ages);
  out.push(
    backlogAge == null
      ? { code: 'BACKLOG_AGE', status: 'unavailable', reason: 'No open tickets with valid timestamps' }
      : { code: 'BACKLOG_AGE', status: 'ok', value: backlogAge, unit: 'hours', n: ages.length }
  );

  // QA coverage: distinct eligible completed interactions with ≥1 valid assessment
  const assessedInteractionIds = new Set(
    assessments
      .filter((a) => completed.some((i) => i.id === a.interactionId))
      .map((a) => a.interactionId)
  );
  const qaCov = ratio(assessedInteractionIds.size, completed.length);
  out.push(
    qaCov == null
      ? { code: 'QA_COV', status: 'unavailable', reason: 'No completed interactions' }
      : {
          code: 'QA_COV',
          status: 'ok',
          value: qaCov,
          unit: 'ratio',
          n: completed.length,
          note: 'Distinct completed interactions with valid assessments / completed',
        }
  );

  const qaScore = mean(assessments.map((a) => a.overallScore).filter((s) => Number.isFinite(s)));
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

  const period = '2026-07';
  const periodCosts = costs.filter((c) => c.period === period);
  const totalCents = periodCosts.reduce((s, c) => s + c.amountCents, 0);
  const contactValues = periodCosts.map((c) => c.contactsInPeriod);
  const contacts =
    contactValues.length === 0
      ? 0
      : contactValues.every((c) => c === contactValues[0])
        ? contactValues[0]!
        : -1;
  if (contacts < 0) {
    out.push({
      code: 'CPC',
      status: 'unavailable',
      reason: 'Inconsistent contactsInPeriod across cost records for period',
    });
  } else {
    out.push(
      contacts <= 0
        ? { code: 'CPC', status: 'unavailable', reason: 'Zero contacts in period' }
        : {
            code: 'CPC',
            status: 'ok',
            value: totalCents / contacts,
            unit: 'cents',
            n: contacts,
            note: `Period ${period}; currency EUR cents`,
          }
    );
  }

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
    const freshnessVals: number[] = [];
    for (const a of synced) {
      try {
        const ts = parseTimestamp(a.lastSyncAt!, 'adapter.lastSyncAt');
        if (ts > clock) continue;
        freshnessVals.push((clock - ts) / 60_000);
      } catch {
        // skip
      }
    }
    const freshness = mean(freshnessVals);
    out.push(
      freshness == null
        ? { code: 'INT_FRESH', status: 'unavailable', reason: 'No valid adapter sync timestamps' }
        : { code: 'INT_FRESH', status: 'ok', value: freshness, unit: 'minutes', n: freshnessVals.length }
    );
  }

  return out;
}
