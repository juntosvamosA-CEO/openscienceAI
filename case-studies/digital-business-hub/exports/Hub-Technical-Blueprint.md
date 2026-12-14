# Digital Business Operations Hub — Technical Blueprint



---

# Architecture Overview — Client Helix Digital Business Operations Hub

**Engagement:** Anonymized European made-to-order e-commerce (“Client Helix”).  
**Maturity:** Solution design and consulting architecture (Phase 10). No production deployment is claimed in this repository.  
**Principle:** **Workspace-first** — maximize governed Google Workspace primitives before any dedicated cloud infrastructure.

---

## Problem framing

Client Helix sells configurable physical products online. Operations span lead capture, bespoke quoting, production scheduling, fulfillment, and performance marketing across Meta and Google. Discovery found:

- Multiple Google Sheets with conflicting SKU and customer keys.
- Marketing metrics living only inside ad platforms.
- Order truth in WordPress-backed e-commerce, manually reconciled weekly.
- No durable consent ledger tied to outbound communication.

The target architecture centralizes **reporting and workflow coordination** in Workspace while preserving **authoritative transactional systems** where they already exist.

---

## Layered Workspace-first model

| Layer | Component | Role |
|-------|-----------|------|
| **A — Experience** | Google Sites, AppSheet apps, Google Forms | Intake, limited CRUD, role-scoped operational UI |
| **B — Orchestration** | Apps Script (triggers, libraries, time-driven jobs) | Validation, deduplication, imports, alerts, reconciliation |
| **C — Consolidation** | Governed Google Sheets workbooks | Logical tables, named ranges, protected ranges, change logs |
| **D — Collaboration** | Google Drive folders, Docs templates | Artifacts, SOPs, weekly narrative, audit exports |
| **E — Identity & audit** | Google Workspace Admin, 2SV, Drive audit logs | Account lifecycle, sharing policy, export for exceptions |

```mermaid
flowchart TB
  subgraph external [External systems of record]
    EC[E-commerce / WordPress store]
    META[Meta Ads]
    GADS[Google Ads]
    GA4[GA4]
  end
  subgraph workspace [Google Workspace - Client Helix hub]
    FORMS[Forms - lead intake]
    SCRIPT[Apps Script orchestration]
    SHEETS[Sheets - master tables]
    APPSHEET[AppSheet - field CRUD]
    SITES[Sites - executive portal]
    DRIVE[Drive - governance docs]
  end
  EC -->|CSV or REST sync| SCRIPT
  META -->|CSV fallback / API conditional| SCRIPT
  GADS -->|Scripts or API| SCRIPT
  GA4 -->|Analytics Data API| SCRIPT
  FORMS --> SCRIPT
  SCRIPT --> SHEETS
  SHEETS --> APPSHEET
  SHEETS --> SITES
  SHEETS --> DRIVE
```

---

## Explicit architectural exclusions (baseline)

The following are **out of scope for the baseline** engagement unless Client Helix later funds a separate infrastructure phase:

| Excluded | Rationale |
|----------|-----------|
| **Looker Studio** | Executive dashboards are delivered via Sheets charts, Sites embeds, and controlled exports — not a parallel BI stack (see ADR-HUB-004). |
| **BigQuery** | No warehouse-first design; row volumes fit Sheets constraints with archival policy. |
| **Cloud Run / GCE / dedicated GCP compute** | No custom always-on services for core workflows. |
| **Dedicated GCP data infrastructure** | No Cloud SQL, Pub/Sub, or Dataflow in baseline. *Enabling Google Cloud APIs for Analytics or Ads is configuration, not dedicated infra.* |
| **Standalone CRM (Salesforce, HubSpot, etc.)** | Relationship hub is Sheets + AppSheet + process; e-commerce remains order SoR. |
| **Paid iPaaS / middleware** (Zapier, Make, etc.) | Orchestration stays in Apps Script to preserve auditability and quota transparency. |
| **E-commerce platform replacement** | WordPress/WooCommerce (or equivalent) remains transactional order system. |

**Clarification — API enablement vs cloud infra:** Connecting GA4 Analytics Data API, Google Ads API, or store REST endpoints requires Google Cloud **project + OAuth/service accounts** and API quotas. That is **integration configuration** on top of Workspace — not the same as operating BigQuery, Looker, or Cloud Run workloads.

---

## Systems of record (summary)

| Domain | System of record | Hub role |
|--------|------------------|----------|
| Orders, payments, refunds | E-commerce platform | Import + reconcile; never overwrite paid totals from marketing imports |
| Customer relationships & pipeline | Governed Sheets (`Contacts`, `Leads`, `Opportunities`) | CRM-lite with dedup rules |
| Production & fulfillment status | Sheets + AppSheet updates | Operational status; validated against order lines |
| Marketing spend & platform metrics | Ad platforms + `Advertising spend`, `Campaign performance` | Periodic import; attribution is indicative |
| Consent & suppression | `Consent records` | Legal/marketing purpose separation |
| KPI definitions | `KPI definitions` | Versioned formulas (see `kpi-formulas.md`) |

