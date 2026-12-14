# FoodOps 365 — Validation & Experimental Results

> **Document ID:** FOPS-DOC-013 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference validation report — covers prototype testing only, not production measurement.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This document synthesizes all validation activities performed on the FoodOps 365 reference prototype: acceptance tests, invariant suites, end-to-end browser tests, evidence classification verification, and the resulting limitations. It maps each validated capability to its evidence ID and distinguishes between what has been tested and what remains `Pending` production validation.

---

## 1. Validation Strategy

The FoodOps reference prototype employs a three-tier validation approach:

| Tier | Tool | Scope | Artifact |
|------|------|-------|----------|
| **Unit / Acceptance** | Vitest | Domain command correctness, invariant enforcement, scenario execution | `tests/features/hospitality/foodops/acceptance.test.ts`, `invariants.test.ts` |
| **Browser E2E** | Playwright | Full UI workflow from form interaction through state change to persistence | `e2e/foodops-workflows.spec.ts` |
| **Evidence Schema** | Vitest | JSON schema compliance of evidence.json against defined structure | CI validation job |

### 1.1 Test Execution

```bash
npm test -- tests/features/hospitality/foodops   # Domain + invariant tests
npm run build && npm run test:e2e                 # Full browser E2E
npm test                                          # Full suite (all tests)
```

---

## 2. Acceptance Test Results (T01–T12)

These tests verify that domain commands behave correctly under both normal and failure conditions. Each test maps to a specific research hypothesis or operational requirement.

| Test ID | Description | Hypothesis | Result | Evidence |
|---------|------------|-----------|--------|----------|
| T01 | PO with 48 units; accept 42 on receipt; shortfall exception opened; finance cannot auto-approve unresolved invoice | H4: Three-way match prevents premature approval | **Passed** | `EVID-FOPS-004` |
| T02 | Idempotent replay: same key + same payload accepted; same key + different payload rejected | Idempotency invariant | **Passed** | `EVID-FOPS-007` |
| T03 | Mid-receipt failure injected after partial line processing; zero committed inventory changes | H1: Atomic commit eliminates partial corruption | **Passed** | `EVID-FOPS-001` |
| T04 | POS sale creates theoretical consumption; linked cancel reverses consumption | H2: Non-destructive reversal | **Passed** | `EVID-FOPS-002` |
| T05 | POS sale with unmapped item quarantined as exception, not silently dropped | Quarantine invariant | **Passed** | FM-09 mitigation |
| T06 | Cancellation preserves original sale's recipe version ID | Auditability of version linkage | **Passed** | `EVID-FOPS-002` |
| T07 | Paired stock transfer with quantity and authorization guards; idempotent key enforcement | Transfer invariant | **Passed** | `EVID-FOPS-007` |
| T08 | Offline physical count with conflict detection; double-approve prevention | Count integrity invariant | **Passed** | `EVID-FOPS-007` |
| T09 | Invalid supplier document attachment quarantined with DOCUMENT_ATTACHMENT_FAIL; not marked processed | Document quarantine invariant | **Passed** | `EVID-FOPS-008` |
| T10 | Cross-property operation denied when property scope mismatch | Tenant isolation invariant | **Passed** | Domain guard |
| T11 | Breakfast forecast from synthetic PMS aggregates does not post physical inventory movements | H3: Read-only forecast | **Passed** | `EVID-FOPS-003` |
| T12 | Outbox notification failure after committed domain action; inventory balances unchanged; retry affects notification only | H5: Outbox isolation | **Passed** | `EVID-FOPS-005` |

**Result: 12/12 passed.** All tests execute in CI.

---

## 3. Domain Invariant Suite Results

The invariant suite (`EVID-FOPS-007`) tests boundary conditions hardened during Phase 7.1:

| Invariant | Test Description | Result |
|-----------|-----------------|--------|
| Transfer idempotency | Duplicate transfer key rejected | **Passed** |
| Transfer quantity guard | Zero/negative quantity rejected | **Passed** |
| Cumulative goods-receipt outstanding | Receipt cannot exceed PO line remaining | **Passed** |
| Over-receive prevention | Unauthorized overage blocked | **Passed** |
| Count double-post prevention | Approved count cannot be re-approved | **Passed** |
| Versioned breakfast standards | Standards version-controlled per service date | **Passed** |
| Inbound outstanding tracking | Outstanding quantity updated after partial delivery | **Passed** |
| Null analytics safety | Returns "unavailable" when denominators missing | **Passed** |

---

## 4. End-to-End Browser Test Results

Playwright tests executed across two viewport configurations (`EVID-FOPS-009`):

