# Project Management Plan — AI-Augmented Warehouse Operations

> **WH-DOC-009** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Project Overview

| Field | Value |
|-------|-------|
| Project name | AI-Augmented Warehouse Operations |
| Type | Independent field-based engineering concept within the OpenscienceAI portfolio |
| Sponsor (portfolio) | OpenscienceAI portfolio owner |
| Production sponsor | **Not established** — required for Phase 7 (EVID-WH-010) |
| Facility context | Highly automated European e-commerce fulfillment environment (anonymized) |
| Immersion anchor | August 2026 operational immersion |
| Charter | [`../project-management/charter.md`](../project-management/charter.md) |

### 1.1 Objectives

| # | Objective | Success criteria | Status |
|---|-----------|-----------------|--------|
| O1 | Document sanitized field blueprint | 18-section blueprint + evidence register | Complete |
| O2 | Implement testable synthetic laboratory | W01–W12 + Vitest/E2E green | Complete |
| O3 | Demonstrate constrained slotting & simulation | EVID-WH-004, EVID-WH-005 | Complete |
| O4 | Govern autonomy & worker analytics | L3 cap, W06 disclaimers | Complete |
| O5 | Prepare pilot **design** (not execution) | Pilot gates documented | Complete |

### 1.2 Out of Scope

- Live WMS/WES/WCS integration or data access
- Measured ROI, payback, or realized financial benefits (EVID-WH-010)
- Management sign-off for production deployment
- Individual worker performance tracking in production (GAP-WH-003)

---

## 2. Scope Definition

### 2.1 Work Breakdown Structure (WBS)

Full WBS: [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md)

| Phase | WBS IDs | Work packages | Tag | Status |
|-------|---------|---------------|-----|--------|
| **0 — Charter & evidence** | 0.1–0.3 | Charter, anonymization, evidence taxonomy; field blueprint 18 sections; observation agenda | H+M | Done |
| **1 — Domain model** | 1.1–1.3 | Domain types, geometry, constraints; inventory conservation invariants; seeded synthetic facility | N | Done / Tested |
| **2 — Storage intelligence** | 2.1–2.3 | Zone occupancy summaries (W03); constrained slotting rank (W04); storage maturity L0–L4 doc | N | Done / Tested |
| **3 — Control & exceptions** | 3.1–3.2 | Control room snapshot KPIs (W01); exception lifecycle (W07) | N | Done / Tested |
| **4 — Productivity & picking** | 4.1–4.2 | Productivity context model (W06); picking diagnostics framing (W05) | N | Done / Implemented |
| **5 — Simulation & BI** | 5.1–5.3 | Simulation arms A–D (W08); capacity forecast (W09); sensitivity scenarios (W10) | N | Done / Tested |
| **6 — Governance & knowledge** | 6.1–6.3 | Knowledge assistant corpus (W11); governance & autonomy cap (W12); playbook + validation docs | M+N | Done / Tested |
| **7 — Field pilot** | 7.1–7.3 | Authorized baseline measurement; shadow-mode pilot; production integration design | M | **Pending** sponsor |

### 2.2 Phase Dependencies

```mermaid
flowchart LR
  P0[Phase 0 — Docs] --> P1[Phase 1 — Model]
  P1 --> P2[Phase 2 — Storage]
  P2 --> P3[Phase 3 — Control/Exception]
  P3 --> P4[Phase 4 — Productivity/Pick]
  P4 --> P5[Phase 5 — Sim/Forecast/BI]
  P5 --> P6[Phase 6 — Governance]
  P6 --> P7[Phase 7 — Field pilot]
```

---

## 3. Milestones

