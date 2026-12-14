import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  HubAdvertisingSpend,
  HubCampaignPerformance,
  HubContact,
  HubFulfillment,
  HubLead,
  HubOrder,
  HubOrderItem,
  HubOrganization,
  HubProductCost,
  HubSyntheticBundle,
} from '../types.ts';

/** Documented fixture seed (hand-authored CSVs; not a PRNG stream). */
export const SYNTHETIC_SEED = 42;

const syntheticDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../../../case-studies/digital-business-hub/data/synthetic'
);

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseCsv(text: string): Record<string, string>[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).filter(Boolean).map((line) => {
    const cells = parseCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = cells[idx] ?? '';
    });
    return row;
  });
}

const num = (v: string) => (v === '' ? 0 : Number(v));
const bool = (v: string) => v === 'true';

async function readTable(name: string): Promise<Record<string, string>[]> {
  const file = path.join(syntheticDir, name);
  const text = await readFile(file, 'utf8');
  return parseCsv(text);
}

export async function loadSyntheticHubFromCsv(): Promise<HubSyntheticBundle> {
  const [
    contactsRaw,
    organizationsRaw,
    leadsRaw,
    ordersRaw,
    orderItemsRaw,
    fulfillmentRaw,
    campaignRaw,
    spendRaw,
    costsRaw,
  ] = await Promise.all([
    readTable('contacts.csv'),
    readTable('organizations.csv'),
    readTable('leads.csv'),
    readTable('orders.csv'),
    readTable('order_items.csv'),
    readTable('fulfillment.csv'),
    readTable('campaign_performance.csv'),
    readTable('advertising_spend.csv'),
    readTable('product_costs.csv'),
  ]);

  const contacts: HubContact[] = contactsRaw.map((r) => ({
    record_id: r.record_id,
    organization_id: r.organization_id,
    first_name: r.first_name,
    last_name: r.last_name,
    email: r.email,
    phone_e164: r.phone_e164,
    locale: r.locale,
    lifecycle_stage: r.lifecycle_stage as HubContact['lifecycle_stage'],
    store_customer_id: r.store_customer_id,
    marketing_opt_in: bool(r.marketing_opt_in),
    dedup_hash: r.dedup_hash,
    is_internal_test: bool(r.is_internal_test),
    is_deleted: bool(r.is_deleted),
    created_at: r.created_at,
  }));

  const organizations: HubOrganization[] = organizationsRaw.map((r) => ({
    record_id: r.record_id,
    legal_name: r.legal_name,
    country_code: r.country_code,
    vat_id: r.vat_id,
    segment: r.segment,
    default_payment_terms: r.default_payment_terms,
    created_at: r.created_at,
  }));

  const leads: HubLead[] = leadsRaw.map((r) => ({
    record_id: r.record_id,
    contact_id: r.contact_id,
    channel: r.channel,
    status: r.status,
    qualification_score: num(r.qualification_score),
    assigned_to: r.assigned_to,
    form_response_id: r.form_response_id,
    duplicate_of: r.duplicate_of,
    created_at: r.created_at,
  }));

  const orders: HubOrder[] = ordersRaw.map((r) => ({
    record_id: r.record_id,
    store_order_id: r.store_order_id,
    contact_id: r.contact_id,
    order_placed_at: r.order_placed_at,
    order_status: r.order_status as HubOrder['order_status'],
    gross_revenue_cents: num(r.gross_revenue_cents),
    discount_cents: num(r.discount_cents),
    tax_cents: num(r.tax_cents),
    shipping_cents: num(r.shipping_cents),
    refund_cents: num(r.refund_cents),
    net_revenue_cents: num(r.net_revenue_cents),
    currency: r.currency,
    payment_status: r.payment_status as HubOrder['payment_status'],
    is_deleted: bool(r.is_deleted),
  }));

  const order_items: HubOrderItem[] = orderItemsRaw.map((r) => ({
    record_id: r.record_id,
    order_id: r.order_id,
    store_line_id: r.store_line_id,
    sku: r.sku,
    product_name: r.product_name,
    quantity: num(r.quantity),
    unit_price_cents: num(r.unit_price_cents),
    line_total_cents: num(r.line_total_cents),
    configuration_json: r.configuration_json,
  }));

  const fulfillments: HubFulfillment[] = fulfillmentRaw.map((r) => ({
    record_id: r.record_id,
    order_id: r.order_id,
    carrier: r.carrier,
    tracking_number: r.tracking_number,
    shipped_at: r.shipped_at,
    delivered_at: r.delivered_at,
    fulfillment_status: r.fulfillment_status,
    fulfillment_cost_cents: num(r.fulfillment_cost_cents),
  }));

  const campaign_performance: HubCampaignPerformance[] = campaignRaw.map((r) => ({
    record_id: r.record_id,
    platform: r.platform as HubCampaignPerformance['platform'],
    campaign_id: r.campaign_id,
    campaign_name: r.campaign_name,
    period_start: r.period_start,
    period_end: r.period_end,
    impressions: num(r.impressions),
    clicks: num(r.clicks),
    platform_conversions: num(r.platform_conversions),
    platform_conversion_value_cents: num(r.platform_conversion_value_cents),
    attribution_transaction_id: r.attribution_transaction_id,
    sessions: num(r.sessions),
  }));

  const advertising_spend: HubAdvertisingSpend[] = spendRaw.map((r) => ({
    record_id: r.record_id,
    platform: r.platform as HubAdvertisingSpend['platform'],
    campaign_id: r.campaign_id,
    spend_cents: num(r.spend_cents),
    currency: r.currency,
    invoice_period: r.invoice_period,
    period_start: r.period_start,
    period_end: r.period_end,
  }));

  const product_costs: HubProductCost[] = costsRaw.map((r) => ({
    record_id: r.record_id,
    sku: r.sku,
    effective_from: r.effective_from,
    unit_cogs_cents: num(r.unit_cogs_cents),
    material_notes: r.material_notes,
  }));

  return {
    contacts,
    organizations,
    leads,
    orders,
    order_items,
    fulfillments,
    campaign_performance,
    advertising_spend,
    product_costs,
  };
}

export const NOV_2025_PERIOD = { start: '2025-11-01', end: '2025-11-30' } as const;