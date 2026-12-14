# KPI Formulas & Eligibility — Client Helix Hub

All monetary KPIs use **integer cents** in storage; display may format as EUR. Official financial KPIs source **`Orders`** (e-commerce SoR), not ad platforms or GA4.

**Versioning:** Each metric exists in `KPI definitions` with `kpi_code`, `version`, `effective_from`. This document is the human-readable spec.

---

## Terminology

| Term | Meaning |
|------|---------|
| **Gross revenue** | Sum of line totals before refunds (may include tax/shipping per policy) |
| **Net revenue (hub)** | Order revenue after discounts and refunds; tax/shipping policy explicit below |
| **Actual order revenue** | `Orders.net_revenue_cents` from store import |
| **Attributed conversion value** | Meta/Google/GA4 modeled revenue — diagnostic only |
| **Platform conversions** | Ad network counted events — overlapping, not unique orders |

---

## Global filters (default eligibility)

Unless noted, period = **inclusive** `[period_start, period_end]` on `Orders.order_placed_at` in **Europe/Berlin** (confirm Client Helix legal timezone).

**Eligible orders:**

- `is_deleted = FALSE`  
- `order_status` ∈ { `processing`, `completed` }  
- Exclude `cancelled` unless partial revenue recognized (finance policy — default **exclude**)  
- `payment_status` ∈ { `paid`, `partially_refunded`, `refunded` } for revenue; refunded still count in refund KPIs  
- Monetary fields must be finite **integer cents**  
- Duplicate `store_order_id` rows are **quarantined** (excluded from NET_REVENUE and ORDER_COUNT until reconciled)  

**Test / staff orders:** Exclude rows where `contact_id` tagged `is_internal_test=TRUE` or email domain `@client-helix-internal.invalid` (synthetic fixture domain).

---

## 1. Net revenue (`NET_REVENUE`)

**Purpose:** Official top-line sales performance.

**Formula (per order, cents):**

```
net_revenue_cents = gross_revenue_cents - discount_cents - refund_cents
```

Where `gross_revenue_cents` = sum of `Order items.line_total_cents` **or** store header subtotal + shipping + tax − discounts — **header must reconcile** to lines in import or raise exception.

**Period KPI:**

```
NET_REVENUE = SUM(net_revenue_cents) for eligible orders in period
```

**Tax/shipping policy (Client Helix default design):** Include tax and shipping in gross; refunds reduce net proportionally per store refund rows.

**Not eligible:** Platform `platform_conversion_value_cents`.

---

## 2. Order count (`ORDER_COUNT`)

```
ORDER_COUNT = COUNT_DISTINCT(store_order_id) for eligible orders in period
```

**Not:** Sum of Meta + Google conversions.

---

## 3. Average order value (`AOV`)

```
AOV_CENTS = NET_REVENUE / ORDER_COUNT   (integer division with banker's rounding at display)
```

Exclude orders with `net_revenue_cents < 0` from AOV numerator/denominator unless finance includes adjustments (default exclude).

---

## 4. Ad spend (`AD_SPEND`)

```
AD_SPEND = SUM(Advertising spend.spend_cents) 
           WHERE period overlaps reporting window
           AND platform IN ('meta','google_ads')
```

Use billed spend, not budget caps.

---

## 5. MER vs attributed ROAS

### 5.1 Blended MER (`MER`) — official efficiency ratio

Uses **SoR net revenue** over **contained** paid-channel spend. This is **not** attributed ROAS.

```
MER = NET_REVENUE / AD_SPEND   (ratio, display 2 decimals)
```

Ad spend periods must be **fully contained** in the reporting window. Overlapping-but-not-contained invoice windows are excluded (`ad_spend_overlap_excluded_cents`).

Legacy fixture label `ROAS` aliases MER — charts must say **“MER (order revenue / paid spend) — not attributed.”**

### 5.2 Diagnostic attributed ROAS (platform)

```
PLATFORM_ROAS_META = SUM(agreed platform_conversion_value_cents WHERE platform='meta') / META_SPEND
```

- Do **not** sum Meta + Google attributed conversions as unique transactions.
- Conflicting values for the same `attribution_transaction_id` are **flagged**, not silently maxed.
- Rows without transaction IDs reduce `attribution_coverage_ratio`.
- Label charts **“Attributed — not financial.”**

---

## 6. CAC (`BLENDED_CAC` vs paid-channel CAC)

**Blended CAC (implemented):**

```
NEW_CUSTOMERS = COUNT_DISTINCT(contact_id) with first_eligible_order_date in period
BLENDED_CAC = AD_SPEND / NEW_CUSTOMERS   (N/A if NEW_CUSTOMERS = 0)
```

This is **not** paid-channel CAC. Paid-channel CAC requires verified acquisition channel / UTM evidence — **Pending** (do not invent attribution).

---

## 7. Gross margin (`GROSS_MARGIN`)

Requires `Product costs` join on SKU and `effective_from`.

