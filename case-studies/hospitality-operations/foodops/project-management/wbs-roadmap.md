# Scope, WBS & Implementation Roadmap — FoodOps 365

> **Document ID:** FOPS-PM-006 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective plan aligned to Phase 7 delivery waves and production gate model.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Work Breakdown Structure

### 1.1 Reference Delivery (Completed)

```
1.0 Reference Delivery
├── 1.1 Discovery & Charter
│   ├── 1.1.1 Operational immersion and direct observation (EVID-FOPS-006)
│   ├── 1.1.2 Stakeholder consultation (anonymized roles)
│   ├── 1.1.3 Problem statement formulation
│   ├── 1.1.4 Charter drafting (charter.md)
│   ├── 1.1.5 Scope definition (in/out boundaries)
│   └── 1.1.6 SIPOC boundary analysis (sipoc.md)
├── 1.2 Domain Model & Fixtures
│   ├── 1.2.1 Entity design (types.ts — ~30 entity types)
│   ├── 1.2.2 Seed data generation (PRNG Seed = 42, EVID-HOSP-005)
│   ├── 1.2.3 Module manifest definition (module-manifest.json)
│   ├── 1.2.4 Data dictionary (data-dictionary.md)
│   └── 1.2.5 Unit conversion and micro-unit conventions
├── 1.3 Core Operations (Waves A–D)
│   ├── 1.3.1 Procurement: createPurchaseOrder, submitPO, approvePO
│   ├── 1.3.2 Receiving: postGoodsReceipt (atomic, cumulative outstanding)
│   ├── 1.3.3 Stock: transferStock (paired, idempotent)
│   ├── 1.3.4 Counts: createCountSession, submitCount, approveCount
│   ├── 1.3.5 Waste: postWaste (cost attribution, evidence)
│   ├── 1.3.6 POS: applyPosSale, handleCancel, quarantineUnmapped
│   ├── 1.3.7 Invoices: threeWayMatchInvoice, approveInvoiceSimulated
│   ├── 1.3.8 Breakfast: forecastBreakfast (read-only, standards-driven)
│   ├── 1.3.9 Exceptions: createException, assignOwner, resolve, close
│   └── 1.3.10 Analytics: computeFoodOpsAnalytics (honest availability)
├── 1.4 Workbench UI (Wave E)
│   ├── 1.4.1 Module panels F01–F14 with form/table interaction
│   ├── 1.4.2 Input validation and user feedback
│   ├── 1.4.3 Role simulation (UI convenience, not security)
│   └── 1.4.4 Persistence: save/reload/import with schema validation
├── 1.5 Documentation (Wave F)
│   ├── 1.5.1 Technical playbook chapters 1–17
│   ├── 1.5.2 Executive presentation slides 1–12
│   ├── 1.5.3 Project management dossier documents
│   ├── 1.5.4 Process models (SIPOC, BPMN, as-is/to-be, exception FSM)
│   └── 1.5.5 PDF export scripts (export-foodops-pdfs.mjs)
├── 1.6 Verification (Wave G / Phase 7.1)
│   ├── 1.6.1 Acceptance tests T01–T12 (acceptance.test.ts)
│   ├── 1.6.2 Invariant suite (invariants.test.ts, EVID-FOPS-007)
│   ├── 1.6.3 Playwright E2E: 12 cases × 2 viewports (EVID-FOPS-009)
│   ├── 1.6.4 Multi-status implementation matrix
│   ├── 1.6.5 Phase 7.1 gap analysis and resolution
│   └── 1.6.6 Evidence register classification and schema validation
└── 1.7 Documentation Polish (Phase 9.2)
    ├── 1.7.1 Document library creation (documents/ directory)
    ├── 1.7.2 Existing document expansion to professional substance
    └── 1.7.3 Navigation and cross-referencing updates
```

### 1.2 Production Deployment (Prospective — All Pending)

