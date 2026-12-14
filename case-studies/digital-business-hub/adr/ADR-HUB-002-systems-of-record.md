# ADR-HUB-002 — Systems of record separation

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-HUB-002 |
| **Status** | Accepted (design engagement) |
| **Date** | 2026-12-14 |
| **Case study** | Client Helix — Digital Business Operations Hub |

## Context

Order payments, tax, refunds, and fulfillment triggers must remain authoritative in the e-commerce platform Client Helix already operates (WordPress-class stack; WooCommerce is a plausible integration shape but **not verified** as the production plugin stack). Meanwhile, sales and marketing teams need a single place for pipeline, tasks, and weekly KPI narrative.

Risk: treating imported marketing conversion totals as financial revenue, or editing order totals in Sheets, creates irreconcilable books and GDPR/consent issues.

## Decision

1. **E-commerce platform** is the **system of record (SoR)** for:  
   - `Orders`, line items, payment status, refunds, shipping addresses, store-issued order IDs.  
2. **Hub Sheets** are SoR for:  
   - `Contacts`, `Organizations`, `Leads`, `Opportunities`, `Tasks`, `Consent records`, operational extensions (`Production status`, `Fulfillment` overlays) keyed by stable hub IDs and external order keys.  
3. **Reporting consolidation** happens in Sheets **derived tabs** (`Management_Summary`, KPI views) fed by imports — never by manual overwrite of SoR columns.  
4. **Reconciliation exceptions** (`Reconciliation exceptions`) capture any mismatch between store exports and hub state; finance resolves in hub or store, per runbook.

Import direction: **store → hub** for orders; **hub → store** only for explicitly scoped fields (e.g. internal production notes via API if later approved) — default design is **one-way** order ingest.

## Consequences

### Positive

- Clear escalation when `Reconciliation exceptions` ≠ 0.  
- Marketing and CRM workflows can evolve without migrating commerce.  
- Audit: order financial KPIs trace to `Orders.net_revenue_cents`, not ad platform UI.

### Negative

- Duplicate contact keys possible until dedup workflow runs.  
- Operational status in Sheets can drift from store fulfillment plugins if imports lag — `data freshness` KPI surfaces this.

## Related

- [`../architecture/data-model.md`](../architecture/data-model.md)  
- [`../architecture/integrations.md`](../architecture/integrations.md)  
- [`../architecture/kpi-formulas.md`](../architecture/kpi-formulas.md)