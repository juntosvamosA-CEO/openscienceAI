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
    expect(rollup.naive_attributed_value_cents).toBeGreaterThan(
      rollup.unique_attributed_value_cents
    );
    const shop11003 = rollup.by_transaction_id.get('SHOP-2025-11003');
    expect(shop11003?.platforms).toContain('meta');
  });
});