| Case ID | Title | Desktop (1280x800) | Mobile (390x844) |
|---------|-------|:---:|:---:|
| SMOKE01 | Module navigation + analytics unavailable display | Passed | Passed |
| WF01 | Multi-line procurement + partial receiving + exception | Passed | Passed |
| WF02 | Inventory transfer with paired movements | Passed | Passed |
| WF03 | Physical count → manager approval → stock adjustment | Passed | Passed |
| WF04 | Waste recording with form entry | Passed | Passed |
| WF05 | POS sale and cancellation with consumption tracking | Passed | Passed |
| WF06 | Invoice three-way match → staged → finance approval | Passed | Passed |
| WF07 | Breakfast planning with configurable standards | Passed | Passed |
| WF08 | Exception lifecycle: ownership, evidence, resolution | Passed | Passed |
| WF09 | Snapshot persistence: save, reload, verify state | Passed | Passed |
| WF10 | Invalid snapshot rejection on import | Passed | Passed |
| WF11 | Breakfast cost metric correctly shows unavailable | Passed | Passed |

**Total: 12 cases x 2 viewports = 24 executions. All passed.**

CI configuration: `Playwright E2E (FoodOps)` job in `.github/workflows/ci.yml`.

---

## 5. Evidence Classification Verification

Each evidence record in [`../results/evidence.json`](../results/evidence.json) is classified using the portfolio taxonomy:

| Classification | Count | Verification |
|---------------|-------|-------------|
| Tested | 9 | `EVID-FOPS-001` through `EVID-FOPS-005`, `EVID-FOPS-007` through `EVID-FOPS-010` — all backed by automated tests in CI |
| Directly Observed | 1 | `EVID-FOPS-006` — operational immersion origin; not amenable to automated testing |
| Implemented in Prototype | 1 | `EVID-FOPS-011` — PDF export; functional but not CI-gated |

No evidence records are classified as `Proposed` within the FoodOps evidence register. The `Proposed` classification applies to production benefit hypotheses documented in the parent hospitality case study (`EVID-HOSP-004`).

---

## 6. What Has Been Validated

| Capability | Validation Method | Confidence |
|-----------|------------------|-----------|
| Domain command atomicity (receipt posting) | T03 — failure injection | High |
| Idempotency enforcement (transfer, receipt, POS) | T02, T07 — replay testing | High |
| Three-way match integrity (invoice approval gate) | T01 — shortfall + match | High |
| POS consumption reversal (cancel linkage) | T04, T06 — sale/cancel pair | High |
| Breakfast forecast isolation (no stock posting) | T11 — forecast + ledger check | High |
| Outbox pattern isolation (notification failure) | T12 — failure injection | High |
| UI operability across 14 modules | WF01–WF11 + SMOKE01 | High |
| Persistence integrity (save/reload/import) | WF09, WF10 | High |
| Analytics honest availability (n/a for missing data) | WF11 + unit tests | High |
| Privacy (zero PII in fixtures) | Automated privacy audit | High |

---

## 7. What Remains Pending (Not Validated)

| Area | Required Validation | Status | Gate |
|------|-------------------|--------|------|
| Production data volumes | Load testing with realistic transaction counts | `Pending` | Gate 2–4 |
| Live PMS integration | End-to-end cover aggregate delivery + freshness | `Pending` | Gate 5 |
| Live POS integration | Webhook event delivery + HMAC verification | `Pending` | Gate 3 |
| OCR invoice extraction | AI Builder accuracy on real supplier documents | `Pending` | Gate 4 |
| Production authorization | Entra ID + Dataverse security role enforcement | `Pending` | Gate 1 |
| Multi-user concurrency | Concurrent access to shared Dataverse state | `Pending` | Gate 2 |
| Organizational adoption | User acceptance testing with operational staff | `Pending` | Gate 5 |
| Measured operational benefit | Before/after comparison on pilot property | `Pending` | Gate 5–6 |
| Multi-property deployment | Cross-property data isolation + shared master data | `Pending` | Gate 6 |

---

## 8. Relationship to Pilot Gates

| Gate | Validation Objective | Reference Status | Production Status |
|------|---------------------|------------------|-------------------|
| Gate 0 | Discovery and charter | Documented | `Pending` organizational approval |
| Gate 1 | Master data readiness | Seed fixtures verified | `Pending` production data migration |
| Gate 2 | Core stock operations | Domain + UI + E2E verified | `Pending` Dataverse deployment |
| Gate 3 | POS and exception integration | Domain + UI verified (synthetic) | `Pending` live POS connector |
| Gate 4 | Buying and document capture | Domain + UI verified (synthetic) | `Pending` live supplier integration |
| Gate 5 | Breakfast and reporting | Domain + UI + analytics verified | `Pending` live PMS connector + measurement |
| Gate 6 | Go/no-go for scale | Reference acceptance achieved | `Pending` pilot measurement + executive decision |

Detailed gate definitions: [`../validation/pilot-gates.md`](../validation/pilot-gates.md)

---

## 9. Limitations

- All testing uses synthetic data generated by deterministic PRNG (Seed = 42). Edge cases present in production data volumes or patterns may not be covered.
- Browser E2E tests verify UI interaction paths but do not test production infrastructure (network, database, authentication).
- The reference prototype is single-writer (localStorage); concurrent access testing requires the production Dataverse environment.
- Confidence ratings are qualitative assessments based on test coverage and design review, not statistical measures.
- Production validation is entirely `Pending` and depends on organizational decisions outside the portfolio owner's authority.

---

*Document FOPS-DOC-013. Governance: GOV-005, GOV-006, GOV-010.*