Detail: ADR-HUB-002, `data-model.md`, `integrations.md`.

---

## Non-functional constraints

### Apps Script quotas (verified reference)

Per [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) (accessed **2026-12-14**):

- **Trigger total runtime:** 90 minutes / day (consumer accounts) vs **6 hours / day** (Google Workspace accounts); Client Helix design assumes Workspace. Quotas change without notice — re-check before go-live ([quotas docs](https://developers.google.com/apps-script/guides/services/quotas), accessed 2026-12-14).
- **Maximum execution time:** 6 minutes / execution.
- **UrlFetch calls:** 100,000 / day.

Design implication: batch imports, paginated REST pulls, and weekly reconciliation must be **chunked**, idempotent, and resumable via `Import logs`.

### Google Sheets limits

- ~10 million cells per spreadsheet (Google documented limit).
- Concurrent editors and formula recalc latency — not a transactional OLTP database.
- Row-level security is **not** a native Sheets feature; AppSheet security filters supplement but do not replace governance (see `sites-and-appsheet.md`).

### Licensing caution

Workspace Business/Enterprise includes Sheets, Sites, Forms, and Apps Script within documented quotas. **AppSheet may require additional licensing** depending on edition, user count, and connectors — do not assume zero incremental cost without Client Helix subscription verification.

---

## Security posture (design target)

- Least-privilege Workspace groups: `hub-admin`, `hub-ops`, `hub-sales`, `hub-marketing`, `hub-exec-readonly`.
- Sensitive columns (margin, unit cost) in protected ranges; editors restricted to finance role.
- No service account keys in shared Drive; use Script Properties + restricted Cloud project IAM where APIs are enabled.
- Separate **transactional** email (order confirmations from store) from **marketing** journeys; consent purposes enforced in `Consent records`.

---

## Related artifacts

| Document | Content |
|----------|---------|
| [`c4-context.md`](c4-context.md) | C4 context and container diagrams |
| [`data-model.md`](data-model.md) | Sheet table dictionary |
| [`integrations.md`](integrations.md) | E-commerce, Meta, GA4, Google Ads, GTM |
| [`workflows.md`](workflows.md) | Operational and reconciliation flows |
| [`sites-and-appsheet.md`](sites-and-appsheet.md) | Portal and mobile access model |
| [`kpi-formulas.md`](kpi-formulas.md) | Metric definitions |
| [`../adr/`](../adr/) | Architecture decision records |


---

# C4 Model — Client Helix Digital Business Operations Hub

**Scope:** Solution design for a Workspace-first operations hub. Diagrams describe the **target** architecture advised to Client Helix, not a deployed instance in this portfolio repository.

---

## Level 1 — System context

Client Helix staff, partners, and automated jobs interact with the **Digital Business Operations Hub** to unify leads, orders, production, fulfillment, marketing performance, and weekly reporting — without replacing the existing e-commerce store.

```mermaid
C4Context
  title System Context - Client Helix Hub

  Person(sales, "Sales & CS", "Qualifies leads, manages opportunities")
  Person(ops, "Production & Fulfillment", "Updates make-to-order status")
  Person(mkt, "Marketing", "Runs campaigns, reviews ROAS")
  Person(exec, "Leadership", "Reviews weekly KPI pack")
  Person(customer, "Customer", "Places orders via public store")

  System(hub, "Digital Business Operations Hub", "Workspace Sheets + Apps Script + AppSheet + Sites")
  System(store, "E-commerce Store", "WordPress / WooCommerce-class platform - order SoR")
  System(meta, "Meta Ads", "Paid social campaigns")
  System(gads, "Google Ads", "Paid search / shopping")
  System(ga4, "Google Analytics 4", "Web analytics")
  System(gtm, "Google Tag Manager", "Tag and data layer - not transactional SoR")

  Rel(customer, store, "Browses, purchases")
  Rel(sales, hub, "CRM-lite workflows")
  Rel(ops, hub, "Production / fulfillment updates")
  Rel(mkt, hub, "Imports spend, reviews funnel")
  Rel(exec, hub, "Reads dashboards")

  Rel(hub, store, "Order & catalog sync", "CSV / REST")
  Rel(hub, meta, "Campaign insights", "CSV / API conditional")
  Rel(hub, gads, "Cost & conversions", "Scripts / API")
  Rel(hub, ga4, "Sessions & ecommerce events", "Analytics Data API")
  Rel(store, gtm, "Fires tags")
  Rel(gtm, ga4, "Events")
  Rel(gtm, meta, "Pixel events")
```

---

## Level 2 — Containers

The hub is implemented entirely within **Google Workspace** containers plus **read/write integrations** to external marketing and commerce APIs. No Looker Studio, BigQuery, or Cloud Run container appears in the baseline.

```mermaid
C4Container
  title Containers - Workspace Hub

  Person(user, "Hub User", "Internal role-based user")

  System_Boundary(workspace, "Google Workspace") {
    Container(sites, "Google Sites", "Web", "Executive portal, links, embedded charts")
    Container(appsheet, "AppSheet", "Mobile/Web app", "Scoped CRUD on hub tables")
    Container(forms, "Google Forms", "Web", "Lead and task intake")
    Container(script, "Apps Script", "Orchestration", "Triggers, imports, validation, email alerts")
    Container(sheets, "Google Sheets", "Data store", "Master logical tables, KPI views")
    Container(drive, "Google Drive", "Files", "SOPs, export archives, import CSV landing zone")
  }

  System_Ext(store, "E-commerce API / exports")
  System_Ext(meta, "Meta Marketing API / exports")
  System_Ext(gads, "Google Ads")
  System_Ext(ga4, "GA4 Data API")

  Rel(user, sites, "HTTPS")
  Rel(user, appsheet, "HTTPS")
  Rel(user, forms, "Submits")
  Rel(user, sheets, "Direct edit - admin only")

  Rel(forms, script, "onFormSubmit trigger")
  Rel(script, sheets, "Read/write ranges")
  Rel(appsheet, sheets, "Connector")
  Rel(sites, sheets, "Embed charts / tables")
  Rel(script, drive, "Read CSV / write logs")

  Rel(script, store, "UrlFetch / file import")
  Rel(script, meta, "UrlFetch / file import")
  Rel(script, gads, "UrlFetch / Ads Scripts output")
  Rel(script, ga4, "Analytics Data API")
```

---

## Trust boundaries

| Boundary | Inside | Outside | Rule |
|----------|--------|---------|------|
| **Transactional** | E-commerce order IDs, payment status, refunds | Marketing attributed conversion counts | Marketing metrics never mutate order financials |
| **PII** | `Contacts`, `Consent records` | Ad platform custom audiences (until explicit sync policy) | Consent purpose must match channel |
| **Financial truth** | `Orders`, `Order items`, `Product costs` | `Campaign performance` attribution columns | Revenue KPIs sourced from orders, not ads UI |

---

## Deployment view (logical)

- **Single primary workbook** (or paired workbooks: `Hub_Operational`, `Hub_Finance`) with tab-per-entity tables defined in `data-model.md`.
- **One Apps Script project** bound to the operational workbook; shared library for import modules.
- **Optional** standalone Cloud Project for OAuth to GA4 / Google Ads — IAM limited to service accounts used by Script; no compute services deployed.

---

## Related

- [`overview.md`](overview.md) — layer model and exclusions  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)


---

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


---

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


---

# Operational Workflows — Client Helix Hub

Each workflow lists **triggers**, **conditions**, **responsibilities (RACI)**, **outputs**, **retries**, **failure handling**, and **manual fallback**. Transactional customer communication is separated from marketing outreach; consent purposes are enforced via `Consent records`.

**Orchestration:** Apps Script (primary), AppSheet actions (field triggers), Forms (intake).

---

## 1. Lead capture and qualification

| Step | Detail |
|------|--------|
| **Trigger** | Google Form submit (`onFormSubmit`) or webhook to Script (future) |
| **Conditions** | Valid email OR phone; honeypot field empty |
| **Process** | Normalize → create/update `Contacts` → insert `Leads` (`status=new`) → compute `qualification_score` from rubric (budget, timeline, product interest) |
| **Responsible** | **R:** Script automation · **A:** Sales coordinator · **C:** Marketing (form copy) · **I:** Leadership |
| **Outputs** | `Leads` row, optional `Tasks` (“First touch in 4h”), email alert to on-duty sales |
| **Retries** | 3× on transient MailApp/Drive errors; backoff 30s |
| **Failure** | Log `Import logs` failed; append row to `Leads_Staging` for manual copy |
| **Manual fallback** | Coordinator enters lead directly in AppSheet Lead app |

**Design target:** Alert within 2 minutes of submit (Pending pilot measurement — EVID-HUB-002).

---

## 2. Duplicate contact resolution

| Step | Detail |
|------|--------|
| **Trigger** | Nightly job + post-import from store customers |
| **Conditions** | Matching `dedup_hash` or fuzzy name+email |
| **Process** | Auto-merge only if `store_customer_id` exact match; else create `Reconciliation exceptions` (`duplicate_contact`) |
| **Responsible** | **R:** Script auto-merge rules · **A:** Sales lead · resolves exceptions |
| **Outputs** | Survivor `Contacts.record_id`, merged audit in exception notes |
| **Retries** | Single pass; large batches chunked by 500 rows |
| **Failure** | Skip batch with checkpoint; alert admin |
| **Manual fallback** | AppSheet “Merge contacts” SOP (admin-only) |

---

## 3. Opportunity assignment and follow-up

| Step | Detail |
|------|--------|
| **Trigger** | Lead `status=qualified` OR manual create |
| **Conditions** | Open lead without `duplicate_of`; consent allows sales outreach |
| **Process** | Create `Opportunities` (`stage=discovery`), assign `owner_email` via round-robin table, create `Tasks` with due dates per stage SLA |
| **Responsible** | **R:** Account owner · **A:** Sales lead |
| **Outputs** | Pipeline row; weekly pipeline view tab |
| **Retries** | N/A (user-driven updates) |
| **Failure** | If assignee invalid email, route to coordinator queue |
| **Manual fallback** | Direct Sheet edit (admin) |

**Marketing vs transactional:** Assignment emails are **transactional/service** (`legitimate_interest` / pre-contract) — not promotional newsletters.

---

## 4. Order ingestion

| Step | Detail |
|------|--------|
| **Trigger** | Hourly time-driven + Drive file detector for CSV |
| **Conditions** | New/changed `store_order_id` since checkpoint |
| **Process** | Parse → upsert `Orders` + `Order items` → link `contact_id` via `store_customer_id` → initialize `Production status=queued` |
| **Responsible** | **R:** Script · **A:** Ops manager · **C:** Finance |
| **Outputs** | Updated orders; `Import logs` success/partial |
| **Retries** | Per-page 3× for REST; resume checkpoint |
| **Failure** | `partial` import; never delete orders on failed run |
| **Manual fallback** | Finance drops CSV; ops verifies counts in store admin |

---

## 5. Production and delivery updates

| Step | Detail |
|------|--------|
| **Trigger** | AppSheet edit on `Production status` / `Fulfillment` |
| **Conditions** | User in `hub-ops`; order not `cancelled` |
| **Process** | Validate state machine → stamp `updated_at` → optional Slack/email stub (if Client Helix enables Chat webhook — Pending) |
| **Responsible** | **R:** Shop floor via AppSheet · **A:** Production lead |
| **Outputs** | Status timeline (optional history tab append-only) |
| **Retries** | AppSheet sync retry (platform) |
| **Failure** | User sees conflict message if `updated_at` stale |
| **Manual fallback** | Whiteboard + end-of-day batch Sheet update (discouraged) |

---

## 6. Post-purchase communication

| Step | Detail |
|------|--------|
| **Trigger** | Order import detects `payment_status=paid` OR production `ready` |
| **Conditions** | **Transactional:** always allowed for order/f shipment notices. **Marketing:** requires `Consent records` purpose `marketing_email` = granted |
| **Process** | Store sends order confirmation (SoR). Hub may trigger **ops** emails (production delay) via Script only if template classified transactional |
| **Responsible** | **R:** Store plugin · **A:** CS lead · Hub only for ops templates |
| **Outputs** | Email log tab (message type, order id, timestamp) |
| **Retries** | MailApp quotas — batch |
| **Failure** | Task for CS to call customer |
| **Manual fallback** | Phone outreach |

**Separation:** Promotional campaigns stay in ESP/Meta — not bulk MailApp from Script.

---

## 7. Weekly reporting pack

| Step | Detail |
|------|--------|
| **Trigger** | Sunday 23:59 Europe/Berlin (configurable) time-driven |
| **Conditions** | Prior week imports `success` or `partial` with documented gaps |
| **Process** | Refresh pivot ranges → snapshot values to `Management_Summary_Weekly` (paste values) → generate PDF to Drive → email link to `hub-exec-readonly` |
| **Responsible** | **R:** Script · **A:** Finance reviewer · **C:** Marketing |
| **Outputs** | PDF + email; Sites page unchanged (embeds live charts) |
| **Retries** | 1 retry on timeout; split heavy aggregates to preceding Saturday job |
| **Failure** | Email “degraded report” with exception counts |
| **Manual fallback** | Finance exports CSV tabs |

**BI note:** Sheets-native dashboards per ADR-HUB-004 (no Looker).

---

## 8. Marketing data reconciliation

| Step | Detail |
|------|--------|
| **Trigger** | Daily 06:00 after ad imports |
| **Conditions** | Spend rows present for prior day |
| **Process** | Compare platform spend sums · compare GA4 revenue to orders (informational) · compute hub ROAS · flag if Meta+Google conversion **counts** were accidentally summed in dashboard (formula guard) |
| **Responsible** | **R:** Script · **A:** Marketing lead |
| **Outputs** | `Reconciliation exceptions` + comment on `Marketing_Weekly` |
| **Retries** | Standard |
| **Failure** | Skip GA4 API slice; continue with CSV-only |
| **Manual fallback** | Marketing pastes exports; stewards update `Campaign performance` |

---

## 9. Exception management

| Step | Detail |
|------|--------|
| **Trigger** | Any workflow creates `Reconciliation exceptions` |
| **Conditions** | `status=open` |
| **Process** | Daily digest email grouped by `severity` · auto-create `Tasks` for `high` |
| **Responsible** | **R:** Assignee · **A:** Hub admin |
| **Outputs** | Resolved/waived with reason code |
| **Retries** | N/A |
| **Failure** | Escalate to executive if >5 high open >48h |
| **Manual fallback** | Weekly standup triage |

---

## 10. Consent withdrawal and suppression

| Step | Detail |
|------|--------|
| **Trigger** | Form preference center, manual AppSheet entry, or store webhook (if enabled) |
| **Conditions** | `purpose` in marketing set |
| **Process** | Insert `Consent records` (`status=withdrawn`) → set `Contacts.marketing_opt_in=FALSE` → append email to `Suppression_List` named range → export for ESP audience exclusion (manual file until API) |
| **Responsible** | **R:** Marketing ops · **A:** DPO delegate |
| **Outputs** | Audit row; suppression export |
| **Retries** | 3× on Drive write |
| **Failure** | **Stop** marketing sends from hub immediately; manual ESP update |
| **Manual fallback** | Email request ticket |

**Purpose separation:** Withdrawing `marketing_email` does not block `transactional` shipment emails from store.

---

## Workflow dependency diagram

```mermaid
flowchart LR
  subgraph intake [Intake]
    F[Forms]
    STO[Store import]
  end
  subgraph core [Hub core]
    C[Contacts]
    L[Leads]
    O[Orders]
    P[Production]
  end
  subgraph govern [Governance]
    IMP[Import logs]
    REC[Reconciliation]
    CON[Consent]
  end
  F --> L --> C
  STO --> O --> P
  STO --> REC
  L --> REC
  O --> CON
```

---

## Related

- [`integrations.md`](integrations.md)  
- [`sites-and-appsheet.md`](sites-and-appsheet.md)  
- [`data-model.md`](data-model.md)


---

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


---

# Google Sites Portal & AppSheet Access Architecture

**Client Helix** uses **Sites** for read-mostly executive and handbook surfaces, and **AppSheet** for operational CRUD on hub tables. Neither replaces database-grade authorization.

---

## Google Sites — page and access model

### Site structure (proposed)

| Page | Audience | Content | Data exposure |
|------|----------|---------|---------------|
| **Home** | All internal | Mission, links to apps, support contacts | None |
| **Executive dashboard** | `hub-exec-readonly` | Embedded Sheets charts: net revenue, ROAS, funnel, exceptions count | Aggregates only |
| **Marketing weekly** | `hub-marketing`, exec | Campaign tables, spend vs plan | No PII columns |
| **Operations SOPs** | `hub-ops` | Docs embeds: production standards, carrier matrix | None |
| **Sales playbook** | `hub-sales` | Pipeline definitions, qualification rubric | No raw consent dump |
| **Admin** | `hub-admin` | Links to workbooks, import folders, Script project | URLs only — not “security” |

### Sharing mechanics

- Sites published **internal** to Client Helix Workspace domain (or specific groups).  
- **Private Sites** prevents public internet discovery but **does not encrypt** embedded Sheet data beyond Workspace controls.  
- Anyone with **edit access to the underlying Sheet** can open the full grid via the embed source — Sites is a **navigation layer**, not an AuthZ boundary.

### Embeds

- Use published chart URLs or “Entire sheet” embed only for aggregate tabs (`Management_Summary`).  
- Never embed `Contacts`, `Consent records`, or `Product costs` tabs.

---

## AppSheet — data sources and security filters

### Applications (proposed)

| App | Tables | Primary users |
|-----|--------|---------------|
| **Helix Leads** | `Leads`, `Contacts` (slice), `Tasks` | Sales |
| **Helix Production** | `Production status`, `Orders` (header only), `Order items` | Shop floor |
| **Helix Fulfillment** | `Fulfillment`, `Orders` | Logistics |
| **Helix Exceptions** | `Reconciliation exceptions`, `Tasks` | Coordinators |

### Data source wiring

- Connect to master workbook via Google Sheets connector.  
- Use **table identifiers** (`named ranges`) matching `data-model.md`.  
- Disable adds on read-only tables (`Orders` financial columns).

### Security filters (examples)

| App | Filter expression intent |
|-----|-------------------------|
| Leads | `[assigned_to] = USEREMAIL()` OR USERROLE() = "Coordinator" |
| Production | `[updated_by] = USEREMAIL()` OR role OpsLead |
| Fulfillment | Region column matches `USERSHEET(Regions)` mapping table |

**AppSheet licensing:** Capability and pricing depend on edition (Core vs Enterprise features, SSO, audit). **Do not assume** full Enterprise security is included in base Workspace without Client Helix subscription verification.

---

## What is *not* complete data-level authorization

The following patterns **reduce accidental exposure** but **do not** constitute full row-level security equivalent to a CRM/database:

| Pattern | Limitation |
|---------|------------|
| **Hidden rows** in Sheets | Editors and Apps Script see full tab |
| **Protected ranges** | Users without edit can still view if they have Viewer on workbook |
| **AppSheet slices / filters** | Bypass if user opens Sheet directly or duplicates app |
| **Sites private** | Does not scope Sheet ACLs |
| **UI filters** | Cosmetic for direct Sheet access |

### Compensating controls (design target)

1. **Separate workbooks:** `Hub_Operational` vs `Hub_Finance` with COGS; finance workbook shared only to `hub-finance`.  
2. **Group-based Drive ACLs** — no “anyone with link.”  
3. **AppSheet allowed providers** list — disable personal Gmail.  
4. **Audit:** Drive activity + `Import logs` + exception resolution history.  
5. **Training:** “Open in AppSheet, not raw Sheet” policy for frontline.

---

## Sites ↔ AppSheet navigation

- Sites header links deep-link to AppSheet `start` views per role.  
- Executive Site does **not** link to operational apps (role confusion reduction).

---

## Related

- [`overview.md`](overview.md)  
- [`data-model.md`](data-model.md)  
- [`../adr/ADR-HUB-004-sheets-bi-baseline.md`](../adr/ADR-HUB-004-sheets-bi-baseline.md)


---

# Responsible AI & Governed Automation — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-GOV-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Phase** | 4 — Optimization & governed AI (not Phase 1 default) |

---

## 1. Scope

Client Helix baseline (Option B) is **deterministic automation first**: Apps Script validation, scheduled KPI rolls, AppSheet workflows. **Generative AI** is optional Phase 4 capability — never for arithmetic reconciliation, financial totals, or consent decisions ([`../../AGENTS.md`](../../../AGENTS.md) portfolio rule mirrored here).

---

## 2. Principles

| # | Principle | Implementation |
|---|-----------|----------------|
| P1 | **Human accountability** | Owner remains accountable for customer communications and KPI narrative |
| P2 | **Deterministic financial logic** | KPI formulas in Sheets — not LLM-generated totals |
| P3 | **Transparency** | AI-assisted weekly memo marked `DRAFT — AI ASSISTED` until human edit |
| P4 | **Consent before outreach** | No AI-generated bulk email without consent subprocess ([`../processes/bpmn.md`](../processes/bpmn.md) §5) |
| P5 | **Data minimization** | Prompts include only fields necessary; no full workbook dumps to external models |
| P6 | **Fail closed** | If assist service unavailable, publish human-only narrative |

---

## 3. Permitted use cases (Phase 4 — proposed)

| Use case | Input | Output | Human gate |
|----------|-------|--------|------------|
| Weekly narrative draft | Locked KPI tab + bullet notes | Draft prose in Doc | Ops Lead edits + Owner optional review |
| Exception summarization | Open reconciliation list | Summary paragraph | Finance confirms before sharing |
| Task title cleanup | Free-text operator notes | Normalized subject line | User accepts edit |

---

## 4. Prohibited use cases

| Prohibited | Reason |
|------------|--------|
| Autonomous customer email without review | Brand + GDPR risk |
| LLM-calculated revenue, ROAS, tax | Rounding / hallucination risk |
| Lead scoring as sole auto-discard | Fairness and audit |
| Training on customer PII in public models | Processor policy violation |

---

## 5. Controls

| Control | Owner |
|---------|-------|
| Written AI use policy in Drive | Owner |
| Allowlist of features enabled in Workspace Gemini (if used) | IT Admin |
| Logging: who generated, who approved | Ops Lead |
| Quarterly review of prompts for PII leakage | IT Admin |
| Link to DPIA if personal data in prompts | Owner |

---

## 6. Evidence classification

All AI-assisted efficiency claims remain **Proposed** until measured in pilot — do not upgrade to Tested without A/B or time study.

---

## 7. References

- [`gdpr-dpia-screening.md`](gdpr-dpia-screening.md)  
- [`../project-management/security-privacy.md`](../project-management/security-privacy.md)  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)


