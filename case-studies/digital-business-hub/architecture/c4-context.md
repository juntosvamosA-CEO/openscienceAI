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