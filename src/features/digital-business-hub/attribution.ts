import type { HubCampaignPerformance, HubReportingPeriod } from './types.ts';
import { sumCents } from './currency.ts';

export interface AttributionConflict {
  attribution_transaction_id: string;
  platforms: string[];
  values_cents: number[];
}

export interface AttributionRollup {
  /**
   * Summing `platform_conversions` across Meta and Google **over-counts** purchases;
   * use `unique_transaction_count` for order-adjacent diagnostics.
   */
  naive_platform_conversion_sum: number;
  naive_attributed_value_cents: number;
  unique_transaction_count: number;
  /**
   * Sum of attributed values only where platforms agree (or a single platform reports).
   * Conflicting values are excluded from this total and listed in `conflicts`.
   */
  unique_attributed_value_cents: number;
  conflicts: AttributionConflict[];
  /** Share of campaign rows that carry a non-empty attribution_transaction_id. */
  attribution_coverage_ratio: number;
  rows_with_transaction_id: number;
  rows_without_transaction_id: number;
  by_transaction_id: Map<string, { platforms: string[]; value_cents: number | null; conflict: boolean }>;
}

function periodOverlaps(
  rowStart: string,
  rowEnd: string,
  period: HubReportingPeriod
): boolean {
  return rowStart <= period.end && rowEnd >= period.start;
}

function periodContained(
  rowStart: string,
  rowEnd: string,
  period: HubReportingPeriod
): boolean {
  return rowStart >= period.start && rowEnd <= period.end;
}

/**
 * Deduplicate platform-reported conversions by `attribution_transaction_id`
 * (typically the store order id). Conflicting attributed values are flagged —
 * never silently reduced with Math.max.
 *
 * Period policy: only rows **fully contained** in the reporting window contribute
 * to unique attribution totals. Overlapping-but-not-contained rows are ignored
 * for rollup (same containment rule as paid spend for MER).
 */
export function rollupAttribution(
  rows: HubCampaignPerformance[],
  period?: HubReportingPeriod
): AttributionRollup {
  const scoped = rows.filter((r) => {
    if (r.platform !== 'meta' && r.platform !== 'google_ads') return false;
    if (!period) return true;
    if (!periodOverlaps(r.period_start, r.period_end, period)) return false;
    return periodContained(r.period_start, r.period_end, period);
  });

  const naive_platform_conversion_sum = scoped.reduce((a, r) => a + r.platform_conversions, 0);
  const naive_attributed_value_cents = sumCents(
    scoped.map((r) => r.platform_conversion_value_cents)
  );

  const rows_with_transaction_id = scoped.filter((r) => Boolean(r.attribution_transaction_id)).length;
  const rows_without_transaction_id = scoped.length - rows_with_transaction_id;
  const attribution_coverage_ratio =
    scoped.length > 0
      ? Math.round((rows_with_transaction_id / scoped.length) * 10000) / 10000
      : 1;

  const by_transaction_id = new Map<
    string,
    { platforms: string[]; value_cents: number | null; conflict: boolean; values: number[] }
  >();

  for (const row of scoped) {
    const key = row.attribution_transaction_id;
    if (!key) continue;
    const existing = by_transaction_id.get(key);
    if (!existing) {
      by_transaction_id.set(key, {
        platforms: [row.platform],
        value_cents: row.platform_conversion_value_cents,
        conflict: false,
        values: [row.platform_conversion_value_cents],
      });
    } else {
      if (!existing.platforms.includes(row.platform)) {
        existing.platforms.push(row.platform);
      }
      existing.values.push(row.platform_conversion_value_cents);
      const uniqueValues = [...new Set(existing.values)];
      if (uniqueValues.length > 1) {
        existing.conflict = true;
        existing.value_cents = null;
      } else {
        existing.value_cents = uniqueValues[0];
        existing.conflict = false;
      }
    }
  }

  const conflicts: AttributionConflict[] = [];
  const agreedValues: number[] = [];
  for (const [id, entry] of by_transaction_id) {
    if (entry.conflict) {
      conflicts.push({
        attribution_transaction_id: id,
        platforms: [...entry.platforms],
        values_cents: [...new Set(entry.values)],
      });
    } else if (entry.value_cents !== null) {
      agreedValues.push(entry.value_cents);
    }
  }

  return {
    naive_platform_conversion_sum,
    naive_attributed_value_cents,
    unique_transaction_count: by_transaction_id.size,
    unique_attributed_value_cents: sumCents(agreedValues),
    conflicts,
    attribution_coverage_ratio,
    rows_with_transaction_id,
    rows_without_transaction_id,
    by_transaction_id: new Map(
      [...by_transaction_id.entries()].map(([k, v]) => [
        k,
        {
          platforms: v.platforms,
          value_cents: v.value_cents,
          conflict: v.conflict,
        },
      ])
    ),
  };
}
