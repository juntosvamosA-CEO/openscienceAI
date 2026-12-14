import { describe, it, expect, beforeAll } from 'vitest';
import { rollupAttribution } from '../../../src/features/digital-business-hub/attribution.ts';
import {
  loadSyntheticHubFromCsv,
  NOV_2025_PERIOD,
} from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';
import type { HubCampaignPerformance } from '../../../src/features/digital-business-hub/types.ts';

describe('Marketing attribution rollup', () => {
  let rows: HubCampaignPerformance[];

  beforeAll(async () => {
    const bundle = await loadSyntheticHubFromCsv();
    rows = bundle.campaign_performance;
  });

  it('does not treat summed platform conversions as unique orders', () => {
    const rollup = rollupAttribution(rows, NOV_2025_PERIOD);
    expect(rollup.naive_platform_conversion_sum).toBeGreaterThan(rollup.unique_transaction_count);
    expect(rollup.naive_attributed_value_cents).toBeGreaterThanOrEqual(
      rollup.unique_attributed_value_cents
    );
    const shop11003 = rollup.by_transaction_id.get('SHOP-2025-11003');
    expect(shop11003?.platforms).toContain('meta');
  });

  it('flags conflicting attributed values instead of taking the maximum', () => {
    const conflictRows: HubCampaignPerformance[] = [
      {
        record_id: 'C1',
        platform: 'meta',
        campaign_id: 'M1',
        campaign_name: 'M',
        period_start: '2025-11-01',
        period_end: '2025-11-30',
        impressions: 1,
        clicks: 1,
        platform_conversions: 1,
        platform_conversion_value_cents: 10000,
        attribution_transaction_id: 'SHOP-CONFLICT',
        sessions: 1,
      },
      {
        record_id: 'C2',
        platform: 'google_ads',
        campaign_id: 'G1',
        campaign_name: 'G',
        period_start: '2025-11-01',
        period_end: '2025-11-30',
        impressions: 1,
        clicks: 1,
        platform_conversions: 1,
        platform_conversion_value_cents: 15000,
        attribution_transaction_id: 'SHOP-CONFLICT',
        sessions: 1,
      },
    ];
    const rollup = rollupAttribution(conflictRows, NOV_2025_PERIOD);
    expect(rollup.conflicts).toHaveLength(1);
    expect(rollup.conflicts[0].values_cents.sort()).toEqual([10000, 15000]);
    expect(rollup.unique_attributed_value_cents).toBe(0);
    expect(rollup.by_transaction_id.get('SHOP-CONFLICT')?.conflict).toBe(true);
  });

  it('reports attribution coverage for rows without transaction ids', () => {
    const mixed: HubCampaignPerformance[] = [
      {
        record_id: 'C1',
        platform: 'meta',
        campaign_id: 'M1',
        campaign_name: 'M',
        period_start: '2025-11-01',
        period_end: '2025-11-30',
        impressions: 1,
        clicks: 1,
        platform_conversions: 1,
        platform_conversion_value_cents: 10000,
        attribution_transaction_id: 'SHOP-1',
        sessions: 1,
      },
      {
        record_id: 'C2',
        platform: 'meta',
        campaign_id: 'M2',
        campaign_name: 'M2',
        period_start: '2025-11-01',
        period_end: '2025-11-30',
        impressions: 1,
        clicks: 1,
        platform_conversions: 1,
        platform_conversion_value_cents: 5000,
        attribution_transaction_id: '',
        sessions: 1,
      },
    ];
    const rollup = rollupAttribution(mixed, NOV_2025_PERIOD);
    expect(rollup.rows_without_transaction_id).toBe(1);
    expect(rollup.attribution_coverage_ratio).toBe(0.5);
  });
});
