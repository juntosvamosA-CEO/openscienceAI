# FoodOps 365 — Project Management Plan

> **Document ID:** FOPS-DOC-009 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference program management documentation — covers both completed reference delivery and prospective production planning.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This project management plan defines the scope, deliverables, work breakdown structure, milestones, dependencies, stakeholder engagement model, risk management approach, acceptance criteria, and change management provisions for the FoodOps 365 program. It encompasses the completed reference prototype delivery (Phase 7 / 7.1 / 7.2 / 7.3) and the prospective production deployment pathway (Gates 0–6). The plan distinguishes between what has been delivered and what remains `Pending`.

---

## 1. Scope Definition

### 1.1 In Scope

| Area | Description | Status |
|------|------------|--------|
| F01–F14 operational modules | Full F&B recording, control, and analytics across 14 functional domains | Implemented in reference |
| Domain command layer | Atomic, idempotent command execution with invariant enforcement | Tested |
| Reference workbench UI | Form/table-based browser interface for all 14 modules | Tested (E2E) |
| Synthetic data fixtures | Deterministic PRNG (Seed = 42) datasets for all scenarios | Tested |
| Technical playbook (17 chapters) | Implementation procedures per operational domain | Documented |
| Executive presentation (12 slides) | Stakeholder communication materials | Documented |
| Project management dossier | Charter, RACI, risk register, FMEA, WBS, control plan, RTM | Documented |
| Process engineering | SIPOC, BPMN, as-is/to-be, exception FSM | Documented |
| Evidence register | Claim-by-claim classification with CI verification | Maintained |

### 1.2 Out of Scope

- Guest invoice requests, parking, housekeeping operations.
- Live bank payment or AP system payment execution.
- Live Microsoft 365 / Dataverse tenant deployment.
- Real PMS/POS/OCR integrations with commercial systems.
- Production security (Entra ID, Dataverse security roles).
- Measured operational benefits or financial savings.

### 1.3 Scope Change Control

Changes to the reference scope require:
1. Documentation of the change request (what, why, impact).
2. Impact assessment on existing tests, evidence classifications, and documentation.
3. Update to the evidence register if claim classifications change.
4. CHANGELOG.md entry per GOV-001.

Production scope changes require organizational authority not held by the portfolio owner.

---

## 2. Work Breakdown Structure

The WBS follows the phase structure established in the reference delivery, extended to production gates.

### 2.1 Reference Delivery WBS (Completed)

```
1.0 Reference Delivery
├── 1.1 Discovery & Charter
│   ├── 1.1.1 Operational immersion and observation
│   ├── 1.1.2 Stakeholder consultation
│   ├── 1.1.3 Problem statement formulation
│   ├── 1.1.4 Charter drafting
│   └── 1.1.5 Scope definition and exclusions
├── 1.2 Domain Model & Fixtures
│   ├── 1.2.1 Entity design (types.ts)
│   ├── 1.2.2 Seed data generation (PRNG Seed = 42)
│   ├── 1.2.3 Module manifest definition
│   └── 1.2.4 Data dictionary
├── 1.3 Core Operations (Waves A–D)
│   ├── 1.3.1 Procurement commands (create/submit/approve PO)
│   ├── 1.3.2 Goods receipt (atomic, cumulative outstanding)
│   ├── 1.3.3 Stock transfer (paired, idempotent)
│   ├── 1.3.4 Physical count (session, offline, once-approve)
│   ├── 1.3.5 Waste recording (cost, evidence)
│   ├── 1.3.6 POS event processing (sale, cancel, quarantine)
│   ├── 1.3.7 Invoice capture and three-way match
│   ├── 1.3.8 Breakfast forecast (standards, PMS aggregates)
│   ├── 1.3.9 Exception lifecycle (ownership, escalation)
│   └── 1.3.10 Analytics (honest availability)
├── 1.4 Workbench UI (Wave E)
│   ├── 1.4.1 Module panels F01–F14
│   ├── 1.4.2 Form validation and feedback
│   ├── 1.4.3 Role simulation
│   └── 1.4.4 Persistence (save/reload/import)
├── 1.5 Documentation (Wave F)
│   ├── 1.5.1 Playbook chapters 1–17
│   ├── 1.5.2 Executive slides 1–12
│   ├── 1.5.3 PM dossier documents
│   ├── 1.5.4 Process models (SIPOC, BPMN)
│   └── 1.5.5 PDF export scripts
├── 1.6 Verification (Wave G / 7.1)
│   ├── 1.6.1 Acceptance tests T01–T12
│   ├── 1.6.2 Invariant suite
│   ├── 1.6.3 Playwright E2E suite
│   ├── 1.6.4 Multi-status implementation matrix
│   ├── 1.6.5 Phase 7.1 gap analysis and resolution
│   └── 1.6.6 Evidence register classification
└── 1.7 Documentation Polish (Phase 9.2)
    ├── 1.7.1 Document library creation (this document set)
    ├── 1.7.2 Existing document expansion
    └── 1.7.3 Navigation and cross-referencing
```

