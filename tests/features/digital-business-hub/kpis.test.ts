import { describe, it, expect, beforeAll } from 'vitest';
import { computeHubKpis } from '../../../src/features/digital-business-hub/kpis.ts';
import { splitAuthoritativeAndSheetOrders } from '../../../src/features/digital-business-hub/reconcileOrders.ts';
import {
  loadSyntheticHubFromCsv,
  NOV_2025_PERIOD,
  SYNTHETIC_SEED,
} from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';
import type { HubSyntheticBundle } from '../../../src/features/digital-business-hub/types.ts';

describe('Digital Business Hub KPIs', () => {
  let bundle: HubSyntheticBundle;

  beforeAll(async () => {
    expect(SYNTHETIC_SEED).toBe(42);
    bundle = await loadSyntheticHubFromCsv();
  });

  it('computes November 2025 net revenue and order count from SoR orders', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const kpis = computeHubKpis({
      ...bundle,
      orders: authoritative,
      period: NOV_2025_PERIOD,
    });
    expect(kpis.net_revenue_cents).toBe(1_441_000);
    expect(kpis.order_count).toBe(12);
    expect(kpis.aov_cents).toBe(120_083);
    expect(kpis.ad_spend_cents).toBe(420_000);
    expect(kpis.roas_ratio).toBe(3.43);
    expect(kpis.new_customers).toBe(9);
    expect(kpis.cac_cents).toBe(46_666);
    expect(kpis.gross_margin_cents).toBe(657_650);
    expect(kpis.gross_margin_pct).toBe(0.4564);
  });
});