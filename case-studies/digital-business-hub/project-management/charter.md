# Project Charter — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Client (anonymized)** | Client Helix — European made-to-order e-commerce |
| **Engagement type** | Technology consulting, solution design, and delivery playbook |
| **Approved baseline** | Option B — Workspace-first (ADR-HUB-001) |
| **Portfolio evidence SSOT** | [`../results/evidence.json`](../results/evidence.json) |

---

## 1. Executive summary

Client Helix operates a WordPress-class online storefront for configurable physical products. The organization has **no standalone CRM**, relies on fragmented Google Sheets and ad-platform UIs for operational truth, and spends significant coordinator time assembling weekly leadership narratives. This charter authorizes a phased program to implement a **governed Google Workspace operations hub** — consolidating leads, pipeline, production coordination, marketing reconciliation, and KPI reporting without replacing e-commerce or standing up a data warehouse in the baseline phase.

**Critical honesty:** Metrics cited in discovery (sheet count, weekly reporting hours, lead latency) remain **qualitative or self-reported** until Client Helix supplies inventory artifacts and time-motion samples. Unsupported efficiency claims are treated as **hypotheses** in the business case and validation plans.

---

## 2. Problem statement

| Theme | Verified / observed context | Interpretation |
|-------|----------------------------|----------------|
| Information fragmentation | Multiple disconnected Sheets; conflicting product and customer keys (EVID-HUB-001 — discovery observation; formal inventory Pending) | No single operational picture for Owner and Ops Lead |
| Order vs relationship split | Transactional truth in e-commerce; pipeline in email and ad-hoc tabs | Manual reconciliation and delayed exception handling |
| Marketing opacity | Meta and Google metrics not tied to hub order keys | ROAS and cohort views require manual exports |
| Access control gaps | Open-link sharing reported on sensitive pricing workbooks | Accidental overwrite and unauthorized edit risk |
| Consent gap | No durable consent ledger linked to outbound sales/marketing actions | GDPR-aligned outreach governance **Pending** formal audit |

---

## 3. Project objectives

| ID | Objective | Measurable success criteria (Client Helix pilot) | Evidence class |
|----|-----------|---------------------------------------------------|----------------|
| O1 | Establish governed Workspace hub structure | Master workbook schema live; protected ranges; change log tab | Implemented in Prototype → Pending pilot |
| O2 | Reduce lead handoff latency | Design target: alert within 2 minutes of form submit (EVID-HUB-002) | Proposed — benchmark Pending |
| O3 | Automate weekly KPI assembly | Design target: coordinator review ≤ 15 minutes vs reported 6–8 h manual (README baseline — **Pending** log) | Hypothesis |
| O4 | CRM-lite pipeline and tasks | AppSheet apps for Leads, Tasks, Production status with role filters | Proposed |
| O5 | Marketing import reliability | Meta CSV fallback + optional API path (ADR-HUB-003); reconciliation exceptions workflow | Proposed |
| O6 | Security and privacy by design | RBAC, consent registry, DPIA screening complete before production PII scale-up | Proposed |

---

## 4. Scope summary

**In scope (baseline):** Google Sheets consolidation, Apps Script orchestration, AppSheet operational apps, Sites executive portal, Forms intake, Drive governance, minimal API enablement for GA4/Ads/store integration.

**Out of scope (baseline):** Looker Studio, BigQuery, Cloud Run, dedicated GCP data infrastructure, standalone CRM SaaS, paid middleware iPaaS, e-commerce platform replacement. Detail: [`scope-baseline.md`](scope-baseline.md).

---

## 5. Phased delivery model (Phases 0–4)

| Phase | Name | Primary outcomes | Target duration (indicative) |
|-------|------|------------------|------------------------------|
| **0** | **Discovery** | Problem validation, stakeholder alignment, data inventory hypothesis, option decision (B selected) | 2–4 weeks |
| **1** | **Workspace foundation** | Folder taxonomy, admin settings, master workbook skeleton, identity groups | 2–3 weeks |
| **2** | **Data & reporting** | Store/order imports, KPI formulas, Sites dashboard, import logs | 3–5 weeks |
| **3** | **CRM & workflow automation** | Leads, pipeline, tasks, production/fulfillment status, alerts | 4–6 weeks |
| **4** | **Optimization & governed AI** | Reconciliation tuning, consent workflows, optional assistive drafting (human-in-loop only) | 2–4 weeks ongoing |

