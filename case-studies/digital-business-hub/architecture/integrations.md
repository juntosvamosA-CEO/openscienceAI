# Integration Specifications — Client Helix Hub

All integrations are orchestrated by **Apps Script** unless noted. Jobs must be **idempotent** (upsert by `source_record_key`), log to `Import logs`, and respect [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) (accessed **2026-12-14**): **6 min/execution**, **6 hours trigger runtime/day**, **UrlFetch 100k/day**.

**Attribution limitation (global):** Platform-reported conversions from Meta and Google are **overlapping, attributed events**. They **must not** be summed as unique transactions or replace `Orders.net_revenue_cents`.

---

## 1. WordPress / e-commerce (order SoR)

**Assumption:** Client Helix runs a WordPress-class storefront. **WooCommerce is a plausible integration** shape given REST patterns; the production plugin stack is **not verified** in this portfolio — treat connector details as design templates until Client Helix confirms.

### 1A. CSV export path (baseline fallback)

| Aspect | Specification |
|--------|----------------|
| **Trigger** | Time-driven (hourly) + manual “Import now” menu |
| **Source** | Scheduled WooCommerce/order plugin CSV to Drive folder `Imports/Orders/` OR manual export drop |
| **Files** | `orders_YYYYMMDD_HH.csv`, `order_items_*.csv`, `refunds_*.csv` |
| **Auth** | Drive file ACL — script runs as deployer or dedicated automation account |
| **Order IDs** | Map `store_order_id` = platform order number (string); never cast to float |
| **Refunds** | Separate rows or `refund_cents` aggregate per order; import must not double-count partial refunds |
| **Pagination** | N/A for file-based; use `updated_since` export if plugin supports |

**Validation on ingest:**

- Required: `store_order_id`, `order_placed_at`, `currency`, line SKU/qty/price.  
- Reject row → `Import logs.rows_rejected`; create `Reconciliation exceptions` if header totals ≠ sum(lines).  
- Status mapping table in Script config (plugin statuses → hub ENUM).

### 1B. REST API path (preferred when available)

| Aspect | Specification |
|--------|----------------|
| **Endpoint pattern** | WooCommerce-like: `/wp-json/wc/v3/orders` (confirm base URL) |
| **Auth** | OAuth 1.0a consumer key/secret or Application Passwords — stored in Script Properties, not Sheet cells |
| **Pagination** | `page` + `per_page` (max 100); loop until empty; **checkpoint** `last_modified` in `Import logs.checkpoint` |
| **Incremental** | Query `after={iso}` on `modified` field |
| **Rate limits** | Plugin/host dependent — exponential backoff; max 3 retries per page then `partial` log |
| **Order IDs** | Store numeric id + `order_key` if present; both in `source_record_key` composite |

### Refunds

- Pull refund objects linked to parent order id.  
- Set `Orders.refund_cents` = sum(refunds) for period; adjust `net_revenue_cents` per formulas.  
- If refund references line items, mirror in `Order items` adjustment columns or notes — do not delete historical lines.

### Fulfillment reconciliation

Compare store shipment records vs `Fulfillment` tab:

| Check | Action |
|-------|--------|
| Store `completed` but hub `unfulfilled` | Exception `fulfillment_gap` |
| Tracking in hub only | Pull carrier status or flag manual verify |
| Partial shipments | `fulfillment_status=partial` |

**Manual fallback:** Ops pastes carrier CSV into `Imports/Fulfillment/`; same parser pipeline.

---

## 2. Meta Ads

See ADR-HUB-003. **CSV fallback first**; API conditional.

### 2A. CSV import (Phase A)

| Aspect | Specification |
|--------|----------------|
| **Source** | Ads Manager → Export → `Campaign report` CSV to `Imports/Meta/` |
| **Cadence** | Weekly minimum; daily when coordinator available |
| **Columns** | Campaign ID, Campaign name, Amount spent, Impressions, Link clicks, Results, Result value (attributed) |
| **Currency** | EUR (Client Helix); reject mixed-currency files |
| **Mapping** | → `Advertising spend.spend_cents`, `Campaign performance` metrics |
| **Validation** | Spend ≥ 0; dates contiguous; campaign_id non-empty |

### 2B. Marketing API (Phase B — conditional gates)

| Aspect | Specification |
|--------|----------------|
| **Auth** | System user token in Business Manager; long-lived token rotation SOP |
| **Endpoints** | Insights at campaign level, `date_preset` or `time_range` |
| **Pagination** | Cursor-based; chunk by 7-day windows to fit 6-minute limit |
| **Failure** | Revert to last good CSV snapshot; alert `hub-marketing` |