| Milestone | Description | Target | Actual |
|-----------|-------------|--------|--------|
| M0 | Documentation skeleton complete | Q4 2026 | Complete |
| M1 | Vitest warehouse suite green | Q4 2026 | Complete |
| M2 | E2E workbench operable | Q4 2026 | Per CI |
| M3 | Professional document library published (Phase 9.2) | Q4 2026 | This deliverable |
| M4 | Pilot sponsor engagement | TBD | **Blocked** — requires external champion |
| M5 | Authorized baseline measurement | TBD | **Blocked** — GAP-WH-001 |
| M6 | Shadow-mode pilot start | TBD | **Blocked** — PG-2 |

---

## 4. Stakeholders and RACI

Full RACI: [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md)

### 4.1 Stakeholder Register (Generic Roles — Anonymized)

| Stakeholder | Interest | Communication |
|-------------|----------|---------------|
| Floor operators (stow/pick) | Clear tasks, fair metrics | Per shift (production) |
| Team leaders | Throughput, exceptions | Daily |
| Problem solvers | Short picks, inventory fixes | Exception-driven |
| Control room | Zone health, pacing | Continuous |
| Industrial engineering | Methods, standards | Weekly |
| IT / WMS team | Integration, data | Sprint-based |
| Legal / HR / privacy | Worker data, DPIA | Gate-based |
| Portfolio owner | Evidence accuracy, publication | Ad hoc |

### 4.2 RACI Matrix — Portfolio Reference Prototype

| Activity | Ops Mgmt | IE | IT | Control room | Portfolio | Legal/HR |
|----------|----------|----|----|--------------|-----------|----------|
| Field blueprint (sanitized) | C | C | I | C | **R/A** | I |
| Synthetic W01–W12 build | I | C | C | I | **R/A** | I |
| Evidence register | I | I | I | I | **R/A** | C |
| Pilot design doc | A | R | C | C | C | C |
| Authorized production pilot | **A** | R | R | C | I | **A** |
| Worker productivity analytics | I | C | R | I | C | **A** |
| Autonomy above L3 | **A** | C | R | C | C | **A** |

R = Responsible · A = Accountable · C = Consulted · I = Informed

---

## 5. Risk Management

Full register: [`../project-management/risk-register.md`](../project-management/risk-register.md)

### 5.1 Top Risks

| ID | Risk | L | I | Mitigation | Owner |
|----|------|---|---|-----------|-------|
| R-01 | Evidence over-claim (prototype as production) | Med | High | Acceptance matrix; EVID-WH-010 | Portfolio |
| R-03 | Worker analytics without DPIA | Med | High | GAP-WH-003; block production W06 IDs | Legal/HR |
| R-04 | Integration touches safety systems | Low | Critical | No PLC path; L5 blocked | Engineering |
| R-05 | Pilot denied — no baseline data | Med | Med | Observation agenda O-1 | Sponsor |
| R-06 | WMS team unavailable for GAP-WH-002 | Med | Med | Synthetic-only diagnostics | IT |

### 5.2 Risk Response Strategies

| Strategy | Risks |
|----------|-------|
| Avoid | R-04 (no industrial control) |
| Mitigate | R-01, R-03, R-07 (target culture), R-10 (credential leak) |
| Transfer | R-05 (sponsor authorization) |
| Accept | R-08 (simulation miscalibration — until field data) |

### 5.3 FMEA Integration

The FMEA ([`../project-management/fmea.md`](../project-management/fmea.md)) identifies ten failure modes for storage decisions and governance. Highest RPN items:

| ID | Failure mode | RPN | Priority action |
|----|-------------|-----|-----------------|
| F-04 | Individual performance ranking → HR harm | 120 | DPIA before production |
| F-05 | Stale occupancy data → bad rank list | 120 | Pilot shadow mode |
| F-07 | Congestion ignored → aisle gridlock | 72 | W08 arm D validation |
| F-01 | Recommend infeasible location → mis-slot | 64 | Keep constraint tests in CI |

---

## 6. Acceptance Criteria

Full matrix: [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)

### 6.1 Portfolio Acceptance (Met)

