import type {
  HubAdvertisingSpend,
  HubContact,
  HubOrder,
  HubOrderItem,
  HubProductCost,
  HubReportingPeriod,
} from './types.ts';
import { sumCents } from './currency.ts';

const DEFAULT_ELIGIBLE_STATUSES = new Set(['processing', 'completed']);
const DEFAULT_PAID_STATUSES = new Set(['paid', 'partially_refunded', 'refunded']);

export interface HubKpiInput {
  orders: HubOrder[];
  order_items: HubOrderItem[];
  advertising_spend: HubAdvertisingSpend[];
  product_costs: HubProductCost[];
  contacts: HubContact[];
  period: HubReportingPeriod;
  /**
   * When true (default), paid-channel spend uses periods fully contained in the
   * reporting window. Overlapping-but-not-contained rows are excluded and reported.
   */
  requireContainedAdPeriods?: boolean;
}

export interface HubKpiSnapshot {
  /** Net revenue from quarantine-safe eligible orders (one row per store_order_id). */
  net_revenue_cents: number;
  order_count: number;
  aov_cents: number;
  /** Paid-channel spend contained in the reporting window (Meta + Google Ads). */
  ad_spend_cents: number;
  /** Spend rows overlapping the window but not fully contained — excluded from MER. */
  ad_spend_overlap_excluded_cents: number;
  /**
   * Blended marketing efficiency ratio = net_revenue / contained paid ad spend.
   * Not attributed ROAS. Null when spend is zero.
   */
  mer_ratio: number | null;
  /**
   * @deprecated Alias of mer_ratio for prior fixtures — do not treat as attributed ROAS.
   */
  roas_ratio: number | null;
  new_customers: number;
  /** Blended CAC = contained paid spend / new customers in period. Not paid-channel CAC. */
  blended_cac_cents: number | null;
  /** @deprecated Alias of blended_cac_cents. */
  cac_cents: number | null;
  /**
   * Gross margin when every eligible line has a product cost. Null when coverage incomplete.
   * Missing COGS is never treated as zero.
   */
  gross_margin_cents: number | null;
  gross_margin_pct: number | null;
  cost_coverage_ratio: number;
  lines_missing_cost: number;
  lines_with_cost: number;
  quarantined_store_order_ids: string[];
  quarantined_order_record_ids: string[];
  monetary_validation_errors: string[];
}

function parseDay(iso: string): string {
  return iso.slice(0, 10);
}

function isInPeriod(iso: string, period: HubReportingPeriod): boolean {
  const day = parseDay(iso);
  return day >= period.start && day <= period.end;
}

function isInternalTestContact(contactId: string, contacts: HubContact[]): boolean {
  const c = contacts.find((x) => x.record_id === contactId);
  if (!c) return false;
  if (c.is_internal_test) return true;
  return c.email.endsWith('@client-helix-internal.invalid');
}

/** Integer-cent monetary fields must be finite non-negative integers (refunds may zero net). */
export function assertIntegerCents(value: number, field: string): string | null {
  if (!Number.isFinite(value)) return `${field}: not finite`;
  if (!Number.isInteger(value)) return `${field}: not integer cents`;
  if (value < 0) return `${field}: negative cents not allowed`;
  return null;
}

/**
 * Validate integer-cent boundaries. Store `net_revenue_cents` is authoritative —
 * component identity (gross − discount ± tax/shipping − refund) may differ by
 * tax-inclusive policy and is reported separately, not used to reject rows.
 */
export function validateOrderMonetaryFields(order: HubOrder): string[] {
  const errors: string[] = [];
  for (const [field, value] of [
    ['gross_revenue_cents', order.gross_revenue_cents],
    ['discount_cents', order.discount_cents],
    ['tax_cents', order.tax_cents],
    ['shipping_cents', order.shipping_cents],
    ['refund_cents', order.refund_cents],
    ['net_revenue_cents', order.net_revenue_cents],
  ] as const) {
    const err = assertIntegerCents(value, `${order.record_id}.${field}`);
    if (err) errors.push(err);
  }
  return errors;
}