```
2.0 Production Deployment
├── 2.1 Gate 0: Management Approval & Budget
│   ├── 2.1.1 Formal project sponsorship
│   ├── 2.1.2 Budget range approval (see TCO sensitivity)
│   └── 2.1.3 Pilot property selection
├── 2.2 Gate 1: Infrastructure Provisioning
│   ├── 2.2.1 Microsoft 365 licensing assessment
│   ├── 2.2.2 Dataverse tenant provisioning (dev/test/prod)
│   ├── 2.2.3 Entra ID configuration (users, roles, MFA)
│   └── 2.2.4 ALM: solution packaging, CI/CD, source control
├── 2.3 Gate 2–4: Integration & Build
│   ├── 2.3.1 PMS connector: cover aggregate API or webhook
│   ├── 2.3.2 POS connector: sale/cancel webhook + HMAC
│   ├── 2.3.3 Invoice OCR (optional AI Builder)
│   ├── 2.3.4 Power Apps canvas app development (F01–F14)
│   ├── 2.3.5 Power Automate flow implementation (FL-01–FL-10)
│   └── 2.3.6 Integration testing with production-like data
├── 2.4 Gate 5: Pilot Measurement
│   ├── 2.4.1 Baseline metric collection (before state)
│   ├── 2.4.2 Single-property pilot deployment (≥ 4 weeks)
│   ├── 2.4.3 Before/after comparison (exception time, stock variance)
│   ├── 2.4.4 User acceptance testing (5+ operational users)
│   └── 2.4.5 Pilot results report
└── 2.5 Gate 6: Scale Decision
    ├── 2.5.1 Pilot results evaluation (ROI, adoption, satisfaction)
    ├── 2.5.2 Multi-property readiness assessment
    └── 2.5.3 Executive go/no-go decision
```

---

## 2. Delivery Waves (Reference — Completed)

| Wave | Outcome | Modules Delivered | Status |
|------|---------|-------------------|--------|
| A | Baseline: charter, domain model, seed fixtures | Setup | Completed |
| B | Schema: entity types, storage pattern, command structure | F02 (master data foundation) | Completed |
| C | Core operations: procurement, receiving, inventory | F03, F04, F05, F06, F07 | Completed |
| D | Integration: POS, PMS, invoices, exceptions | F08, F09, F10, F11, F13 | Completed |
| E | Usable UI: module panels with forms | F01–F14 workbench | Completed |
| F | Documentation: playbook, slides, PM dossier | All documentation | Completed |
| G / 7.1 | Verification: tests, E2E, matrix, evidence | T01–T12, invariants, E2E | Completed |

---

## 3. Stage Gate Model

| Gate | Intent | Reference Status | Production Status | Decision Owner |
|------|--------|:----------------:|:-----------------:|---------------|
| 0 | Discovery / charter / management approval | Documented | `Pending` organizational approval | F&B leadership + executive sponsor |
| 1 | Master data readiness + infrastructure | Seed fixtures verified | `Pending` Dataverse provisioning | IT + portfolio engineering |
| 2 | Core stock operations functional | Domain + UI + E2E | `Pending` production deployment | Operations + IT |
| 3 | POS/exception integration functional | Domain + UI (synthetic) | `Pending` live POS connector | IT + POS vendor |
| 4 | Buying/documents functional | Domain + UI (synthetic) | `Pending` live supplier integration | Procurement + IT |
| 5 | Breakfast/reporting + pilot measurement | Domain + UI + analytics | `Pending` live PMS + measurement | F&B leadership + portfolio engineering |
| 6 | Go/no-go for scale | Reference acceptance achieved | `Pending` pilot results + executive decision | Executive sponsor |

**Single-property acceptance is required before any multi-property scale narrative.**

Gate criteria details: [`../validation/pilot-gates.md`](../validation/pilot-gates.md)  
UAT criteria: [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)

---

## 4. Dependencies

### 4.1 Reference Dependencies (Resolved)

| Dependency | Required By | Resolution |
|-----------|------------|-----------|
| TypeScript domain types stable | All commands and UI | Stable since Wave B |
| Seed fixtures deterministic | All tests and scenarios | PRNG Seed = 42 (`EVID-HOSP-005`) |
| Evidence register schema defined | Documentation and CI | Defined and CI-validated |

### 4.2 Production Dependencies (Open)

| Dependency | Required By | Status | Blocking Gate |
|-----------|------------|--------|:------------:|
| Microsoft 365 tenant license | All production work | `Pending` | 1 |
| Dataverse environment (dev/test/prod) | Data persistence | `Pending` | 1 |
| Entra ID user provisioning | Authentication | `Pending` | 1 |
| PMS vendor API documentation | Breakfast forecasting | `Pending` | 5 |
| POS vendor webhook capability | Sales/cancel integration | `Pending` | 3 |
| Organizational budget approval | Integration development | `Pending` | 0 |
| Operational baseline measurements | Pilot evaluation | `Pending` | 5 |

---

## 5. Limitations

- Reference delivery waves are retrospectively documented; they were not managed through formal wave-gate ceremonies.
- Production WBS and gates are prospective frameworks; they depend on organizational decisions not within the portfolio owner's authority.
- Timeline durations are not specified — they depend on organizational capacity and vendor engagement timelines.
- The gate model assumes sequential progression; some gates may be parallelized depending on organizational capacity.

---

*Document FOPS-PM-006. Governance: GOV-001, GOV-003.*