---

# Chapter 1 — Lead capture and qualification

**Capability:** Inbound lead intake via Google Forms (or future webhook) into governed `Contacts` and `Leads`.

## Prerequisites

- Master workbook tabs: `Contacts`, `Leads`, `Tasks`, `Import logs` per [`../../architecture/data-model.md`](../../architecture/data-model.md)
- Form linked to response sheet or direct `onFormSubmit` target
- Workspace group `hub-sales` for alert recipients

## Procedure

1. Create Form fields: email, phone, product interest, budget band, timeline, honeypot (hidden).
2. Bind `onFormSubmit` Script: reject empty email/phone; fail honeypot silently.
3. Normalize email (`email_normalized`); compute `dedup_hash`.
4. Upsert `Contacts`; insert `Leads` with `status=new`.
5. Compute `qualification_score` from rubric table tab (no LLM).
6. Create optional `Tasks` (“First touch”) per SLA table.
7. `MailApp` alert to on-duty coordinator (rotate via `Duty_Roster` tab).
8. Append `Import logs` row `success` or route to `Leads_Staging` on failure.

## Business rules

- Design target alert &lt; 2 minutes — **measure in pilot only** (EVID-HUB-002).
- Do not send promotional content from this handler.

## Verification (pilot)

- T-HUB-01, T-HUB-02 in [`../../documents/13-validation-experimental-results.md`](../../documents/13-validation-experimental-results.md)

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §1  
- GDOC-002 triggers ([`../../documents/14-references-methodology-register.md`](../../documents/14-references-methodology-register.md))