**Missing COGS must never be treated as zero.** If any eligible line lacks a cost row, `GROSS_MARGIN` and `GROSS_MARGIN_PCT` are **unavailable** (`null`); report `cost_coverage_ratio` instead.

**Per line (when cost present):**

```
line_cogs_cents = quantity * unit_cogs_cents(SKU, order_placed_at)
line_gross_margin_cents = line_total_cents - line_cogs_cents
```

**Period (only if coverage complete):**

```
GROSS_MARGIN = SUM(line_gross_margin_cents) - order_level_refunds_apportioned
GROSS_MARGIN_PCT = GROSS_MARGIN / NET_REVENUE
```

Refunds follow SoR `net_revenue_cents` / `refund_cents` policy (store net is authoritative).

---

## 8. Contribution margin (`CONTRIBUTION_MARGIN`)

```
CONTRIBUTION_MARGIN = GROSS_MARGIN - SUM(fulfillment_cost_cents for orders in period) - variable_payment_fees_cents
```

`variable_payment_fees_cents`: if not in store export, apply finance table `% + fixed` per payment method (Pending Client Helix fee schedule).

---

## 9. Funnel conversion rates

**Lead → Qualified:**

```
LEAD_QUAL_RATE = COUNT(leads status=qualified) / COUNT(leads created in period)
```

**Qualified → Won opportunity:**

```
OPP_WIN_RATE = COUNT(opportunities stage=won) / COUNT(opportunities opened in period)
```

**Session → Purchase (GA4 diagnostic):**

```
GA4_PURCHASE_RATE = GA4 ecommercePurchases / GA4 sessions
```

**Hub ground truth purchase rate:**

```
HUB_PURCHASE_RATE = ORDER_COUNT / estimated_sessions
```

Prefer GA4 sessions denominator; document mismatch.

---

## 10. Repeat purchase rate (`REPEAT_PURCHASE`)

```
REPEAT_PURCHASE_RATE = COUNT_DISTINCT(contact_id with ≥2 eligible orders lifetime and ≥1 in period) 
                       / COUNT_DISTINCT(contact_id with ≥1 eligible order in period)
```

---

## 11. Lead conversion (`LEAD_CONVERSION`)

```
LEAD_CONVERSION = COUNT(leads status=converted in period) / COUNT(leads created in period)
```

---

## 12. Fulfillment time (`FULFILLMENT_TIME`)

**Eligible:** Orders with `Fulfillment.shipped_at` not null.

```
FULFILLMENT_HOURS = MEDIAN( shipped_at - order_placed_at ) in hours
DELIVERY_HOURS = MEDIAN( delivered_at - order_placed_at ) for delivered
```

Use medians to reduce outlier skew from made-to-order backlog.

---

## 13. Data freshness (`DATA_FRESHNESS`)

Per source:

```
freshness_hours(source) = NOW() - MAX(Import logs.finished_at WHERE job_name=source AND status IN (success, partial))
```

**SLA targets (design):**

| Source | Target |
|--------|--------|
| Orders | ≤ 2h |
| Meta spend | ≤ 36h (CSV weekly) / ≤ 26h (API) |
| GA4 | ≤ 30h |

KPI breaches create `Tasks` for hub-admin.

---

## 14. Reconciliation discrepancies (`RECON_COUNT`)

```
OPEN_RECON = COUNT(Reconciliation exceptions WHERE status IN (open, investigating))
AMOUNT_MISMATCH_SUM = SUM(ABS(parsed expected - actual)) for type=amount_mismatch in period
```

Display on executive dashboard; not a financial adjustment.

---

## Refunds, taxes, discounts — summary

| Component | Treatment |
|-----------|-----------|
| **Discounts** | Reduce net via `discount_cents` at order level |
| **Tax** | Included in gross/net per default policy; refundable tax follows store refund rows |
| **Refunds** | Reduce `net_revenue_cents`; count refund events separately |
| **Fulfillment costs** | Subtract in contribution margin only, not in net revenue |

---

## Attribution limitations (mandatory disclosure)

1. **Do not sum** Meta `platform_conversions` + Google `conversions` as unique orders.  
2. **Do not replace** `NET_REVENUE` with attributed conversion value.  
3. **GA4 purchases** may exceed/fall below hub orders due to consent, ad blockers, client-side failures.  
4. **Multi-touch:** Each platform claims partial credit; hub ROAS uses **order-timestamp revenue** / **spend**.

Weekly report footer text (template):

> Platform conversion metrics are modeled attributions. Financial revenue is sourced from the e-commerce order system. Metrics are not directly additive across ad platforms.

---

## Sheets implementation notes

- Store calc columns on `Orders` tab; avoid circular refs.  
- Summary tab uses `QUERY` or pre-aggregated Script snapshots for Sunday PDF job (performance).  
- Protect formula rows on KPI summary.

---

## Related

- [`data-model.md`](data-model.md) — `KPI definitions` table  
- [`integrations.md`](integrations.md) — import sources  
- [`../adr/ADR-HUB-002-systems-of-record.md`](../adr/ADR-HUB-002-systems-of-record.md)