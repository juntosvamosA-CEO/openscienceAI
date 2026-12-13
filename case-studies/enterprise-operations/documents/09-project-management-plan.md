# Project Management Plan — AI-Native Enterprise Operations Intelligence

> **Document ID:** EO-DOC-009 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Consolidated PM view — portfolio documentation scope.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Project Identity](#1-project-identity)
2. [Problem Statement and Objectives](#2-problem-statement-and-objectives)
3. [Scope Definition](#3-scope-definition)
4. [Work Breakdown Structure](#4-work-breakdown-structure)
5. [Marco 0–7 Phased Roadmap](#5-marco-07-phased-roadmap)
6. [Stakeholder Analysis and RACI](#6-stakeholder-analysis-and-raci)
7. [Risk Management Summary](#7-risk-management-summary)
8. [Quality Management Approach](#8-quality-management-approach)
9. [Change and Configuration Management](#9-change-and-configuration-management)
10. [Communication Plan](#10-communication-plan)
11. [PM Source Documents](#11-pm-source-documents)

---

## 1. Project Identity

| Field | Value |
|-------|-------|
| Project name | Enterprise Operations Intelligence |
| Type | Independent strategic proposal + synthetic reference laboratory |
| Portfolio | OpenscienceAI applied-research portfolio |
| Proposal anchor | July 2026 blueprint reconstruction |
| Portfolio sponsor | OpenscienceAI portfolio owner |
| Production sponsor | **Not established** in this repository |
| Methodology | Open Science research lifecycle + DMAIC-aligned process analysis |

**Boundary:** This plan governs the **documentation and prototype** scope within OpenscienceAI. A production pilot would require a separate project charter with an identified organizational sponsor, funded budget, and authorized pilot scope.

---

## 2. Problem Statement and Objectives

### 2.1 Problem Statement

Multi-client enterprise operations run on client-owned CRM, ITSM, and ERP platforms. Agents lose time to context fragmentation and policy-version uncertainty. Point assist tools lack shared governance, tenant isolation, and staged autonomy (EVID-EO-001, EVID-EO-002).

### 2.2 Portfolio Objectives

| # | Objective | Success Criteria | Status |
|---|-----------|-----------------|--------|
| O1 | Reconstruct 26-section strategic blueprint | `research/strategic-blueprint.md` complete | ✓ Done |
| O2 | Document target Google architecture mapping | `architecture/google-reference.md` complete | ✓ Done |
| O3 | Define E01–E16 module playbook | 16 chapters + manifest | ✓ Done |
| O4 | Build synthetic reference laboratory | `src/features/enterprise-operations/` operational | ✓ Done (Phase 9/9.1) |
| O5 | Establish evidence register without inflated outcomes | `results/evidence.json` with accurate classifications | ✓ Done |
| O6 | Publish pilot design (not execution) | pilot-design, pilot-gates, experimental protocol | ✓ Done |
| O7 | Professional documentation library | `documents/` with 14 deliverables | ✓ Done (Phase 9.2) |

### 2.3 Explicit Out of Scope

- Live CCAI integration, measured ROI, or corporate strategy approval.
- Executed 20–50 agent pilot (historical design parameters only — EVID-EO-006).
- Production authentication, authorization, or identity federation.
- Invented AHT/CSAT/FCR improvements or financial savings (EVID-EO-010).

---

## 3. Scope Definition

### 3.1 In-Scope Deliverables

| Category | Deliverables |
|----------|-------------|
| Research | Strategic blueprint, historical design choices, hypotheses |
| Architecture | Overview, Google reference, tenant isolation, autonomy model, data model |
| Project Management | Charter, WBS, RACI, risk register, FMEA, business case, FinOps model, change/adoption, evaluation, control plan, security/privacy, TCO sensitivity, requirements traceability |
| Processes | SIPOC, as-is/to-be, BPMN |
| Implementation | E01–E16 playbook + application code + fixtures |
| Validation | Test plan, experimental protocol, UAT acceptance, pilot gates |
| Results | Evidence register, acceptance matrices, results & limitations |
| Governance | Responsible AI, AI intake checklist |
| Documents | 14-deliverable professional library |
| Presentation | 12-slide executive narrative |
| Exports | PDF consolidations with editable markdown sources |

### 3.2 Scope Exclusions

| Exclusion | Rationale |
|-----------|-----------|
| Client CRM/ITSM connectivity | Requires production client engagement |
| Cloud deployment | TARGET mapping only; no GCP project in portfolio |
| Workforce analytics | GAP-EO-002 legal review pending |
| Budget commitment | No production sponsor |
| Multi-language corpus | Pilot design = one language |

---

## 4. Work Breakdown Structure

| WBS | Work Package | Output | Phase |
|-----|-------------|--------|-------|
| 1.0 | Research & Blueprint | strategic-blueprint.md, hypotheses, historical-design-choices.md | 9.0 |
| 2.0 | Architecture | overview, google-reference, tenant-isolation, autonomy-model, data-model | 9.0 |
| 3.0 | PM Dossier | charter, WBS, RACI, risk, FMEA, business case, FinOps, change, evaluation, control, security, TCO, RTM | 9.0 |
| 4.0 | Processes | SIPOC, BPMN, as-is/to-be | 9.0 |
| 5.0 | Playbook E01–E16 | 16 chapters + manifest | 9.0 |
| 6.0 | Validation Package | test-plan, pilot-gates, experimental-protocol, UAT | 9.0 |
| 7.0 | Evidence & Results | evidence.json, acceptance matrices, results-and-limitations | 9.0 |
| 8.0 | Reference Code | src/features/enterprise-operations (E01–E16 engines, fixtures, workbench) | 9.0–9.1 |
| 9.0 | Governance Hardening | Phase 9.1 identity, SoD, snapshot validation, defect-to-test | 9.1 |
| 10.0 | Professional Documentation Library | documents/ 14-deliverable set, PM file expansion | 9.2 |

### 4.1 Phase Completion Summary

| Phase | Focus | Status |
|-------|-------|--------|
| Phase 9.0 | Documentation + prototype build | Complete |
| Phase 9.1 | Governance hardening (GOV-CHG-016) | Complete |
| Phase 9.2 | Professional documentation library | Complete |

---

## 5. Marco 0–7 Phased Roadmap

The Marco roadmap is a **proposed historical planning construct** from the July 2026 blueprint. Dates are illustrative for storytelling; they do not represent a committed program schedule.

| Marco | Focus | Maximum Autonomy | Exit Criteria (Conceptual) |
|-------|-------|-------------------|----------------------------|
| 0 | Charter, tenancy model, risk register | — | Signed pilot scope document |
| 1 | Identity + Apigee skeleton | L0 (instrumentation) | Operators SSO; no production traffic |
| 2 | Read-only context integration | L1 | Context card < agreed latency budget |
| 3 | L1–L2 assist live on pilot queue | L1–L2 | Shadow metrics collection active |
| 4 | L3 prepare on one mutation template | L3 | Zero unsupervised writes |
| 5 | L4 approval workflow | L4 | Dual-control audit trail verified |
| 6 | Evaluation promotion | L4 (validated) | Sponsor agrees promotion criteria |
| 7 | Hardening + FinOps | L4 (steady state) | SLOs, alerting, per-tenant cost views |

**Rollback:** Downgrade max autonomy level via E16 policy flag without redeploying client SoR. Each Marco gate is a decision point, not an automatic progression.

---

## 6. Stakeholder Analysis and RACI

### 6.1 Stakeholder Map (Illustrative)

| Stakeholder | Interest | Influence | Engagement |
|-------------|----------|-----------|------------|
| Provider Operations VP | Program ownership | High | Pilot charter sponsor |
| Client IT (per tenant) | SoR API access, data governance | High | Integration negotiation |
| Integration Engineering | API product development | Medium–High | Build delivery |
| Coaches / Supervisors | Approval workflow, QA insights | Medium | Adoption, L4 approval |
| Frontline Agents | Assist UX, workflow changes | Medium | End users |
| Legal / Privacy | Logging, workforce analytics, PII | High | Compliance gates |
| Portfolio Owner | Research integrity, evidence accuracy | High (portfolio) | Governance |

### 6.2 RACI Matrix

| Activity | Provider Ops VP | Client IT | Integration Eng | Coaches | Agents | Legal | Portfolio Owner |
|----------|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Blueprint & prototype docs | C | I | C | I | I | C | **A/R** |
| Tenancy model | R | C | R | I | I | C | A |
| Apigee products (TARGET) | I | C | **R** | I | I | I | I |
| Assist UX (L1–L2) | C | I | C | **R** | C | C | I |
| L4 approval policy | C | C | I | **R** | I | C | I |
| Corpus publishing | C | **A** | I | R | I | C | I |
| Pilot design | **R** | C | C | C | I | C | A |
| Production go-live | **A** | R | R | C | I | **A** | I |

> **Note:** Client Aurora / Borealis are synthetic; RACI illustrates typical multi-client BPO governance patterns.

Full source: [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md)

---

## 7. Risk Management Summary

### 7.1 Top Risks

| ID | Risk | L | I | Mitigation |
|----|------|---|---|------------|
| R-EO-01 | Cross-tenant data leakage | M | Critical | Partition tests TISO-*; VPC-SC TARGET |
| R-EO-02 | Unsupervised generative reply to customer | M | High | Cap L2 in pilot; no L4 messaging |
| R-EO-03 | Integration over-permissioned writes | M | High | Apigee scopes; L4 only |
| R-EO-04 | Approval fatigue / rubber-stamping | M | Med | UX + sampling audits |
| R-EO-05 | Model drift breaks citations | L | Med | E13 replay gates |
| R-EO-06 | Cost overrun on CCAI/Gemini | M | Med | E15 telemetry |
| R-EO-07 | Conflicting client policy on corpus | M | Med | Client A on corpus publish |
| R-EO-08 | Inflated portfolio claims | L | High | EVID-EO-010; governance review |

Review cadence: each Marco gate.

Full register: [`../project-management/risk-register.md`](../project-management/risk-register.md)

### 7.2 FMEA Summary (Top 3 by RPN)

| ID | Failure Mode | RPN | Primary Control |
|----|-------------|-----|-----------------|
| F-EO-03 | Stale article version cited | 200 | Version metadata + QA sampling |
| F-EO-06 | Model hallucination unflagged | 140 | Grounding status blocked |
| F-EO-01 | Cross-tenant retrieval | 120 | Corpus partition + TISO tests |

Full FMEA: [`../project-management/fmea.md`](../project-management/fmea.md)

---

## 8. Quality Management Approach

### 8.1 Testing Strategy

| Layer | Method | Scope | Status |
|-------|--------|-------|--------|
| Unit | Vitest | Gateway, tenancy, approvals, KPIs, knowledge, evaluation | ✓ Implemented |
| Integration | Mock Apigee products | Record/replay JSON | ✓ Implemented |
| E2E | Playwright | Enterprise workflows, unauthorized paths | ✓ Implemented |
| Offline | Golden transcripts | Deterministic evaluation scenarios | ✓ Implemented |
| Shadow | Assist visible, no auto-send | Pilot-only (external) | ☐ Pending |
| UAT | Coach sign-off rubric | Synthetic tenant scenarios | ☐ Pending code |

### 8.2 Evidence Governance

- All claims classified in `evidence.json` using standardized categories.
- No claim may be elevated without corresponding test artifact.
- EVID-EO-010 boundary enforced across all documents.
- GOV-001 through GOV-011 compliance verified per change.

---

## 9. Change and Configuration Management

### 9.1 Change Governance

| Rule | Requirement |
|------|------------|
| GOV-001 | Every meaningful change documented in CHANGELOG.md |
| GOV-002 | Change justification (why, not just what) |
| GOV-005 | Evidence-based engineering; no assumptions |
| GOV-006 | Separate facts from hypotheses from proposals |
| GOV-010 | Verification method documented |

### 9.2 Configuration Items

| Item | Location | Control |
|------|----------|---------|
| Evidence SSOT | `results/evidence.json` | Single source; no duplicate prose |
| Module manifest | `data/module-manifest.json` | Code ↔ docs traceability |
| Test suites | `tests/features/enterprise-operations/` | CI-enforced |
| Architecture diagrams | `architecture/` | Mermaid declarative |
| PM documents | `project-management/` | Versioned in Git |

---

## 10. Communication Plan

| Audience | Artifact | Frequency | Channel |
|----------|----------|-----------|---------|
| Portfolio reviewer | CHANGELOG.md + PR description | Per change | Git / GitHub |
| Technical reader | Architecture docs + playbook | Per phase | Repository |
| Executive reader | Presentation deck + executive summary | Per phase | exports/ PDFs |
| Security reviewer | Risk + security + responsible AI | Per phase | documents/ |
| Future pilot sponsor | Full document library | On engagement | documents/README.md reading paths |

---

## 11. PM Source Documents

| Document | Location | Purpose |
|----------|----------|---------|
| Project Charter | [`../project-management/charter.md`](../project-management/charter.md) | Scope, objectives, constraints |
| WBS & Roadmap | [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md) | Work breakdown + Marco alignment |
| Stakeholders & RACI | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) | Responsibility assignment |
| Risk Register | [`../project-management/risk-register.md`](../project-management/risk-register.md) | Risk identification + mitigation |
| FMEA | [`../project-management/fmea.md`](../project-management/fmea.md) | Failure mode analysis |
| Business Case | [`../project-management/business-case.md`](../project-management/business-case.md) | Economic logic (no invented ROI) |
| FinOps Model | [`../project-management/finops-model.md`](../project-management/finops-model.md) | Cost allocation dimensions |
| TCO/ROI Sensitivity | [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) | Sensitivity analysis framework |
| Change & Adoption | [`../project-management/change-adoption.md`](../project-management/change-adoption.md) | Adoption waves + rollback |
| Evaluation Plan | [`../project-management/evaluation-plan.md`](../project-management/evaluation-plan.md) | Test layers + promotion criteria |
| Control Plan | [`../project-management/control-plan.md`](../project-management/control-plan.md) | Preventive/detective controls |
| Security & Privacy | [`../project-management/security-privacy.md`](../project-management/security-privacy.md) | Security themes + privacy |
| AI Intake | [`../project-management/ai-intake.md`](../project-management/ai-intake.md) | New use case checklist |
| Requirements Traceability | [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) | Requirement → module → verification |
