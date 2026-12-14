# Scope Baseline — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-003 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Baseline option** | B — Workspace-first (ADR-HUB-001) |

---

## 1. Purpose

Define **in-scope** and **out-of-scope** boundaries for the baseline engagement, the **Workspace stack**, and explicit **exclusions** so change requests are traceable.

---

## 2. In scope

### 2.1 Business capabilities

| Capability | Description |
|------------|-------------|
| **Lead intake & routing** | Google Forms → validation → `Leads` table → alerts/tasks |
| **CRM-lite** | Contacts, organizations, opportunities, activities (hub-native IDs) |
| **Order visibility** | Import e-commerce orders/items into hub; **not** replacing checkout |
| **Production & fulfillment coordination** | Status fields, shop-floor AppSheet, exception tasks |
| **Marketing performance** | Meta CSV import (API conditional), Google Ads/GA4 ingestion design |
| **Weekly KPI & narrative** | Sheets formulas, Sites portal, locked summary tabs |
| **Reconciliation** | `Reconciliation exceptions` workflow for mismatched keys |
| **Consent registry** | Lawful basis, channel flags, withdrawal stamps (GDPR-oriented) |
| **Governance** | Import logs, protected ranges, Drive folder taxonomy, admin audit exports |

### 2.2 Technical components (Workspace stack)

| Layer | Products / features |
|-------|---------------------|
| Identity | Google Workspace accounts, groups, 2SV, Admin audit |
| Data | Google Sheets (master workbook + archives) |
| Integration | Apps Script (triggers, UrlFetch, time-driven jobs) |
| Apps | AppSheet (role-filtered operational CRUD) |
| Portals | Google Sites (handbook + executive embeds) |
| Intake | Google Forms, Drive drop folders |
| Collaboration | Docs SOPs, comment threads on exceptions |
| APIs (configuration) | GA4 Data API, Google Ads API, store REST/CSV — **minimal GCP project for credentials only** |

### 2.3 Documentation & enablement

- Architecture, data model, workflows (Phase 9–10 artifacts).
- Training quick-starts for Sales, Ops, Marketing agency (read-only where applicable).
- UAT scripts, control plan, handover runbooks.

---

## 3. Out of scope (baseline) — mandatory exclusions

The following are **explicitly excluded** unless a separate funded change order and ADR supersede this baseline:

| Exclusion | Rationale |
|-----------|-----------|
| **Looker Studio** | Executive BI via Sheets charts and Sites (ADR-HUB-004) |
| **BigQuery** | No warehouse-first design; archival policy on Sheets instead |
| **Cloud Run** | No always-on custom compute for core workflows |
| **Dedicated GCP data infrastructure** | No Cloud SQL, Pub/Sub, Dataflow, GCE fleets for hub SoR |
| **Standalone CRM** | Salesforce, HubSpot, Pipedrive, etc. |
| **Paid middleware / iPaaS** | Zapier, Make, Workato, etc. |
| **E-commerce replacement** | WordPress-class storefront remains order/payment SoR |
| **Native mobile app (custom)** | AppSheet covers mobile requirement |
| **ERP / inventory system replacement** | Hub mirrors status; does not become stock SoR |
| **Automated outbound AI email at scale** | Phase 4 only with human approval; not bulk autonomous send |

**Clarification:** Enabling Google Cloud APIs and service accounts for Analytics/Ads is **in scope** as integration configuration; operating BigQuery/Looker/Cloud Run is **out of scope**.

---

## 4. Phase mapping to scope

| Phase | Scope focus |
|-------|-------------|
| 0 Discovery | Inventory, workshop, KPI dictionary — workshop **proposed, not completed** |
| 1 Foundation | Drive, groups, workbook skeleton, admin hardening |
| 2 Data & reporting | Imports, KPIs, Sites, import logs |
| 3 CRM & automation | Pipeline, tasks, production/fulfillment apps, alerts |
| 4 Optimization & governed AI | Reconciliation tuning, consent hardening, assistive drafts |

---

## 5. Interfaces & dependencies

| External party / system | Relationship |
|-------------------------|--------------|
| **E-commerce (WordPress-class)** | Order/payment SoR — CSV or REST ingest |
| **Meta Ads** | Spend/performance — CSV fallback |
| **Google Ads / GA4** | Campaign and session metrics — API/Scripts |
| **Marketing agency** | Read-only or contributor access to marketing tabs; delivers exports on schedule |
| **Payment processors** | Remain in store; fees via finance table if not in export |

---

## 6. Acceptance criteria (scope level)

Scope is **met** when UAT scenarios in [`uat-plan.md`](uat-plan.md) pass for in-scope capabilities and **no excluded technology** is required for go-live.

---

## 7. Change control

Scope changes require Owner approval, RTM update, risk re-assessment, and CHANGELOG entry per GOV-001.

---

## 8. References

- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)  
- [`../architecture/overview.md`](../architecture/overview.md)  
- [`wbs-roadmap.md`](wbs-roadmap.md)