---

# Chapter 2 — Duplicate contact resolution

**Capability:** Detect and resolve duplicate `Contacts` without silent data loss.

## Prerequisites

- Columns: `dedup_hash`, `store_customer_id`, `email_normalized`
- Tab `Reconciliation exceptions` with type `duplicate_contact`

## Procedure

1. Nightly time-driven job (Europe/Berlin — confirm with Client Helix).
2. Chunk processing (500 rows) with checkpoint in `Script Properties`.
3. Match rules: exact `dedup_hash`; optional fuzzy name+email → **exception only**.
4. **Auto-merge** permitted only when `store_customer_id` matches exactly on both rows.
5. On merge: retain survivor `record_id`; log notes in exception or `Merge_Audit` tab.
6. On ambiguous match: create `Reconciliation exceptions` (`severity=medium`).
7. Write `Import logs` summary counts.

## Manual fallback

Sales lead resolves via AppSheet **Helix Exceptions** app; follow SOP on Sites.

## Verification (pilot)

- Spot-check survivor rows; zero unauthorized merges without store id match.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §2


---

# Chapter 3 — Opportunity assignment and follow-up

**Capability:** Promote qualified leads to `Opportunities` with ownership and task SLAs.

## Prerequisites

- `Leads`, `Opportunities`, `Tasks`, `Consent records` (sales outreach purpose)
- Round-robin table: `Assignment_Rules` (`owner_email`, active flag)