### 2.2 Production Deployment WBS (Prospective)

```
2.0 Production Deployment (Pending)
├── 2.1 Gate 0: Management Approval
│   ├── 2.1.1 Formal project sponsorship
│   ├── 2.1.2 Budget allocation
│   └── 2.1.3 Pilot property selection
├── 2.2 Gate 1: Infrastructure
│   ├── 2.2.1 Microsoft 365 licensing assessment
│   ├── 2.2.2 Dataverse tenant provisioning
│   ├── 2.2.3 Entra ID configuration
│   └── 2.2.4 Development/staging/production ALM
├── 2.3 Gate 2–4: Integration & Build
│   ├── 2.3.1 PMS connector development
│   ├── 2.3.2 POS webhook integration
│   ├── 2.3.3 Invoice OCR (optional)
│   ├── 2.3.4 Power Apps canvas app development
│   └── 2.3.5 Power Automate flow implementation
├── 2.4 Gate 5: Pilot Measurement
│   ├── 2.4.1 Baseline metric collection
│   ├── 2.4.2 Single-property pilot deployment
│   ├── 2.4.3 Before/after comparison
│   └── 2.4.4 User acceptance testing
└── 2.5 Gate 6: Scale Decision
    ├── 2.5.1 Pilot results evaluation
    ├── 2.5.2 Multi-property readiness assessment
    └── 2.5.3 Executive go/no-go decision
```

Detailed WBS and roadmap: [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md)

---

## 3. Milestones

| Milestone | Description | Status |
|-----------|------------|--------|
| M1 — Discovery complete | Operational immersion, stakeholder consultation, charter | Achieved |
| M2 — Domain model baselined | Entities, commands, seed fixtures | Achieved |
| M3 — Core operations implemented | F01–F14 domain commands functional | Achieved |
| M4 — UI workbench operable | All 14 module panels with form-driven interaction | Achieved |
| M5 — Documentation complete | Playbook, slides, PM dossier, process models | Achieved |
| M6 — Verification complete | T01–T12 + invariants + E2E green; evidence classified | Achieved |
| M7 — Document library published | Phase 9.2 professional documentation | In progress |
| M8 — Pilot infrastructure provisioned | Dataverse tenant, Entra ID, ALM | `Pending` |
| M9 — Integration operational | At least one PMS + POS connector live | `Pending` |
| M10 — Pilot measurement complete | Before/after metrics at single property | `Pending` |
| M11 — Scale decision | Executive go/no-go for multi-property | `Pending` |

---

## 4. Dependencies

### 4.1 Internal Dependencies

| Dependency | Required by | Status |
|-----------|------------|--------|
| Domain model stability | All UI modules and tests | Stable |
| Seed data fixtures | All scenarios and E2E tests | Stable |
| Evidence register | All documentation and claims | Maintained |

### 4.2 External Dependencies (Production)

| Dependency | Required by | Status | Owner |
|-----------|------------|--------|-------|
| Microsoft 365 tenant | Gate 1 | `Pending` | Organizational IT |
| Power Platform licensing | Gate 1 | `Pending` | Organizational procurement |
| PMS vendor API documentation | Gate 2–4 | `Pending` | PMS vendor |
| POS vendor webhook capability | Gate 2–4 | `Pending` | POS vendor |
| Management budget approval | Gate 0 | `Pending` | F&B leadership / executive sponsor |

---

## 5. Stakeholder Engagement

