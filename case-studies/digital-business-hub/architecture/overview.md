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