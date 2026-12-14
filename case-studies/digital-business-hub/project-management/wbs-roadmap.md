# WBS & Phased Roadmap — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-004 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Work breakdown structure (WBS)

| WBS ID | Work package | Phase | Primary owner (RACI) |
|--------|--------------|-------|----------------------|
| **0.0** | **Discovery** | 0 | Owner / Ops Lead |
| 0.1 | Stakeholder interviews & current-state map | 0 | Ops Lead |
| 0.2 | Drive/Sheet inventory & data dictionary draft | 0 | Ops Lead + IT Admin |
| 0.3 | **Discovery workshop (60–90 min) — PROPOSED, NOT DONE** | 0 | Owner (A), all roles (C) |
| 0.4 | KPI definition & SoR alignment session | 0 | Finance + Ops Lead |
| 0.5 | Option confirmation (B baseline) & charter sign-off | 0 | Owner |
| **1.0** | **Workspace foundation** | 1 | IT Admin |
| 1.1 | Drive folder taxonomy & sharing policy | 1 | IT Admin |
| 1.2 | Workspace groups (Sales, Ops, Finance, Agency, Admin) | 1 | IT Admin |
| 1.3 | Master workbook provision (empty schema tabs) | 1 | Ops Lead |
| 1.4 | Protected ranges, named ranges, version banner | 1 | Ops Lead |
| 1.5 | 2SV enforcement verification & audit log exports | 1 | IT Admin |
| **2.0** | **Data & reporting** | 2 | Ops Lead |
| 2.1 | E-commerce import job (CSV/REST template) | 2 | IT Admin / delivery |
| 2.2 | KPI formula tabs + eligibility rules | 2 | Finance |
| 2.3 | `Import logs` + error notification pattern | 2 | Ops Lead |
| 2.4 | Google Sites executive portal (v1) | 2 | Ops Lead |
| 2.5 | Meta CSV ingest + validation (ADR-HUB-003) | 2 | Marketing Agency (data) |
| 2.6 | GA4 / Google Ads integration design or stub | 2 | IT Admin |
| **3.0** | **CRM & workflow automation** | 3 | Ops Lead + Sales |
| 3.1 | Forms → Leads pipeline + deduplication | 3 | Sales |
| 3.2 | Contacts, orgs, opportunities tables + AppSheet | 3 | Sales |
| 3.3 | Tasks, assignments, SLA-style due dates | 3 | Ops Lead |
| 3.4 | Production & fulfillment status apps | 3 | Ops Lead |
| 3.5 | Reconciliation exceptions workflow | 3 | Finance |
| 3.6 | Consent registry operationalization | 3 | Owner + IT Admin |
| **4.0** | **Optimization & governed AI** | 4 | Owner |
| 4.1 | Import performance & quota tuning | 4 | IT Admin |
| 4.2 | Training reinforcement & adoption metrics | 4 | Ops Lead |
| 4.3 | Assistive drafting for weekly narrative (human review) | 4 | Ops Lead |
| 4.4 | DPIA outcomes & retention job scheduling | 4 | IT Admin |
| 4.5 | Phase D scale review trigger assessment | 4 | Owner |
| **5.0** | **Validation & handover** | Cross | Ops Lead |
| 5.1 | UAT execution | 3–4 | All stakeholders |
| 5.2 | Control plan activation | 4 | Ops Lead |
| 5.3 | Handover & hypercare | 4 | Ops Lead |

---

## 2. Roadmap (Gantt-style narrative)

```mermaid
gantt
    title Client Helix Hub — Indicative Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 0
    Discovery interviews           :p0a, 2026-01-06, 14d
    Discovery workshop (proposed)  :crit, p0b, after p0a, 1d
    Charter & RTM baseline         :p0c, after p0b, 7d
    section Phase 1
    Workspace foundation           :p1, after p0c, 21d
    section Phase 2
    Data imports & KPI portal      :p2, after p1, 35d
    section Phase 3
    CRM apps & automation          :p3, after p2, 42d
    section Phase 4
    Optimization & governed AI     :p4, after p3, 28d
    UAT & handover                 :p5, after p3, 21d
```

Dates are **illustrative** for planning workshops — not Client Helix committed schedule.

---

## 3. Milestones & gates

| Gate | Milestone | Entry criteria | Exit criteria |
|------|-----------|----------------|---------------|
| G0 | Discovery complete | Workshop held OR Owner waives with documented risk | Signed charter, scope baseline, RACI |
| G1 | Foundation ready | Groups + workbook skeleton | Admin checklist green |
| G2 | Reporting trusted | Import logs operational | Finance signs KPI definitions |
| G3 | CRM operational | AppSheet apps in pilot group | Sales UAT pass |
| G4 | Go-live | Security/privacy review, consent flow | Owner go-live + handover |

**Note:** G0 workshop is **not completed** — G0 exit is **Blocked** until workshop or formal waiver.

---

## 4. Dependencies

| Dependency | Blocks |
|------------|--------|
| E-commerce export format confirmation | 2.1, reconciliation |
| Meta CSV column contract | 2.5, ROAS views |
| AppSheet edition / licensing | 3.2–3.4 |
| Service account + API enablement | 2.6 |
| Consent legal basis catalog | 3.6 |

---

## 5. References

- [`charter.md`](charter.md) · [`requirements-traceability.md`](requirements-traceability.md)  
- [`../architecture/workflows.md`](../architecture/workflows.md)