/** Diagnostic only — does not gate eligibility. */
export function describeNetRevenuePolicyGap(order: HubOrder): string | null {
  const reconstructed =
    order.gross_revenue_cents -
    order.discount_cents +
    order.tax_cents +
    order.shipping_cents -
    order.refund_cents;
  if (reconstructed === order.net_revenue_cents) return null;
  return `${order.record_id}: SoR net=${order.net_revenue_cents} vs components=${reconstructed} (policy gap; SoR wins)`;
}

export function isEligibleOrder(
  order: HubOrder,
  contacts: HubContact[],
  period: HubReportingPeriod
): boolean {
  if (order.is_deleted) return false;
  if (!isInPeriod(order.order_placed_at, period)) return false;
  if (!DEFAULT_ELIGIBLE_STATUSES.has(order.order_status)) return false;
  if (!DEFAULT_PAID_STATUSES.has(order.payment_status)) return false;
  if (isInternalTestContact(order.contact_id, contacts)) return false;
  if (order.net_revenue_cents < 0) return false;
  if (validateOrderMonetaryFields(order).length > 0) return false;
  return true;
}

/**
 * Keep one canonical row per store_order_id. Duplicate identifiers are quarantined
 * (excluded from revenue and order count) until reconciliation resolves them.
 */
export function selectCanonicalEligibleOrders(
  eligible: HubOrder[]
): {
  canonical: HubOrder[];
  quarantined_store_order_ids: string[];
  quarantined_order_record_ids: string[];
} {
  const byStore = new Map<string, HubOrder[]>();
  for (const o of eligible) {
    const list = byStore.get(o.store_order_id) ?? [];
    list.push(o);
    byStore.set(o.store_order_id, list);
  }

  const canonical: HubOrder[] = [];
  const quarantined_store_order_ids: string[] = [];
  const quarantined_order_record_ids: string[] = [];

  for (const [storeId, rows] of byStore) {
    if (rows.length === 1) {
      canonical.push(rows[0]);
      continue;
    }
    quarantined_store_order_ids.push(storeId);
    for (const r of rows) quarantined_order_record_ids.push(r.record_id);
  }

  return { canonical, quarantined_store_order_ids, quarantined_order_record_ids };
}

function unitCogsAt(
  sku: string,
  orderDate: string,
  costs: HubProductCost[]
): number | null {
  const day = parseDay(orderDate);
  const candidates = costs
    .filter((c) => c.sku === sku && c.effective_from <= day)
    .sort((a, b) => b.effective_from.localeCompare(a.effective_from));
  if (!candidates.length) return null;
  return candidates[0].unit_cogs_cents;
}

function periodContained(
  rowStart: string,
  rowEnd: string,
  period: HubReportingPeriod
): boolean {
  return rowStart >= period.start && rowEnd <= period.end;
}

function periodOverlaps(
  rowStart: string,
  rowEnd: string,
  period: HubReportingPeriod
): boolean {
  return rowStart <= period.end && rowEnd >= period.start;
}