Detailed stakeholder register and RACI matrix: [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md)

### 5.1 Key Stakeholder Groups

| Stakeholder | Interest | Engagement Level |
|-------------|---------|-----------------|
| Property F&B leadership | Operational control, cost visibility | Pilot sponsor (Pending confirmation) |
| Procurement team | Order accuracy, supplier management | Process owner for F03–F04, F09 |
| Finance / AP | Invoice accuracy, approval controls | Control owner for F09, F14 |
| Front office / breakfast team | Cover accuracy, preparation planning | Data consumer for F10 |
| IT / platform team | Integration, security, infrastructure | Production blocker owner |
| Portfolio engineering | Reference fidelity, evidence integrity | Reference delivery |

### 5.2 Communication Plan

| Audience | Frequency | Medium | Content |
|----------|-----------|--------|---------|
| Executive sponsor | Monthly (pilot phase) | Presentation | Progress, risks, go/no-go inputs |
| Operational leads | Bi-weekly (pilot phase) | Working session | Module adoption, feedback, issues |
| IT team | As needed | Technical review | Integration, security, infrastructure |
| Portfolio stakeholders | Per release | Documentation | Evidence register, validation results |

---

## 6. Risk Management

Risk register: [`../project-management/risk-register.md`](../project-management/risk-register.md)  
FMEA: [`../project-management/fmea.md`](../project-management/fmea.md)  
Consolidated assessment: [`11-risk-security-compliance-assessment.md`](11-risk-security-compliance-assessment.md)

### 6.1 Top Risks

| ID | Risk | Response Strategy |
|----|------|------------------|
| R1 | Reference mistaken for production | Banners, evidence classification, documentation |
| R3 | Integration assumptions incorrect | Mark all integrations Pending; no live endpoints |
| R6 | Pilot fails to demonstrate measurable benefit | Define measurable success criteria before pilot |
| R7 | Licensing cost exceeds organizational appetite | Conduct TCO analysis with actual pricing before commitment |

---

## 7. Acceptance Criteria

### 7.1 Reference Acceptance (Achieved)

- [ ] F01–F14 modules operable via forms (not dependent on scenario buttons).
- [ ] Acceptance tests T01–T12 green.
- [ ] Invariant suite green.
- [ ] Playwright E2E suite passing (desktop + mobile).
- [ ] Evidence register claims correctly classified.
- [ ] Production gates explicitly marked `Pending`.

All criteria satisfied as of Phase 7.3 baseline acceptance.

### 7.2 Pilot Acceptance (Prospective)

- [ ] Single property operational for ≥ 4 weeks on production data.
- [ ] At least F03 (procurement), F04 (receiving), F10 (breakfast) active.
- [ ] Measured baseline vs. pilot exception detection time comparison.
- [ ] User satisfaction survey completed (minimum 5 operational users).
- [ ] No critical unresolved exceptions blocking daily operations.

### 7.3 Scale Acceptance (Prospective)

- [ ] Pilot results reviewed and approved by executive sponsor.
- [ ] Multi-property deployment plan with rollback procedure.
- [ ] IT security review of production Dataverse configuration.
- [ ] Measured financial analysis (actual TCO vs. measured benefits).

---

## 8. Change Management

### 8.1 Reference Changes

All changes to the reference prototype and documentation follow the governance framework:
- GOV-001: CHANGELOG.md entry for every meaningful change.
- GOV-002: Justification documented (why, not just what).
- GOV-010: Verification method documented (tests run, tools used).

### 8.2 Production Changes

Production change management requires organizational processes beyond the portfolio scope:
- Change advisory board approval (organizational IT governance).
- Dataverse solution ALM (dev → test → production promotion).
- Rollback procedures for each deployment wave.
- User communication and training for process changes.

---

## 9. Limitations

- This plan covers reference delivery (completed) and prospective production deployment (Pending). The production sections are planning frameworks, not confirmed commitments.
- Stakeholder engagement levels are proposed, not organizationally confirmed.
- Milestone dates for production deployment are not set — they depend on organizational decisions outside the portfolio owner's authority.
- Risk ratings are expert estimates within the reference context.

---

*Document FOPS-DOC-009. Governance: GOV-001, GOV-003, GOV-007, GOV-009.*