## Procedure

1. Trigger: lead `status=qualified` (AppSheet or coordinator action) or manual create.
2. Block if `duplicate_of` set or consent denies sales outreach.
3. Insert `Opportunities` (`stage=discovery`); assign `owner_email` from round-robin.
4. Stamp `assigned_at`; increment round-robin pointer.
5. Create `Tasks` from stage SLA table (due dates — business days).
6. Refresh pipeline pivot range (no Looker).

## Business rules

- Assignment notifications are **transactional/service** emails — not newsletters.
- Invalid assignee email → coordinator queue task.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §3  
- [`../appsheet/security-filters.md`](../appsheet/security-filters.md) — Leads app


---

# Chapter 4 — Order ingestion

**Capability:** Import store orders into `Orders` and `Order items`; seed production queue.

## Prerequisites

- Store export path: REST pull **or** CSV drop folder (WooCommerce REST **possible** — confirm plugin)
- Checkpoint keys in `Import logs` / `Script Properties`
- Never delete orders on failed run

## Procedure

1. Hourly trigger + optional Drive `onChange` for CSV.
2. Fetch changes since checkpoint (`store_order_id`, `modified_at`).
3. Validate schema version row in `Import_Config`.
4. Upsert header to `Orders`; lines to `Order items`.
5. Link `contact_id` via `store_customer_id` when present.
6. Initialize `Production status=queued` for new paid orders.
7. Log `success`, `partial`, or `failed` with row counts.
8. REST pagination: respect 6-minute limit; resume next run.