export function computeHubKpis(input: HubKpiInput): HubKpiSnapshot {
  const {
    orders,
    order_items,
    advertising_spend,
    product_costs,
    contacts,
    period,
    requireContainedAdPeriods = true,
  } = input;

  const monetary_validation_errors: string[] = [];
  for (const o of orders) {
    if (o.is_deleted) continue;
    monetary_validation_errors.push(...validateOrderMonetaryFields(o));
  }

  const eligibleRaw = orders.filter((o) => isEligibleOrder(o, contacts, period));
  const {
    canonical: eligible,
    quarantined_store_order_ids,
    quarantined_order_record_ids,
  } = selectCanonicalEligibleOrders(eligibleRaw);

  const net_revenue_cents = sumCents(eligible.map((o) => o.net_revenue_cents));
  const order_count = eligible.length;
  const aov_cents = order_count > 0 ? Math.floor(net_revenue_cents / order_count) : 0;

  const paidPlatforms = new Set(['meta', 'google_ads']);
  let ad_spend_cents = 0;
  let ad_spend_overlap_excluded_cents = 0;
  for (const s of advertising_spend) {
    if (!paidPlatforms.has(s.platform)) continue;
    if (!periodOverlaps(s.period_start, s.period_end, period)) continue;
    if (requireContainedAdPeriods) {
      if (periodContained(s.period_start, s.period_end, period)) {
        ad_spend_cents += s.spend_cents;
      } else {
        ad_spend_overlap_excluded_cents += s.spend_cents;
      }
    } else {
      ad_spend_cents += s.spend_cents;
    }
  }

  const mer_ratio =
    ad_spend_cents > 0 ? Math.round((net_revenue_cents / ad_spend_cents) * 100) / 100 : null;

  const eligibleAllTime = orders.filter(
    (o) =>
      !o.is_deleted &&
      DEFAULT_ELIGIBLE_STATUSES.has(o.order_status) &&
      DEFAULT_PAID_STATUSES.has(o.payment_status) &&
      !isInternalTestContact(o.contact_id, contacts) &&
      o.net_revenue_cents >= 0 &&
      validateOrderMonetaryFields(o).length === 0
  );

  const firstOrderByContact = new Map<string, string>();
  for (const o of eligibleAllTime) {
    const prior = firstOrderByContact.get(o.contact_id);
    const day = parseDay(o.order_placed_at);
    if (!prior || day < prior) {
      firstOrderByContact.set(o.contact_id, day);
    }
  }

  const new_customers = [...firstOrderByContact.entries()].filter(
    ([, firstDay]) => firstDay >= period.start && firstDay <= period.end
  ).length;

  const blended_cac_cents =
    new_customers > 0 && ad_spend_cents > 0 ? Math.floor(ad_spend_cents / new_customers) : null;

  const eligibleIds = new Set(eligible.map((o) => o.record_id));
  let lines_with_cost = 0;
  let lines_missing_cost = 0;
  let gross_margin_cents = 0;
  let coverageComplete = true;

  for (const line of order_items) {
    if (!eligibleIds.has(line.order_id)) continue;
    const order = eligible.find((o) => o.record_id === line.order_id);
    if (!order) continue;
    const unit = unitCogsAt(line.sku, order.order_placed_at, product_costs);
    if (unit === null) {
      lines_missing_cost += 1;
      coverageComplete = false;
      continue;
    }
    lines_with_cost += 1;
    const cogs = unit * line.quantity;
    gross_margin_cents += line.line_total_cents - cogs;
  }

  if (coverageComplete) {
    for (const order of eligible) {
      if (order.refund_cents <= 0 || order.gross_revenue_cents <= 0) continue;
      const lines = order_items.filter((l) => l.order_id === order.record_id);
      const lineGross = sumCents(lines.map((l) => l.line_total_cents));
      if (lineGross <= 0) continue;
      // Refunds reduce margin using the same net-revenue policy (order-level refund cents).
      const refundShare = Math.round((order.refund_cents * lineGross) / order.gross_revenue_cents);
      gross_margin_cents -= refundShare;
    }
  }

  const totalLines = lines_with_cost + lines_missing_cost;
  const cost_coverage_ratio =
    totalLines > 0 ? Math.round((lines_with_cost / totalLines) * 10000) / 10000 : 1;

  const marginCents = coverageComplete ? gross_margin_cents : null;
  const gross_margin_pct =
    marginCents !== null && net_revenue_cents > 0
      ? Math.round((marginCents / net_revenue_cents) * 10000) / 10000
      : null;

  return {
    net_revenue_cents,
    order_count,
    aov_cents,
    ad_spend_cents,
    ad_spend_overlap_excluded_cents,
    mer_ratio,
    roas_ratio: mer_ratio,
    new_customers,
    blended_cac_cents,
    cac_cents: blended_cac_cents,
    gross_margin_cents: marginCents,
    gross_margin_pct,
    cost_coverage_ratio,
    lines_missing_cost,
    lines_with_cost,
    quarantined_store_order_ids,
    quarantined_order_record_ids,
    monetary_validation_errors,
  };
}
