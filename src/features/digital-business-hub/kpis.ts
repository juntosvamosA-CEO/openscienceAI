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
}

export interface HubKpiSnapshot {
  net_revenue_cents: number;
  order_count: number;
  aov_cents: number;
  ad_spend_cents: number;
  /** Order-based ROAS — numerator is SoR net revenue, not platform attribution. */
  roas_ratio: number | null;
  new_customers: number;
  cac_cents: number | null;
  gross_margin_cents: number;
  gross_margin_pct: number | null;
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
  return true;
}

function unitCogsAt(sku: string, orderDate: string, costs: HubProductCost[]): number {
  const day = parseDay(orderDate);
  const candidates = costs
    .filter((c) => c.sku === sku && c.effective_from <= day)
    .sort((a, b) => b.effective_from.localeCompare(a.effective_from));
  return candidates[0]?.unit_cogs_cents ?? 0;
}

export function computeHubKpis(input: HubKpiInput): HubKpiSnapshot {
  const { orders, order_items, advertising_spend, product_costs, contacts, period } = input;

  const eligible = orders.filter((o) => isEligibleOrder(o, contacts, period));
  const net_revenue_cents = sumCents(eligible.map((o) => o.net_revenue_cents));
  const order_count = new Set(eligible.map((o) => o.store_order_id)).size;
  const aov_cents = order_count > 0 ? Math.floor(net_revenue_cents / order_count) : 0;

  const adRows = advertising_spend.filter(
    (s) =>
      (s.platform === 'meta' || s.platform === 'google_ads') &&
      s.period_start <= period.end &&
      s.period_end >= period.start
  );
  const ad_spend_cents = sumCents(adRows.map((s) => s.spend_cents));
  const roas_ratio =
    ad_spend_cents > 0 ? Math.round((net_revenue_cents / ad_spend_cents) * 100) / 100 : null;

  const eligibleAllTime = orders.filter(
    (o) =>
      !o.is_deleted &&
      DEFAULT_ELIGIBLE_STATUSES.has(o.order_status) &&
      DEFAULT_PAID_STATUSES.has(o.payment_status) &&
      !isInternalTestContact(o.contact_id, contacts) &&
      o.net_revenue_cents >= 0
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

  const cac_cents =
    new_customers > 0 && ad_spend_cents > 0 ? Math.floor(ad_spend_cents / new_customers) : null;

  const eligibleIds = new Set(eligible.map((o) => o.record_id));
  let gross_margin_cents = 0;
  for (const line of order_items) {
    if (!eligibleIds.has(line.order_id)) continue;
    const order = eligible.find((o) => o.record_id === line.order_id);
    if (!order) continue;
    const cogs = unitCogsAt(line.sku, order.order_placed_at, product_costs) * line.quantity;
    gross_margin_cents += line.line_total_cents - cogs;
  }

  // Proportional refund apportionment at order level when line-level refunds absent.
  for (const order of eligible) {
    if (order.refund_cents <= 0 || order.gross_revenue_cents <= 0) continue;
    const lines = order_items.filter((l) => l.order_id === order.record_id);
    const lineGross = sumCents(lines.map((l) => l.line_total_cents));
    if (lineGross <= 0) continue;
    const refundShare = Math.round((order.refund_cents * lineGross) / order.gross_revenue_cents);
    gross_margin_cents -= refundShare;
  }

  const gross_margin_pct =
    net_revenue_cents > 0
      ? Math.round((gross_margin_cents / net_revenue_cents) * 10000) / 10000
      : null;

  return {
    net_revenue_cents,
    order_count,
    aov_cents,
    ad_spend_cents,
    roas_ratio,
    new_customers,
    cac_cents,
    gross_margin_cents,
    gross_margin_pct,
  };
}