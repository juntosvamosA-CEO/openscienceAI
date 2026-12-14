# Logical Data Model — Hub Google Sheets Tables

**Client Helix** master workbook design. Each tab is one **logical table** with a header row frozen, `table_id` named range for AppSheet, and `record_version` column for optimistic concurrency where edits are allowed.

**Identifier policy:** All hub-native entities use `HUB-{PREFIX}-{ULID}` (or UUID v4 if ULID library unavailable in Script). External keys stored in dedicated columns; never use email alone as primary key.

**Spreadsheet vs transactional DB:** Sheets provides collaborative grid storage, not ACID transactions, row locks, or foreign-key enforcement. Relationships are **logical** — enforced by Apps Script validators, import idempotency, and reconciliation workflows. Expect **eventual consistency** between tabs.

---

## Cross-cutting columns (where applicable)

| Column | Type | Purpose |
|--------|------|---------|
| `record_id` | TEXT | Stable hub primary ID |
| `created_at` | DATETIME (ISO 8601 UTC) | First insert |
| `updated_at` | DATETIME | Last successful write |
| `created_by` | EMAIL / TEXT | Workspace user or `system:script` |
| `source_system` | ENUM | Origin (see per-table) |
| `source_record_key` | TEXT | External id for idempotent upsert |
| `is_deleted` | BOOLEAN | Soft delete; default FALSE |
| `dedup_hash` | TEXT | Normalized hash for matching (see dedup rules) |

---

## Dedup rules (global)

| Entity | Dedup key (priority order) | Merge behavior |
|--------|---------------------------|----------------|
| Contact | `source_record_key` (store customer id) → `dedup_hash(email_normalized + org_id)` → manual pair in exception queue | Merge updates into **survivor** `record_id`; loser `is_deleted=TRUE`, `merged_into` set |
| Organization | Normalized legal name + country + VAT optional | Manual review if fuzzy match > 0.85 |
| Lead | `source_record_key` (form response id) OR email + created_date within 24h | Second insert flags `duplicate_of` |
| Order | `source_record_key` = store order id | Strict — never merge two orders |
| Opportunity | `contact_id` + `stage` + opened_week | Warn on duplicate open opps |

`email_normalized` = lowercase trim; plus-address stripping **disabled** unless Client Helix policy approves.

---

## Table: Contacts

| Attribute | Value |
|-----------|--------|
| **Purpose** | Person-level CRM record; communication endpoints; link to organization |
| **Primary ID** | `record_id` (`HUB-CNT-*`) |
| **Source system** | Hub (manual), Form intake, e-commerce customer export |
| **Ownership** | Sales lead (data steward); Workspace group `hub-sales` edit |
| **Access** | **Confidential PII** — AppSheet slice; no public Sites embed |
| **Update frequency** | Real-time on form submit; nightly customer sync |
| **Retention** | Life of customer + 3 years after last order unless erasure request |
| **Spreadsheet note** | High row count; avoid volatile ARRAYFORMULA over full column |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `record_id` | TEXT | Y | UUID/ULID |
| `organization_id` | TEXT | N | FK → Organizations |
| `first_name`, `last_name` | TEXT | Y (one of) | Non-empty or `unknown` |
| `email` | TEXT | N | RFC5322 loose regex |
| `phone_e164` | TEXT | N | E.164 if present |
| `locale` | TEXT | N | ISO 639-1 |
| `lifecycle_stage` | ENUM | Y | `subscriber`, `lead`, `customer`, `churned` |
| `store_customer_id` | TEXT | N | External SoR key |
| `marketing_opt_in` | BOOLEAN | N | Must align with Consent records |
| `dedup_hash` | TEXT | Y | Script-computed |

### Relationships

- N:1 → `Organizations`  
- 1:N → `Leads`, `Opportunities`, `Orders` (via `contact_id`)  
- 1:N → `Consent records`

---

## Table: Organizations

| Purpose | B2B accounts, trade partners, institutional buyers |
| **Primary ID** | `HUB-ORG-*` |
| **Source** | Manual, invoice metadata import |
| **Ownership** | Sales |
| **Access** | Internal confidential |
| **Update frequency** | Weekly or on deal creation |
| **Retention** | Same as Contacts |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `legal_name` | TEXT | Y | Unique per country optional |
| `country_code` | TEXT | Y | ISO 3166-1 alpha-2 |
| `vat_id` | TEXT | N | Format check per country |
| `segment` | ENUM | N | `retail`, `trade`, `public` |
| `default_payment_terms` | TEXT | N | |

