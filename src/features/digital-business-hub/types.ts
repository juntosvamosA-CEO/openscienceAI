export type HubLifecycleStage = 'subscriber' | 'lead' | 'customer' | 'churned';
export type HubOrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
export type HubPaymentStatus = 'authorized' | 'paid' | 'partially_refunded' | 'refunded';
export type MarketingPlatform = 'meta' | 'google_ads' | 'ga4';
export type ReconciliationExceptionType =
  | 'duplicate_order'
  | 'amount_mismatch'
  | 'fulfillment_gap'
  | 'refund_mismatch'
  | 'missing_order'
  | 'duplicate_contact'
  | 'incomplete_import'
  | 'value_conflict';

export type HubFulfillmentStatus =
  | 'unfulfilled'
  | 'partial'
  | 'shipped'
  | 'delivered'
  | 'returned'
  | 'cancelled';

export interface HubContact {
  record_id: string;
  organization_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_e164: string;
  locale: string;
  lifecycle_stage: HubLifecycleStage;
  store_customer_id: string;
  marketing_opt_in: boolean;
  dedup_hash: string;
  is_internal_test: boolean;
  is_deleted: boolean;
  created_at: string;
}

export interface HubOrganization {
  record_id: string;
  legal_name: string;
  country_code: string;
  vat_id: string;
  segment: string;
  default_payment_terms: string;
  created_at: string;
}

export interface HubLead {
  record_id: string;
  contact_id: string;
  channel: string;
  status: string;
  qualification_score: number;
  assigned_to: string;
  form_response_id: string;
  duplicate_of: string;
  created_at: string;
}

export interface HubOrder {
  record_id: string;
  store_order_id: string;
  contact_id: string;
  order_placed_at: string;
  order_status: HubOrderStatus;
  gross_revenue_cents: number;
  discount_cents: number;
  tax_cents: number;
  shipping_cents: number;
  refund_cents: number;
  net_revenue_cents: number;
  currency: string;
  payment_status: HubPaymentStatus;
  is_deleted: boolean;
}

export interface HubOrderItem {
  record_id: string;
  order_id: string;
  store_line_id: string;
  sku: string;
  product_name: string;
  quantity: number;
  unit_price_cents: number;
  line_total_cents: number;
  configuration_json: string;
}

export interface HubFulfillment {
  record_id: string;
  order_id: string;
  carrier: string;
  tracking_number: string;
  shipped_at: string;
  delivered_at: string;
  fulfillment_status: string;
  fulfillment_cost_cents: number;
}

export interface HubCampaignPerformance {
  record_id: string;
  platform: MarketingPlatform;
  campaign_id: string;
  campaign_name: string;
  period_start: string;
  period_end: string;
  impressions: number;
  clicks: number;
  platform_conversions: number;
  platform_conversion_value_cents: number;
  attribution_transaction_id: string;
  sessions: number;
}

export interface HubAdvertisingSpend {
  record_id: string;
  platform: MarketingPlatform;
  campaign_id: string;
  spend_cents: number;
  currency: string;
  invoice_period: string;
  period_start: string;
  period_end: string;
}

export interface HubProductCost {
  record_id: string;
  sku: string;
  effective_from: string;
  unit_cogs_cents: number;
  material_notes: string;
}

export interface HubSyntheticBundle {
  contacts: HubContact[];
  organizations: HubOrganization[];
  leads: HubLead[];
  orders: HubOrder[];
  order_items: HubOrderItem[];
  fulfillments: HubFulfillment[];
  campaign_performance: HubCampaignPerformance[];
  advertising_spend: HubAdvertisingSpend[];
  product_costs: HubProductCost[];
}

export interface HubReportingPeriod {
  start: string;
  end: string;
}
