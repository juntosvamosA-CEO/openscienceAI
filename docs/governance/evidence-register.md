# Evidence Register — Master Index

**Document ID:** GOV-DOC-004  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## Purpose

This master evidence register indexes all evidence claims across the OpenscienceAI portfolio. It provides a single reference point for auditing evidence quality, completeness, and classification accuracy. Detailed evidence records live within each case study's data file and documentation.

---

## Evidence Classification Reference

| Classification | Definition |
|---------------|-----------|
| `Directly Observed` | Personally witnessed in the operational environment by the portfolio owner. |
| `Implemented in Prototype` | Built into the reference prototype but not covered by an automated CI test. |
| `Tested` | Verified by automated Vitest tests that run in the CI pipeline. |
| `Proposed` | Architectural design or hypothesis; not yet implemented or verified. |
| `Pending` | Planned for verification; evidence not yet collected. |

---

## Hospitality Operations Intelligence — Evidence Register

Primary source: `src/content/caseStudiesData.ts` → `evidenceRegister` array for `id: 'hospitality-operations'`

| Evidence ID | Claim | Classification | CI Tested | Source / Verification |
|-------------|-------|---------------|-----------|----------------------|
| EVID-HOSP-001 | Nightly financial closing relied on manual spreadsheet cross-referencing across PMS, POS, and card terminal totals (time overhead and copy-paste error risk noted qualitatively; not formally measured). | `Directly Observed` | No | Direct observation of duty manager closing routines during operational immersion. |
| EVID-HOSP-002 | Integer-cent arithmetic eliminates IEEE-754 binary floating-point rounding drift in addition and subtraction within safe integer bounds. | `Tested` | Yes | `tests/hospitality/reconciliation.test.ts` |
| EVID-HOSP-003 | Deterministic breakfast rules exclude cancelled reservations and apply departure date boundaries on synthetic fixtures. | `Tested` | Yes | `tests/hospitality/breakfast.test.ts` |
| EVID-HOSP-004 | Multi-property deployment will yield measurable enterprise-wide operational labor savings. | `Proposed` | No | Hypothesis requiring verified multi-property production data; not yet measured. |
| EVID-HOSP-005 | Synthetic datasets generated with Seedable PRNG (Seed: 42) are 100% reproducible across environments. | `Tested` | Yes | `tests/hospitality/synthetic-data.test.ts` |
| EVID-HOSP-006 | KPI engine (Occupancy, ADR, RevPAR, TrevPAR) is protected against divide-by-zero NaN when total rooms or occupied rooms are zero. | `Tested` | Yes | `tests/hospitality/kpi.test.ts` |
| EVID-HOSP-007 | Governed workflow state machine correctly sequences INGESTION → VALIDATION → DISCREPANCY_CHECK → REPORT_GENERATED → PENDING_APPROVAL → APPROVED with simulated SHA-256 hash-chained audit entries. | `Tested` | Yes | `tests/hospitality/workflow.test.ts` |
| EVID-HOSP-008 | Midnight rollover in late-arrival triage is correctly handled when clock crosses 00:00. | `Tested` | Yes | `tests/hospitality/late-arrival.test.ts` |
| EVID-HOSP-009 | Zero PII, international phone numbers, or vendor proprietary brand names exist in public demonstrator fixtures. | `Tested` | Yes | `tests/security/privacy-audit.test.ts` |

---

## Portfolio-Level Governance Evidence

| Evidence ID | Claim | Classification | Verification |
|-------------|-------|---------------|--------------|
| EVID-GOV-001 | All 37 Vitest unit tests pass across 7 test files. | `Tested` | `vitest run` output: 7 files, 37 tests, 0 failures. |
| EVID-GOV-002 | Production build and strict TypeScript checks pass without errors. | `Tested` | `tsc --noEmit` clean; `vite build` clean (`385ms`). |
| EVID-GOV-003 | No real hotel names, corporate entities, or credentials are present in active source files. | `Tested` | `tests/security/privacy-audit.test.ts`; manual review of `src/content/caseStudiesData.ts` and `case-studies/hospitality-operations/`. |
| EVID-GOV-004 | Sanitized publication tree contains zero unrelated external project references, credentials, or client-identifying details. | `Tested` | Full-tree `git grep` audit and `tests/security/privacy-audit.test.ts`. |
| EVID-GOV-005 | `npm audit --audit-level=moderate` reports 0 known dependency vulnerabilities. | `Tested` | `npm audit` output: `found 0 vulnerabilities`. |

---

## Evidence Gaps and Pending Items

| Gap ID | Description | Priority | Owner |
|--------|-------------|----------|-------|
| EVID-GAP-001 | No formal DPIA (Data Protection Impact Assessment) for a production deployment scenario. | Low | Future work |
| EVID-GAP-002 | EVID-HOSP-001 (manual reconciliation observation) has no written field notes retained from the time of observation; baseline time-and-motion duration is `Pending`. | Medium | Portfolio owner |
| EVID-GAP-003 | Late arrival detection accuracy in a production environment has not been measured. | Low | Pending production data |

---

## Evidence Quality Notes

> **Epistemic Honesty Reminder (GOV-006):** Evidence in this portfolio spans multiple maturity levels. `Directly Observed` evidence reflects the portfolio owner's operational experience and is inherently subjective and non-reproducible. `Tested` evidence is the highest quality in this context — independently verifiable by running `npm test`. `Proposed` evidence represents architectural hypotheses that require future measurement to validate.

> Claims marked `Directly Observed` should be treated as qualitative supporting context, not as quantified measurements, unless numerical data was formally recorded at the time.