### Relationships

- 1:N → `Contacts`, `Opportunities`, `Orders`

---

## Table: Leads

| Purpose | Pre-qualified inbound interest before opportunity |
| **Primary ID** | `HUB-LED-*` |
| **Source** | Google Forms, webhooks (future), manual |
| **Ownership** | Sales coordinator |
| **Access** | Internal |
| **Update frequency** | Event-driven |
| **Retention** | 24 months if not converted; then archive sheet |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `contact_id` | TEXT | N | Set after dedup |
| `channel` | ENUM | Y | `web_form`, `phone`, `trade_show`, `referral` |
| `status` | ENUM | Y | `new`, `working`, `qualified`, `disqualified`, `converted` |
| `qualification_score` | INT | N | 0–100 rubric |
| `assigned_to` | EMAIL | N | Must be `hub-sales` member |
| `form_response_id` | TEXT | N | Idempotency |
| `duplicate_of` | TEXT | N | FK → Leads |

### Relationships

- N:1 → `Contacts`  
- 0:1 → `Opportunities` on conversion

---

## Table: Opportunities

| Purpose | Pipeline tracking for made-to-order quotes and high-AOV carts |
| **Primary ID** | `HUB-OPP-*` |
| **Source** | Hub manual / converted lead |
| **Ownership** | Account owner (`owner_email`) |
| **Access** | Internal; hide margin fields from sales via protected columns |
| **Update frequency** | Daily team hygiene |
| **Retention** | 5 years for won/lost audit |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `contact_id` | TEXT | Y | |
| `organization_id` | TEXT | N | |
| `stage` | ENUM | Y | `discovery`, `quote`, `negotiation`, `won`, `lost` |
| `expected_value_cents` | INT | N | ≥ 0 |
| `currency` | TEXT | Y | ISO 4217 |
| `close_date` | DATE | N | |
| `lost_reason` | TEXT | N | Required if `lost` |
| `linked_order_id` | TEXT | N | FK → Orders when won |

---

## Table: Orders

| Purpose | Financial and fulfillment header; mirror of e-commerce SoR |
| **Primary ID** | `HUB-ORD-*` |
| **Source** | E-commerce export/API (**authoritative**) |
| **Ownership** | Operations + Finance |
| **Access** | **Restricted** — finance columns protected |
| **Update frequency** | Hourly incremental import (design target) |
| **Retention** | 7 years tax archive (export to cold Drive yearly) |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `store_order_id` | TEXT | Y | Unique |
| `contact_id` | TEXT | N | Match via `store_customer_id` |
| `order_placed_at` | DATETIME | Y | |
| `order_status` | ENUM | Y | `pending`, `processing`, `completed`, `cancelled`, `refunded` |
| `gross_revenue_cents` | INT | Y | Sum lines pre-refund |
| `discount_cents` | INT | Y | ≥ 0 |
| `tax_cents` | INT | Y | ≥ 0 |
| `shipping_cents` | INT | Y | ≥ 0 |
| `refund_cents` | INT | Y | ≥ 0, ≤ gross |
| `net_revenue_cents` | INT | Y | Formula per `kpi-formulas.md` |
| `currency` | TEXT | Y | |
| `payment_status` | ENUM | Y | |

**Rule:** `net_revenue_cents` is **never** manually edited post-import; adjustments flow from refund import.

### Relationships

- 1:N → `Order items`  
- 1:1/1:N → `Production status`, `Fulfillment`  
- N:1 → `Contacts`

---

## Table: Order items

| Purpose | Line-level SKU/config for production |
| **Primary ID** | `HUB-OLI-*` |
| **Source** | E-commerce |
| **Ownership** | Operations |
| **Access** | Internal |
| **Update frequency** | With order import |
| **Retention** | With Orders |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `order_id` | TEXT | Y | FK |
| `store_line_id` | TEXT | Y | Unique per order |
| `sku` | TEXT | Y | |
| `product_name` | TEXT | Y | |
| `quantity` | INT | Y | > 0 |
| `unit_price_cents` | INT | Y | |
| `line_total_cents` | INT | Y | = qty × unit − line discount |
| `configuration_json` | TEXT | N | Made-to-order options |

