# Digital Business Operations Hub (Client Helix)

**Anonymized consulting and solution-design case study** for a European made-to-order e-commerce operator (“**Client Helix**”).  
**Maturity:** Solution design and architecture advisory — **no production deployment** is claimed in this repository.  
**Phase 10 baseline:** Workspace-first hub on Google Sheets, Apps Script, AppSheet, Forms, Sites, and Drive.

---

## Research lifecycle (Open Science alignment)

| Stage | Location |
|-------|----------|
| Problem & discovery context | This README; [`research/source-provenance.md`](research/source-provenance.md) |
| Research questions & hypotheses | [`research/hypotheses.md`](research/hypotheses.md) |
| Historical design decisions | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Capability model | [`research/eight-capabilities.md`](research/eight-capabilities.md) |
| Architecture (target) | [`architecture/overview.md`](architecture/overview.md), ADRs under `adr/` |
| Evidence (canonical) | [`results/evidence.json`](results/evidence.json) |
| Phase 5 integrity remediation | [`docs/archive/phase10-ovr-004-006-resolution.md`](../../docs/archive/phase10-ovr-004-006-resolution.md) |

---

## 1. Client context (verified discovery facts only)

The following statements are the **only operational facts** retained at *Directly Observed* or equivalent without further owner artifact:

| Fact | Evidence |
|------|----------|
| **No centralized operational information hub** — reporting, customer context, and production status were not governed in one auditable place | `EVID-HUB-001` |
| **No dedicated CRM** at engagement start — relationships and pipeline were not tracked in a purpose-built system | `EVID-HUB-004` |
| **WordPress-class public website** as the customer-facing channel (specific WooCommerce plugins **not** verified in repo) | `EVID-HUB-005` |
| **Made-to-order production model** — fulfillment depends on bespoke or configurable line items, not pure stock picking | `EVID-HUB-006` |

Statements that appeared in early drafts — exact spreadsheet counts (`12+`), weekly reporting hours (`6–8`), multi-day lead delays (`24–48h`), conflicting SKU masters, or open-link pricing exposure — are **removed from factual claims** and reclassified as **hypotheses requiring verification** (`research/hypotheses.md`, `EVID-HUB-010`). See Phase 10 OVR resolution.

---

## 2. Business problem

Client Helix grew paid acquisition and custom product lines faster than its **information architecture**. Leadership needed trustworthy weekly performance packs, sales needed visibility into inbound interest and B2B opportunities, and operations needed production status that matched what customers paid for online — without funding a data platform team or replacing the existing store.

**Core pain (qualitative):** fragmentation of operational truth across ad platforms, email, and ad-hoc Workspace files, with **no CRM** and **no single reporting spine** (`EVID-HUB-001`).

---

## 3. Customer journey & systems of record

**Journey (design scope):**

```
Acquisition → Website Visit → Purchase → Production → Delivery → Repeat Purchase
```

| Domain | System of record (baseline design) | Hub role |
|--------|-------------------------------------|----------|
| Orders, payments, refunds | E-commerce platform (WordPress-backed store; REST/CSV import) | Reconcile; never overwrite paid totals from marketing imports |
| Customer relationships & pipeline | Governed Sheets (`Contacts`, `Leads`, `Opportunities`) + AppSheet | CRM-lite with deduplication rules |
| Production & fulfillment status | Sheets + AppSheet operational updates | Status aligned to order lines |
| Marketing spend & platform metrics | Meta / Google Ads / GA4 + hub import tables | Periodic import; attribution is indicative only |
| Executive KPIs | Sheets dashboards embedded in Sites | Consolidated review surface |

Detail: ADR-HUB-002, [`architecture/data-model.md`](architecture/data-model.md), [`architecture/integrations.md`](architecture/integrations.md).

---

## 4. Eight capability areas

The engagement organizes work into eight capabilities (full narrative: [`research/eight-capabilities.md`](research/eight-capabilities.md)):

1. **Organized Workspace** — folder taxonomy, naming, shared drives, admin audit.  
2. **CRM / B2B opportunity management** — leads, contacts, pipeline stages without standalone CRM SaaS.  
3. **Made-to-order tracking** — order lines → production tasks → shipment state.  
4. **Customer journeys** — funnel definitions tied to import keys (not platform-modeled revenue as SoR).  
5. **Data quality & reconciliation** — validation scripts, exception queues, import logs.  
6. **Marketing agency collaboration** — controlled exports and briefing templates in Drive/Docs.  
7. **Governance & GDPR** — consent ledger, purpose limitation, retention policy placeholders pending legal review.  
8. **Governed AI-assisted work** — optional Gemini-in-Workspace for drafts; human review mandatory.

---

## 5. Simplified target architecture (authoritative baseline)

**In scope:** Google **Sheets**, **Apps Script**, **AppSheet**, **Forms**, **Sites**, **Drive**. Executive BI uses **Sheets chart dashboards** published through **Sites** (ADR-HUB-004).

**Explicitly excluded from baseline** unless Client Helix funds a separate infrastructure phase:

| Excluded | Rationale |
|----------|-----------|
| Looker Studio | Avoid parallel BI stack; Sheets + Sites suffice at current volume |
| BigQuery / Cloud SQL | No warehouse-first design |
| Cloud Run / dedicated GCP compute | No always-on custom services for core workflows |
| Standalone CRM (Salesforce, HubSpot, …) | CRM-lite stays in Workspace |
| Paid iPaaS middleware | Orchestration stays in Apps Script for auditability |
| E-commerce platform replacement | Store remains transactional SoR |

**Allowed:** Minimal Google Cloud project setup **only** to enable APIs (e.g. GA4 Data API, Google Ads API) — configuration, not dedicated data infrastructure.