| Criterion | Verification |
|-----------|-------------|
| All Vitest warehouse suites pass | `npm test -- tests/features/warehouse` |
| E2E workbench operable | `npm run test:e2e` |
| Evidence register accurate (no inflated claims) | Editorial review of evidence.json |
| Anonymization maintained | No real names, addresses, endpoints |
| Governance cap L3 enforced | EVID-WH-006 |

### 6.2 Production Acceptance (Not Met — Pending)

| Criterion | Dependency |
|-----------|-----------|
| Authorized baseline measurement complete | GAP-WH-001 |
| Legal / DPIA approval for worker analytics | GAP-WH-003 |
| WMS event bridge functional | GAP-WH-002 |
| Shadow-mode non-inferiority demonstrated | PG-4 |
| Sponsor sign-off | Phase 7 WBS |

---

## 7. Change Management

### 7.1 Change Control Process

| Step | Action | Authority |
|------|--------|-----------|
| 1 | Identify change need (bug, evidence correction, scope addition) | Any contributor |
| 2 | Assess impact (scope, risk, evidence classification) | Portfolio owner |
| 3 | Document in CHANGELOG.md with GOV-001 reference | Implementer |
| 4 | Verify tests pass (`npm test`, `npm run build`) | CI / implementer |
| 5 | Review evidence.json if claims affected | Portfolio owner |
| 6 | Merge | Portfolio owner |

### 7.2 Governance Compliance (GOV-001 to GOV-011)

Every change must satisfy the governance framework. Key requirements for this case study:

| GOV | Requirement | Implementation |
|-----|-------------|----------------|
| GOV-001 | Change traceability | CHANGELOG.md + commit reference |
| GOV-005 | Evidence-based engineering | Claims in evidence.json with classification |
| GOV-006 | Scientific transparency | OBSERVED/REPORTED/TO VALIDATE/Tested taxonomy |
| GOV-009 | Security and confidentiality | No real identifiers; CI scans |
| GOV-010 | Verification and validation | Vitest + E2E + evidence review |
| GOV-011 | Operational immersion | Immersion origins documented; prototype vs production distinguished |

### 7.3 Requirements Traceability

[`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) maps objectives O1–O5 through requirements to test artifacts.

---

## 8. Quality Management

### 8.1 Quality Assurance

| Activity | Tool | Frequency |
|----------|------|-----------|
| Unit tests (domain invariants) | Vitest | Per PR |
| Acceptance tests (phase 8.1, 8.2) | Vitest | Per PR |
| E2E tests (workbench workflows) | Playwright | Per PR / nightly |
| TypeScript compilation | `npm run build` | Per PR |
| Evidence classification audit | Manual review | Per evidence.json edit |

### 8.2 Control Plan (PDCA)

[`../project-management/control-plan.md`](../project-management/control-plan.md) defines the Plan-Do-Check-Act cycle for domain correctness, evidence honesty, autonomy boundaries, and UX transparency.

---

## 9. Communication Plan

| Audience | Channel | Frequency | Content |
|----------|---------|-----------|---------|
| Portfolio reviewers | Document library (this) | Per release | Full deliverable set |
| Technical reviewers | Source code + test suites | Per PR | Implementation details |
| Prospective sponsor | Executive summary + feasibility study | On engagement | Decision structure |
| Legal / HR | Risk & compliance assessment | Gate-based | GAP-WH-003 scope |

---

## 10. Document References

| Artifact | Path |
|----------|------|
| Project charter | [`../project-management/charter.md`](../project-management/charter.md) |
| WBS & roadmap | [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md) |
| Stakeholders & RACI | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) |
| Risk register | [`../project-management/risk-register.md`](../project-management/risk-register.md) |
| FMEA | [`../project-management/fmea.md`](../project-management/fmea.md) |
| Control plan | [`../project-management/control-plan.md`](../project-management/control-plan.md) |
| Requirements traceability | [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) |
| Acceptance matrix | [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md) |
| Business case | [`../project-management/business-case.md`](../project-management/business-case.md) |
| TCO sensitivity | [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) |
