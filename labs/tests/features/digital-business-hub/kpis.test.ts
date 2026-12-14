import { describe, it, expect, beforeAll } from 'vitest';
import {
  computeHubKpis,
  selectCanonicalEligibleOrders,
  isEligibleOrder,
  validateOrderMonetaryFields,
} from '../../../src/features/digital-business-hub/kpis.ts';
import { splitAuthoritativeAndSheetOrders } from '../../../src/features/digital-business-hub/reconcileOrders.ts';
import {
  loadSyntheticHubFromCsv,
  NOV_2025_PERIOD,
  SYNTHETIC_SEED,
} from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';
import type { HubOrder, HubSyntheticBundle } from '../../../src/features/digital-business-hub/types.ts';

function cloneOrder(base: HubOrder, overrides: Partial<HubOrder>): HubOrder {
  return { ...base, ...overrides };
}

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
    expect(kpis.mer_ratio).toBe(3.43);
    expect(kpis.roas_ratio).toBe(3.43);
    expect(kpis.new_customers).toBe(9);
    expect(kpis.blended_cac_cents).toBe(46_666);
    expect(kpis.gross_margin_cents).toBe(657_650);
    expect(kpis.gross_margin_pct).toBe(0.4564);
    expect(kpis.cost_coverage_ratio).toBe(1);
    expect(kpis.quarantined_store_order_ids).toEqual([]);
  });

  it('quarantines duplicate store_order_id so revenue is not inflated', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const base = authoritative.find((o) => o.store_order_id === 'SHOP-2025-11001')!;
    const dup = cloneOrder(base, {
      record_id: 'HEL-ORD-DUP',
      net_revenue_cents: base.net_revenue_cents,
    });
    const kpis = computeHubKpis({
      ...bundle,
      orders: [...authoritative, dup],
      period: NOV_2025_PERIOD,
    });
    expect(kpis.quarantined_store_order_ids).toContain('SHOP-2025-11001');
    expect(kpis.order_count).toBe(11);
    expect(kpis.net_revenue_cents).toBe(1_441_000 - base.net_revenue_cents);
  });

  it('rejects non-integer cents from eligibility', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const bad = cloneOrder(authoritative[0], {
      record_id: 'HEL-ORD-FLOAT',
      store_order_id: 'SHOP-FLOAT',
      net_revenue_cents: 12.5 as unknown as number,
    });
    expect(validateOrderMonetaryFields(bad).length).toBeGreaterThan(0);
    expect(isEligibleOrder(bad, bundle.contacts, NOV_2025_PERIOD)).toBe(false);
  });

  it('returns unavailable margin when product cost is missing', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const kpis = computeHubKpis({
      ...bundle,
      orders: authoritative,
      product_costs: [],
      period: NOV_2025_PERIOD,
    });
    expect(kpis.gross_margin_cents).toBeNull();
    expect(kpis.gross_margin_pct).toBeNull();
    expect(kpis.lines_missing_cost).toBeGreaterThan(0);
    expect(kpis.cost_coverage_ratio).toBe(0);
  });

  it('excludes overlapping ad spend windows from MER (containment policy)', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const kpis = computeHubKpis({
      ...bundle,
      orders: authoritative,
      advertising_spend: [
        ...bundle.advertising_spend,
        {
          record_id: 'HEL-ADV-OVERLAP',
          platform: 'meta',
          campaign_id: 'META-OVER',
          spend_cents: 50_000,
          currency: 'EUR',
          invoice_period: '2025-10/11',
          period_start: '2025-10-15',
          period_end: '2025-11-15',
        },
      ],
      period: NOV_2025_PERIOD,
    });
    expect(kpis.ad_spend_cents).toBe(420_000);
    expect(kpis.ad_spend_overlap_excluded_cents).toBe(50_000);
  });

  it('selectCanonicalEligibleOrders quarantines all duplicates', () => {
    const rows: HubOrder[] = [
      cloneOrder(bundle.orders[0], { store_order_id: 'X1', record_id: 'A' }),
      cloneOrder(bundle.orders[0], { store_order_id: 'X1', record_id: 'B' }),
      cloneOrder(bundle.orders[0], { store_order_id: 'X2', record_id: 'C' }),
    ];
    const result = selectCanonicalEligibleOrders(rows);
    expect(result.canonical.map((r) => r.record_id)).toEqual(['C']);
    expect(result.quarantined_store_order_ids).toEqual(['X1']);
  });
});