```mermaid
flowchart TB
  subgraph sor [External systems of record]
    STORE[E-commerce store - WordPress class]
    ADS[Meta and Google Ads]
    GA[GA4]
  end
  subgraph ws [Google Workspace hub]
    FORMS[Forms]
    SCRIPT[Apps Script]
    SHEETS[Sheets master tables and dashboards]
    APPSHEET[AppSheet]
    SITES[Sites executive portal]
    DRIVE[Drive governance artifacts]
  end
  STORE -->|CSV or REST| SCRIPT
  ADS --> SCRIPT
  GA --> SCRIPT
  FORMS --> SCRIPT
  SCRIPT --> SHEETS
  SHEETS --> APPSHEET
  SHEETS --> SITES
  SHEETS --> DRIVE
```

Layered model and quotas: [`architecture/overview.md`](architecture/overview.md).

---

## 6. Automation & governance (proposed design)

| Pattern | Mechanism | Evidence / status |
|---------|-----------|-------------------|
| Inbound lead normalization | `onFormSubmit` Apps Script trigger, schema validation, dedup | `EVID-HUB-002` — **&lt;2 min** coordinator alert is an **unverified design target** (OVR-006) |
| Scheduled management rollup | Time-driven script → locked `Management_Summary` tab | Proposed in Apps Script docs; KPI snapshot logic mirrored in TypeScript (`Tested` in CI) |
| Field / mobile updates | AppSheet row filters, no direct edit on financial masters | `EVID-HUB-003` |
| Weekly executive pack | Sheets charts + Sites embeds; PDF/export optional | `EVID-HUB-009` |

**Operational guardrails:** least-privilege Workspace groups, 2SV, Drive audit logs, `Import logs` sheet for integration traceability.

---

## 7. Technical boundaries (design-time)

| Constraint | Implication |
|------------|-------------|
| Apps Script 6 min / execution, daily runtime quotas | Batch imports; idempotent resumes via `Import logs` |
| ~10M cells / spreadsheet | Archival policy; not OLTP |
| AppSheet licensing | May carry incremental cost — verify Client Helix subscription |
| Attribution vs orders | Platform conversion values are diagnostic; **order revenue** comes from store import only |

---

## 8. Validation status in this portfolio

| Item | Status |
|------|--------|
| Architecture diagrams & ADRs | Documented target (`Proposed`) |
| Professional document library (01–14) | [`documents/`](documents/) + [`exports/`](exports/) |
| Local TypeScript reference logic | `src/features/digital-business-hub/` — reconciliation, dedup, KPIs, attribution (`Tested` in CI) |
| Synthetic fixtures | `data/synthetic/` (SEED=42) |
| Apps Script examples | Documented as **pending Workspace validation** — not deployed to Client Helix |
| Client production rollout | **Not claimed** |

---

## 9. Document library

| # | Deliverable | Read online | PDF |
|---|-------------|-----------------|-----|
| 01 | Executive summary | [Markdown](documents/01-executive-summary.md) | [PDF](exports/Hub-Executive-Summary.pdf) |
| 02 | Executive presentation | [Markdown](documents/02-executive-presentation.md) | [Slides](exports/Hub-Executive-Presentation-Slides.pdf) · [Bound](exports/Hub-Executive-Presentation.pdf) |
| 03 | Operational research | [Markdown](documents/03-operational-research-report.md) | [PDF](exports/Hub-Operational-Research-Report.pdf) |
| 04 | Project charter | [Markdown](documents/04-project-charter.md) | In the [research dossier](exports/Hub-Applied-Research-PM-Dossier.pdf) |
| 05 | Business case | [Markdown](documents/05-business-case.md) | [PDF](exports/Hub-Business-Case.pdf) |
| 06 | Feasibility study | [Markdown](documents/06-feasibility-study.md) | [PDF](exports/Hub-Feasibility-Study.pdf) |
| 07 | Architecture blueprint | [Markdown](documents/07-architecture-blueprint.md) | [PDF](exports/Hub-Technical-Blueprint.pdf) |
| 08 | Implementation playbook | [Markdown](documents/08-implementation-playbook.md) | No separate PDF |
| 09 | Project management plan | [Markdown](documents/09-project-management-plan.md) | [PDF](exports/Hub-Project-Management-Plan.pdf) |
| 10 | Process engineering dossier | [Markdown](documents/10-process-engineering-dossier.md) | No separate PDF |
| 11 | Risk, security and compliance | [Markdown](documents/11-risk-security-compliance-assessment.md) | [PDF](exports/Hub-Risk-Security-Compliance.pdf) |
| 12 | Financial analysis | [Markdown](documents/12-financial-analysis.md) | [PDF](exports/Hub-Financial-Analysis.pdf) |
| 13 | Validation report | [Markdown](documents/13-validation-experimental-results.md) | [PDF](exports/Hub-Validation-Experimental-Results.pdf) |
| 14 | References and methodology | [Markdown](documents/14-references-methodology-register.md) | No separate PDF |

Index: [`documents/README.md`](documents/README.md). Evidence: [`results/evidence.json`](results/evidence.json). ADRs: [`adr/`](adr/).

---

## 10. Limitations & future work

- Confirm or retire spreadsheet-sprawl and lead-latency hypotheses with anonymized inventories or timestamp studies (`research/hypotheses.md`).  
- Legal review of consent, retention, and processor roles before any production cutover.  
- Pilot one integration path (store orders → hub) before marketing API breadth.  
- If order lines exceed Sheets comfort zone, revisit warehouse options as a **separate** ADR — not assumed here.