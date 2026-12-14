# Digital Business Hub — Data Dictionary

Synthetic **Google Sheets** logical tables for Client Helix (MTO e-commerce, EU). Money fields are **integer cents (EUR)** unless noted.

See also [`schemas/sheet-tables.json`](schemas/sheet-tables.json) and [`architecture/data-model.md`](../architecture/data-model.md).

## Contacts

| Column | Type | Description |
|--------|------|-------------|
| `record_id` | TEXT | `HEL-CNT-*` hub primary key |
| `organization_id` | TEXT | FK → Organizations |
| `email` | TEXT | PII — synthetic only |
| `dedup_hash` | TEXT | Normalized email (+ org) hash surrogate in fixtures |
| `is_internal_test` | BOOLEAN | Exclude from revenue KPIs when true |
| `marketing_opt_in` | BOOLEAN | Must align with Consent records |

## Organizations

| Column | Type | Description |
|--------|------|-------------|
| `legal_name` | TEXT | Anonymized trade name |
| `country_code` | ISO-3166-1 alpha-2 | |
| `segment` | ENUM | `retail`, `trade`, `public` |

## Orders

| Column | Type | Description |
|--------|------|-------------|
| `store_order_id` | TEXT | E-commerce SoR key (idempotent import) |
| `net_revenue_cents` | INT | `gross_revenue_cents - discount_cents - refund_cents` |
| `order_status` | ENUM | `pending`, `processing`, `completed`, `cancelled`, `refunded` |

## Campaign performance

| Column | Type | Description |
|--------|------|-------------|
| `platform_conversions` | DECIMAL | **Not unique orders** — diagnostic only |
| `platform_conversion_value_cents` | INT | Attributed value — **not financial SoR** |
| `attribution_transaction_id` | TEXT | Dedupe key across platforms (often equals `store_order_id`) |

## Advertising spend

| Column | Type | Description |
|--------|------|-------------|
| `spend_cents` | INT | Billed spend for ROAS denominator |

## Reconciliation exceptions

| `exception_type` | Meaning |
|------------------|---------|
| `duplicate_order` | Second row with same `store_order_id` in sheet import |
| `amount_mismatch` | Header net differs from authoritative SoR |
| `fulfillment_gap` | Eligible order lacks fulfillment row |
| `refund_mismatch` | Refund cents differ between SoR and sheet |

## KPI definitions

Versioned metric dictionary; formulas in [`architecture/kpi-formulas.md`](../architecture/kpi-formulas.md).