Roadmap detail: [`wbs-roadmap.md`](wbs-roadmap.md).

### Phase 0 — Discovery activities (status)

| Activity | Status | Notes |
|----------|--------|-------|
| Drive folder walkthrough | **Completed** (consulting observation — EVID-HUB-001) | Formal sheet inventory spreadsheet **Pending** |
| Stakeholder interviews (Owner, Ops, Sales) | **Partial** | Marketing agency and Finance sessions scheduled |
| E-commerce integration reconnaissance | **In progress** | WooCommerce-class REST assumed; production plugin stack **not verified** |
| **Discovery workshop (60–90 min)** | **Proposed — NOT completed** | Agenda: SoR boundaries, KPI definitions, consent model, AppSheet roles; workshop owner: Ops Lead |
| Baseline time study (weekly report) | **Not started** | Required before ROI hypotheses graduate |
| Option A–D decision workshop | **Completed** (design engagement) | Option B documented in ADR-HUB-001 |

---

## 6. Deliverables

| Deliverable | Location | Maturity |
|-------------|----------|----------|
| Architecture & ADRs | [`../architecture/`](../architecture/), [`../adr/`](../adr/) | Solution design |
| Project management dossier | `project-management/` | This charter and companions |
| Process models | `processes/` | SIPOC, as-is/to-be, BPMN |
| Governance & privacy | `governance/`, [`security-privacy.md`](security-privacy.md) | Proposed controls |
| Validation package | `validation/`, [`uat-plan.md`](uat-plan.md) | Test design — execution Pending |
| Results & acceptance | `results/results-and-limitations.md` | No production deployment claim |

---

## 7. Governance & methodology

| Method | Application |
|--------|-------------|
| **ADR** | Architectural decisions HUB-001–004 |
| **DMAIC** | Define (charter), Measure (pilot baselines Pending), Analyze (reconciliation exceptions), Improve (automation), Control ([`control-plan.md`](control-plan.md)) |
| **SIPOC / BPMN** | Lead-to-cash and weekly reporting flows |
| **FMEA** | Import, consent, concurrency, quota failure modes |
| **RTM** | [`requirements-traceability.md`](requirements-traceability.md) |

Compliance with OpenscienceAI GOV-001–GOV-011; evidence classifications must not be inflated.

---

## 8. Assumptions & constraints

- Client Helix already holds Google Workspace licenses suitable for Apps Script, AppSheet (edition to be verified), and 2SV enforcement.
- Annual order-line volume **design assumption** &lt; 100k — exceeds Sheets comfort zone triggers Option D review.
- Apps Script quotas: 6 min/execution, daily runtime caps ([quotas doc](https://developers.google.com/apps-script/guides/services/quotas), accessed 2026-12-14).
- No customer-identifying data in OpenscienceAI repository; pilot uses Client Helix tenant only.
- European GDPR context — controller/processor roles defined in [`security-privacy.md`](security-privacy.md).

---

## 9. Authority & escalation

| Role | Responsibility |
|------|----------------|
| **Owner (Client Helix)** | Final scope, budget, go-live approval |
| **Ops Lead** | Day-to-day delivery priority, UAT sign-off for operations |
| **IT Admin** | Workspace security, sharing policy, service accounts |
| **Portfolio engineering (OpenscienceAI)** | Design integrity, evidence accuracy, playbook authorship |

Escalation path: Ops Lead → Owner for scope; IT Admin → Owner for security exceptions.

---

## 10. References

- [`business-case.md`](business-case.md) · [`scope-baseline.md`](scope-baseline.md) · [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)  
- [`../architecture/overview.md`](../architecture/overview.md)