---

## Table: Production status

| Purpose | Make-to-order shop floor status (hub overlay) |
| **Primary ID** | `HUB-PRD-*` |
| **Source** | AppSheet updates by ops |
| **Ownership** | Production lead |
| **Access** | Internal |
| **Update frequency** | Continuous during business hours |
| **Retention** | 2 years |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `order_id` | TEXT | Y | Must exist |
| `order_item_id` | TEXT | N | |
| `status` | ENUM | Y | `queued`, `cutting`, `assembly`, `qa`, `ready`, `on_hold` |
| `promised_ship_date` | DATE | N | |
| `blocker_code` | TEXT | N | |
| `updated_by` | EMAIL | Y | |

**Rule:** Cannot set `ready` unless all lines for order ≥ `qa` unless override role.

---

## Table: Fulfillment

| Purpose | Shipment tracking and delivery proof |
| **Primary ID** | `HUB-FUL-*` |
| **Source** | Carrier CSV, store shipment API, manual |
| **Ownership** | Fulfillment coordinator |
| **Access** | Internal |
| **Update frequency** | Batch 4× daily |
| **Retention** | 3 years |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `order_id` | TEXT | Y | |
| `carrier` | TEXT | N | |
| `tracking_number` | TEXT | N | Unique per carrier |
| `shipped_at` | DATETIME | N | |
| `delivered_at` | DATETIME | N | ≥ shipped |
| `fulfillment_status` | ENUM | Y | `unfulfilled`, `partial`, `shipped`, `delivered`, `returned` |
| `fulfillment_cost_cents` | INT | N | For margin KPI |

---

## Table: Campaign performance

| Purpose | Normalized marketing metrics by period and campaign |
| **Primary ID** | `HUB-CMP-*` |
| **Source** | Meta CSV/API, Google Ads, GA4 supplements |
| **Ownership** | Marketing |
| **Access** | Internal; attributable revenue columns labeled non-financial |
| **Update frequency** | Daily |
| **Retention** | 3 years |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `platform` | ENUM | Y | `meta`, `google_ads`, `ga4` |
| `campaign_id` | TEXT | Y | Platform id |
| `campaign_name` | TEXT | Y | |
| `period_start`, `period_end` | DATE | Y | |
| `impressions`, `clicks` | INT | N | ≥ 0 |
| `platform_conversions` | DECIMAL | N | **Not unique orders** |
| `platform_conversion_value_cents` | INT | N | **Attributed**, not order SoR |
| `sessions` | INT | N | GA4 |
| `ecommerce_purchases_ga4` | INT | N | May duplicate store |

---

## Table: Advertising spend

| Purpose | Cash spend by platform/campaign/period for ROAS denominator |
| **Primary ID** | `HUB-ADV-*` |
| **Source** | Meta/Google billing exports |
| **Ownership** | Marketing + Finance |
| **Access** | Finance margin views restricted |
| **Update frequency** | Daily |
| **Retention** | 7 years |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `platform` | ENUM | Y | |
| `campaign_id` | TEXT | Y | |
| `spend_cents` | INT | Y | ≥ 0 |
| `currency` | TEXT | Y | |
| `invoice_period` | TEXT | N | |

---

## Table: Product costs

| Purpose | Unit COGS for margin calculations |
| **Primary ID** | `HUB-CST-*` |
| **Source** | Finance manual + ERP export (if any) |
| **Ownership** | Finance |
| **Access** | **Highly restricted** protected range |
| **Update frequency** | Monthly |
| **Retention** | Indefinite while SKU active |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `sku` | TEXT | Y | |
| `effective_from` | DATE | Y | |
| `unit_cogs_cents` | INT | Y | ≥ 0 |
| `material_notes` | TEXT | N | |

---

## Table: Consent records