**Never:** Write Meta conversion counts into `Orders` table.

---

## 3. Google Analytics 4 (GA4)

### Analytics Data API

| Aspect | Specification |
|--------|----------------|
| **Auth** | Google Cloud service account with GA4 property **Viewer**; Script uses advanced service or UrlFetch with JWT |
| **Property** | Client Helix GA4 property id (placeholder in design) |
| **Queries** | `runReport` per integration job |

**Representative reports:**

| Report name | Dimensions | Metrics | Period |
|-------------|------------|---------|--------|
| `sessions_by_channel` | `sessionDefaultChannelGroup`, `date` | `sessions`, `totalUsers` | Rolling 35 days |
| `ecommerce_summary` | `date` | `purchaseRevenue`, `ecommercePurchases`, `transactions` | Rolling 35 days |
| `campaign_attribution` | `sessionCampaignName`, `date` | `sessions`, `conversions`, `totalRevenue` | Rolling 35 days |

**Event taxonomy expectations (site via GTM):**

- `purchase` with `transaction_id` = store order id (string)  
- `add_to_cart`, `begin_checkout` for funnel  
- `generate_lead` for non-commerce forms  

**Validation:**

- Compare weekly sum of GA4 `purchaseRevenue` to hub `net_revenue_cents` — expect **divergence** (refunds timing, ad blockers, consent mode). Log variance > 5% as `Reconciliation exceptions` **informational** severity unless finance policy tightens.  
- GA4 purchase count **≠** unique hub orders if events duplicate-fired.

---

## 4. Google Ads

### Option A — Google Ads Scripts (export to Sheet)

- Scripts run **inside** Google Ads UI; output to linked Sheet or CSV in Drive.  
- Less UrlFetch quota consumption on Apps Script side.  
- Good for `Cost`, `Clicks`, `Conversions`, `Conv. value` by campaign.

### Option B — Google Ads API via Apps Script

| Aspect | Specification |
|--------|----------------|
| **Auth** | OAuth with manager account or service account pattern per Google docs |
| **Query** | GAQL: `SELECT campaign.id, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign WHERE segments.date DURING LAST_7_DAYS` |
| **Mapping** | `cost_micros / 1e6` → `spend_cents` (watch currency) |
| **Attributed value** | `metrics.conversions_value` → `platform_conversion_value_cents` only |

**Campaign cost vs attributed conversion value:**

- **Spend** = billed platform cost (ROAS denominator).  
- **Conversion value** = Google’s attribution model — not bank deposits.  
- ROAS uses **order-based net revenue** in hub numerator for official KPI; platform ROAS shown as diagnostic column.

---

## 5. Google Tag Manager (GTM)

**Role:** Tag and data layer governance — **not** authoritative transactional database.

| Topic | Specification |
|-------|----------------|
| **Container** | Single web container per store |
| **Data layer** | `ecommerce.items`, `transaction_id`, `value`, `currency`, `tax`, `shipping` on purchase |
| **Purchase IDs** | `transaction_id` must match `store_order_id` format agreed with dev |
| **Consent** | Consent Mode v2 signals; blocks ads/storage tags until marketing consent |
| **Duplicate prevention** | One purchase tag per thank-you page load; use `event_id` dedup where Meta CAPI/browser paired |
| **GA4 linkage** | GA4 config tag via GTM; events documented in internal taxonomy sheet |

**Validation:** Periodic Tag Assistant + GA4 DebugView sampling; mismatches logged as tasks, not silent fixes in Sheets order data.

---

## 6. Cross-integration reconciliation matrix

| Comparison | Expected relationship |
|------------|----------------------|
| Sum(`Orders.net_revenue_cents`) vs GA4 purchaseRevenue | Close-ish; time zone alignment |
| Sum(`Advertising spend`) vs platform billing export | Should match within rounding |
| Meta `platform_conversions` + Google `conversions` | **Do not sum** for order count KPI |
| Hub order count vs store admin | Must match after import lag |

---

## Related

- [`data-model.md`](data-model.md)  
- [`workflows.md`](workflows.md)  
- [`kpi-formulas.md`](kpi-formulas.md)  
- [`../adr/ADR-HUB-003-meta-csv-fallback.md`](../adr/ADR-HUB-003-meta-csv-fallback.md)