# Evidence Register — Master Index

**Document ID:** GOV-DOC-004  
**Version:** 2.1  
**Date:** 2026-12-13  
**Change Reference:** GOV-CHG-007 (Phase 6.2 evidence index completeness)  
**Status:** Active

---

## Purpose

This master index lists every evidence ID in the OpenscienceAI portfolio and points to its **canonical** register. Claim wording is **not** duplicated here.

Runtime validation and UI consumption: `src/content/evidenceCatalog.ts` + `src/lib/evidenceValidation.ts`.

---

## Evidence Classification Reference

| Classification | Definition |
|---------------|-----------|
| `Directly Observed` | Personally witnessed in the operational environment by the portfolio owner. |
| `Implemented in Prototype` | Built into the reference prototype but not covered by an automated CI test. |
| `Tested` | Verified by automated Vitest tests that run in the CI pipeline. |
| `Proposed` | Architectural design or hypothesis; not yet implemented or verified. |
| `Pending` | Planned for verification; evidence not yet collected. |
| `Publicly Documented` | Supported by published vendor/platform documentation. |

---

## Case Study Registers (Canonical JSON)

| Case Study | Canonical File | Human Index | Evidence IDs |
|------------|----------------|-------------|--------------|
| Hospitality Operations Intelligence | [`case-studies/hospitality-operations/results/evidence.json`](../../case-studies/hospitality-operations/results/evidence.json) | [evidence-register.md](../../case-studies/hospitality-operations/results/evidence-register.md) | `EVID-HOSP-001` `EVID-HOSP-002` `EVID-HOSP-003` `EVID-HOSP-004` `EVID-HOSP-005` `EVID-HOSP-006` `EVID-HOSP-007` `EVID-HOSP-008` `EVID-HOSP-009` |
| FoodOps 365 (F&B subprogram) | [`case-studies/hospitality-operations/foodops/results/evidence.json`](../../case-studies/hospitality-operations/foodops/results/evidence.json) | [evidence-register.md](../../case-studies/hospitality-operations/foodops/results/evidence-register.md) | `EVID-FOPS-001` `EVID-FOPS-002` `EVID-FOPS-003` `EVID-FOPS-004` `EVID-FOPS-005` `EVID-FOPS-006` `EVID-FOPS-007` `EVID-FOPS-008` `EVID-FOPS-009` `EVID-FOPS-010` `EVID-FOPS-011` |
| Digital Business Operations Hub | [`case-studies/digital-business-hub/results/evidence.json`](../../case-studies/digital-business-hub/results/evidence.json) | [evidence-register.md](../../case-studies/digital-business-hub/results/evidence-register.md) | `EVID-HUB-001` `EVID-HUB-002` `EVID-HUB-003` `EVID-HUB-004` `EVID-HUB-005` `EVID-HUB-006` `EVID-HUB-007` `EVID-HUB-008` `EVID-HUB-009` `EVID-HUB-010` `EVID-HUB-011` `EVID-HUB-012` |

---

## Portfolio-Level Governance Evidence

Canonical file: [`portfolio-evidence.json`](./portfolio-evidence.json)

| Evidence ID | Classification | CI Gate |
|-------------|---------------|---------|
| `EVID-GOV-001` | Tested | `npm test` |
| `EVID-GOV-002` | Tested | `tsc` + `npm run build` |
| `EVID-GOV-003` | Tested | privacy-audit tests |
| `EVID-GOV-004` | Tested | tracked-tree / privacy review |
| `EVID-GOV-005` | Tested | `npm audit` in CI |

---

## Evidence Gaps

Canonical gap records live in [`portfolio-evidence.json`](./portfolio-evidence.json) (`gaps` array):

| Gap ID | Priority | Owner |
|--------|----------|-------|
| `EVID-GAP-001` | Low | Future work |
| `EVID-GAP-002` | Medium | Portfolio owner |
| `EVID-GAP-003` | Low | Pending production data |

---

## Evidence Quality Notes

> **Epistemic Honesty Reminder (GOV-006):** Evidence spans multiple maturity levels. `Directly Observed` evidence is qualitative and non-reproducible. `Tested` evidence is independently verifiable by running `npm test`. `Proposed` evidence requires future measurement.

> Do not hardcode transient test counts in narrative docs; re-run verification commands for current totals.
