import type { HubCampaignPerformance } from './types.ts';
import { sumCents } from './currency.ts';

export interface AttributionRollup {
  /**
   * Summing `platform_conversions` across Meta and Google **over-counts** purchases;
   * use `unique_transaction_count` for order-adjacent diagnostics.
   */
  naive_platform_conversion_sum: number;
  naive_attributed_value_cents: number;
  unique_transaction_count: number;
  unique_attributed_value_cents: number;
  by_transaction_id: Map<string, { platforms: string[]; value_cents: number }>;
}

/**
 * Deduplicate platform-reported conversions by `attribution_transaction_id`
 * (typically the store order id). Last writer wins on value collisions.
 */
export function rollupAttribution(
  rows: HubCampaignPerformance[],
  period?: { start: string; end: string }
): AttributionRollup {
  const inPeriod = (r: HubCampaignPerformance) => {
    if (!period) return true;
    return r.period_start <= period.end && r.period_end >= period.start;
  };

  const scoped = rows.filter(
    (r) => inPeriod(r) && (r.platform === 'meta' || r.platform === 'google_ads')
  );

  const naive_platform_conversion_sum = scoped.reduce((a, r) => a + r.platform_conversions, 0);
  const naive_attributed_value_cents = sumCents(
    scoped.map((r) => r.platform_conversion_value_cents)
  );

  const by_transaction_id = new Map<string, { platforms: string[]; value_cents: number }>();
  for (const row of scoped) {
    const key = row.attribution_transaction_id;
    if (!key) continue;
    const existing = by_transaction_id.get(key);
    if (!existing) {
      by_transaction_id.set(key, {
        platforms: [row.platform],
        value_cents: row.platform_conversion_value_cents,
      });
    } else {
      if (!existing.platforms.includes(row.platform)) {
        existing.platforms.push(row.platform);
      }
      existing.value_cents = Math.max(existing.value_cents, row.platform_conversion_value_cents);
    }
  }

  const unique_attributed_value_cents = sumCents(
    [...by_transaction_id.values()].map((v) => v.value_cents)
  );

  return {
    naive_platform_conversion_sum,
    naive_attributed_value_cents,
    unique_transaction_count: by_transaction_id.size,
    unique_attributed_value_cents,
    by_transaction_id,
  };
}