| Purpose | GDPR lawful basis and channel-specific opt-in/out |
| **Primary ID** | `HUB-CNS-*` |
| **Source** | Form checkboxes, store checkout, manual preference center |
| **Ownership** | DPO delegate / marketing lead |
| **Access** | Restricted; no AppSheet wide exposure |
| **Update frequency** | Event-driven |
| **Retention** | Legal hold + 5 years evidence |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `contact_id` | TEXT | Y | |
| `purpose` | ENUM | Y | `transactional`, `marketing_email`, `marketing_sms`, `analytics` |
| `lawful_basis` | ENUM | Y | `contract`, `consent`, `legitimate_interest` |
| `status` | ENUM | Y | `granted`, `withdrawn`, `expired` |
| `captured_at` | DATETIME | Y | |
| `source_proof` | TEXT | N | URL/form version |
| `withdrawn_at` | DATETIME | N | |

**Rule:** `transactional` ≠ `marketing_email`; suppression checks marketing purposes only.

---

## Table: Tasks

| Purpose | Human follow-ups (calls, samples, exception resolution) |
| **Primary ID** | `HUB-TSK-*` |
| **Source** | Manual, workflow-generated |
| **Ownership** | Assignee |
| **Access** | Internal |
| **Update frequency** | Continuous |
| **Retention** | 1 year completed |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `title` | TEXT | Y | |
| `assignee_email` | EMAIL | Y | |
| `due_at` | DATETIME | N | |
| `status` | ENUM | Y | `open`, `done`, `cancelled` |
| `related_entity` | TEXT | N | `lead:{id}` pattern |
| `priority` | ENUM | N | `low`, `normal`, `high` |

---

## Table: Import logs

| Purpose | Auditable ETL runs (success, partial, failed) |
| **Primary ID** | `HUB-IMP-*` |
| **Source** | Apps Script |
| **Ownership** | Hub admin |
| **Access** | Admin read |
| **Update frequency** | Per job |
| **Retention** | 1 year |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `job_name` | TEXT | Y | |
| `started_at`, `finished_at` | DATETIME | Y | |
| `status` | ENUM | Y | `success`, `partial`, `failed` |
| `rows_read`, `rows_upserted`, `rows_rejected` | INT | Y | |
| `error_summary` | TEXT | N | |
| `checkpoint` | TEXT | N | Resume token |

---

## Table: Reconciliation exceptions

| Purpose | Open issues between SoR and hub |
| **Primary ID** | `HUB-REC-*` |
| **Source** | Reconciliation jobs |
| **Ownership** | Finance / ops triage |
| **Access** | Internal |
| **Update frequency** | Daily |
| **Retention** | Until resolved + 1 year |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `exception_type` | ENUM | Y | `missing_order`, `amount_mismatch`, `duplicate_contact`, `fulfillment_gap` |
| `severity` | ENUM | Y | `low`, `medium`, `high` |
| `store_order_id` | TEXT | N | |
| `expected_value` | TEXT | N | |
| `actual_value` | TEXT | N | |
| `status` | ENUM | Y | `open`, `investigating`, `resolved`, `waived` |
| `assigned_to` | EMAIL | N | |

---

## Table: KPI definitions

| Purpose | Versioned metric dictionary driving Sheets formulas |
| **Primary ID** | `HUB-KPI-*` |
| **Source** | Finance + marketing stewards |
| **Ownership** | Executive sponsor |
| **Access** | Read all; edit finance only |
| **Update frequency** | On change control |
| **Retention** | Permanent versions |

### Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `kpi_code` | TEXT | Y | e.g. `NET_REVENUE` |
| `version` | INT | Y | Monotonic |
| `effective_from` | DATE | Y | |
| `formula_doc` | TEXT | Y | Link to `kpi-formulas.md` section |
| `eligible_filters` | TEXT | Y | JSON text |
| `owner` | EMAIL | Y | |

---

## Spreadsheet limitations summary

| Capability | OLTP DB | Client Helix Sheets |
|------------|---------|---------------------|
| Row-level FK enforcement | Native | Script + process |
| Concurrent write safety | Locks | Last-write-wins risk — use `updated_at` checks |
| 10M cell cap | N/A | Archive old years to `Hub_Archive_YYYY` workbooks |
| Query performance | Indexes | FILTER/QUERY; pre-aggregate in Script for dashboards |
| PII encryption at column | Native | Workspace encryption at rest; column protection only |

---

## Related

- [`integrations.md`](integrations.md) — field mappings from external systems  
- [`workflows.md`](workflows.md) — validation execution points  
- [`kpi-formulas.md`](kpi-formulas.md)