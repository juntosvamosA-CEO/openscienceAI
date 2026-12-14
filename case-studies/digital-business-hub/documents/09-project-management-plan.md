# Project Management Plan — Digital Business Operations Hub

> **Document ID:** DBH-DOC-009 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Classification:** Consolidated PM synthesis — Client Helix.

---

## 1. Plan purpose

Integrate charter themes, phase roadmap, roles, dependencies, and quality gates for the **Simplified Workspace-first** hub. Authoritative charter and WBS detail may also appear in [`../project-management/`](../project-management/) when synchronized.

---

## 2. Objectives (success without invented ROI)

| Objective | Measure type | Source |
|-----------|--------------|--------|
| Governed master workbook live | Deliverable complete | Phase 1 exit |
| Lead intake automated | Import log + alert trace | Phase 1 exit |
| Store orders in hub daily | Import success rate | Phase 2 exit |
| Field updates via AppSheet | App adoption checklist | Phase 3 exit |
| Weekly exec pack automated | Job success + reviewer sign-off | Phase 3 exit |
| Reconciliation exceptions triaged | Open exception aging | Phase 4 exit |

**Not objectives:** % revenue lift, hours “saved” dollars, or Looker deployment.

---

## 3. Phases 0–4

```mermaid
gantt
  title Client Helix Hub — Illustrative sequence
  dateFormat YYYY-MM-DD
  section Phase0
  Governance and skeleton :p0, 2026-01-01, 14d
  section Phase1
  Leads and core tables :p1, after p0, 21d
  section Phase2
  Imports and reconciliation :p2, after p1, 28d
  section Phase3
  AppSheet Sites weekly pack :p3, after p2, 28d
  section Phase4
  Pilot hardening :p4, after p3, 21d
```

*Dates are illustrative placeholders — not a committed client schedule.*

### Phase 0 — Foundation

- Approve charter and SoR matrix (ADR-HUB-002).  
- Create Workspace groups: `hub-admin`, `hub-ops`, `hub-sales`, `hub-marketing`, `hub-exec-readonly`, `hub-finance`.  
- Provision Drive folder taxonomy; **no** “anyone with link.”  
- Stand up empty master workbook tabs per `data-model.md`.  
- Publish `KPI definitions` v0.1.

**Exit:** Signed RACI names (client-side); workbook skeleton readable.

### Phase 1 — Intake and core CRM-lite

- Google Form → `onFormSubmit` lead pipeline (capability 1).  
- Dedup staging + nightly duplicate job spec (capability 2).  
- Opportunity creation rules (capability 3).  
- `Import logs` pattern for all Script jobs.

**Exit:** Test leads flow end-to-end; alert reaches on-duty sales **in pilot test** (measure there — not in repo).

### Phase 2 — Order and marketing imports

- Store CSV or REST connector (capability 4) — confirm WooCommerce shape **Pending**.  
- Meta CSV drop folder + daily import (ADR-HUB-003).  
- Marketing reconciliation job (capability 8).  
- Exception queue + daily digest (workflow §9).

**Exit:** Partial imports handled; no order deletes on failure.

### Phase 3 — Experience layer

- AppSheet: Leads, Production, Fulfillment, Exceptions.  
- Sites: Home, Executive dashboard, Marketing weekly, SOPs.  
- Weekly reporting pack automation (capability 7).  
- Security filters per [`../implementation/appsheet/security-filters.md`](../implementation/appsheet/security-filters.md).

**Exit:** Exec reviewer accepts Sheets-native dashboard cadence (ADR-HUB-004).

### Phase 4 — Hardening and pilot

- Consent withdrawal workflow (workflow §10).  
- Training and “no raw Sheet” policy for floor.  
- Runbook for Script failures; admin escalation.  
- Pilot retrospective against RQ-1…RQ-4.

**Exit:** Go/expand/wait decision with **evidence from pilot logs**, not portfolio claims.

---

## 4. RACI (summary)

| Work package | R | A | C | I |
|--------------|---|---|---|---|
| Workbook schema | Hub admin | Ops manager | Finance, Marketing | Leadership |
| Lead automation | Script maintainer | Sales lead | Marketing | Hub admin |
| Store import | Script maintainer | Ops manager | Finance | Sales |
| KPI definitions | Finance | CFO delegate | Marketing | Leadership |
| Sites content | Hub admin | Ops manager | Sales/Marketing | All staff |
| Consent policy | Marketing ops | DPO delegate | Legal | Hub admin |

Full matrix: [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) when present.

---

## 5. Dependencies

| Dependency | Risk if late |
|------------|--------------|
| Store API credentials or CSV export | Blocks Phase 2 |
| Meta export discipline | Marketing reconciliation gaps |
| AppSheet license confirmation | Blocks Phase 3 field apps |
| Finance KPI sign-off | Weekly pack rejected |

---

## 6. Quality and evidence

| Activity | Artifact |
|----------|----------|
| Schema change | Version note in `KPI definitions` |
| Script deploy | Entry in `Import logs` |
| Security review | [11 Risk Assessment](11-risk-security-compliance-assessment.md) |
| Portfolio documentation | `evidence.json` classifications |

---

## 7. Out of scope (baseline)

BigQuery, Looker Studio, Cloud Run, standalone CRM, iPaaS — per ADR-HUB-001.

---

## 8. Related documents

- [04 Project Charter](04-project-charter.md)  
- [08 Implementation Playbook](08-implementation-playbook.md)  
- [10 Process Engineering Dossier](10-process-engineering-dossier.md)  
- [13 Validation Results](13-validation-experimental-results.md)