## Business rules

- **Do not** overwrite `paid_total_cents` from marketing imports.
- Partial file → `partial` status; finance notified.

## Manual fallback

Finance drops CSV; ops compares counts to store admin.

## References

- [`../../architecture/integrations.md`](../../architecture/integrations.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §4  
- GDOC-009 WooCommerce REST (template only)


---

# Chapter 5 — Production and delivery updates

**Capability:** Shop-floor and logistics status via AppSheet with state machine validation.

## Prerequisites

- AppSheet apps: **Helix Production**, **Helix Fulfillment** ([`../../architecture/sites-and-appsheet.md`](../../architecture/sites-and-appsheet.md))
- `Production status`, `Fulfillment` tabs with `record_version`

## Procedure

1. Users in `hub-ops` edit allowed transitions only (AppSheet actions or allowed values).
2. Optional lightweight Script `onEdit` validator for illegal state jumps (e.g. `shipped` → `queued`).
3. Stamp `updated_at` and `updated_by` on success.
4. Stale `record_version` → show conflict message; user refreshes.
5. Optional Chat webhook stub — **Pending** Client Helix enablement.

## Business rules

- Cancelled orders cannot move to in-production without admin exception.
- Financial columns on `Orders` read-only in AppSheet.

## Manual fallback

End-of-day batch update by production lead — discouraged; log reason in `Tasks`.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §5  
- [`../appsheet/security-filters.md`](../appsheet/security-filters.md)


---

# Chapter 6 — Post-purchase communication

**Capability:** Separate **transactional** order/shipment messages from **marketing** outreach.

## Prerequisites

- Store plugin sends order confirmations (SoR)
- Hub `Email_Log` tab; `Consent records` for marketing purposes
- Template classification table (`Template_Catalog`: transactional | ops | marketing)

## Procedure

1. Trigger: order import sees `payment_status=paid` or production `ready`.
2. **Transactional:** rely on store — hub does not duplicate receipt unless ops template approved.
3. **Ops transactional** (delay notice): Script may send only if template row says `ops` and order id present.
4. **Marketing:** require `Consent records` purpose `marketing_email` = granted — otherwise **stop**.
5. Log each hub-sent message in `Email_Log` (type, order id, timestamp).
6. Batch sends respect `MailApp` quotas.

## Business rules

- No bulk promotional MailApp from Script.
- Withdrawing marketing consent does not block store shipment emails.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §6


---

# Chapter 7 — Weekly reporting pack

**Capability:** Sheets-native executive summary — **no Looker Studio** (ADR-HUB-004).

## Prerequisites

- Tabs: `Management_Summary`, `Management_Summary_Weekly`, charts configured
- Prior week imports documented in `Import logs`
- Sites page embeds chart URLs ([`../sites/README.md`](../sites/README.md))

## Procedure

1. Time-driven: Sunday 23:59 Europe/Berlin (configurable).
2. Pre-check: flag week `degraded` if any import `failed` or critical `partial`.
3. Refresh pivot/chart ranges (Saturday pre-job if runtime heavy).
4. Copy values snapshot to `Management_Summary_Weekly` (paste values only).
5. Export PDF to Drive folder `Weekly_Reports/YYYY-Www`.
6. Email link to `hub-exec-readonly` with exception summary counts.
7. One retry on timeout; split aggregates if needed.

## Business rules

- KPI formulas must match `KPI definitions` version active for that week.
- Do not claim ROAS in email if marketing import incomplete — state gap explicitly.

## Verification (pilot)

- T-HUB-05; finance reviewer sign-off checklist.

## References

- [`../../architecture/kpi-formulas.md`](../../architecture/kpi-formulas.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §7


---

# Chapter 8 — Marketing data reconciliation

**Capability:** Daily alignment of ad spend imports with platform truth and order-based hub metrics.

## Prerequisites

- Tabs: `Advertising spend`, `Campaign performance`, `Marketing_Weekly`
- Meta CSV folder or API path (ADR-HUB-003 — CSV first)
- GA4 optional slice — skip on API failure, continue CSV-only

## Procedure

1. Daily 06:00 after ad imports complete.
2. Sum spend by platform; compare to imported control totals; variance → exception.
3. Join orders for hub ROAS numerators per [`../../architecture/kpi-formulas.md`](../../architecture/kpi-formulas.md).
4. Apply **formula guard**: never sum Meta + Google conversion counts as one KPI.
5. Compare GA4 revenue to order net — informational comment only.
6. Write exceptions; annotate `Marketing_Weekly` comment row.
7. Log job in `Import logs`.

## Manual fallback

Marketing pastes exports to steward folder; rerun import Script.

## References

- [`../../architecture/integrations.md`](../../architecture/integrations.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §8  
- Playbook pointer: [`../../documents/08-implementation-playbook.md`](../../documents/08-implementation-playbook.md)