# Evidence Register — Master Index

**Document ID:** GOV-DOC-004  
**Version:** 2.3  
**Date:** 2026-12-14  
**Change Reference:** GOV-CHG-022 (Phase 11.1 evidence integrity remediation)  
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
| `User-Reported` | Stated by operators/stakeholders; not independently measured by the author. |
| `Inferred` | Logical interpretation of observations or reports; not a direct measurement. |
| `Publicly Documented` | Supported by published vendor/platform documentation. |
| `Proposed` | Architectural design or hypothesis; not yet implemented or verified. |
| `Implemented in Prototype` | Built into the reference prototype; may or may not have automated CI coverage (`testedInCi` is authoritative for CI). |
| `Tested` | Verified by automated tests (typically Vitest/Playwright) that run in CI or documented local suites. |
| `Measured` | Quantified with retained measurement protocol/results (production or authorized pilot). |
| `Not Verified` | Explicitly disclaimed / anti-claim; not to be treated as demonstrated. |

> **Note (Phase 11):** Prose gaps may still say “Pending.” Canonical JSON uses the nine-tier model in `src/types/evidence.ts`. Do not treat Markdown indexes as authoritative over `evidence.json`.

---

## Case Study Registers (Canonical JSON)

| Case Study | Canonical File | Human Index | Evidence IDs |
|------------|----------------|-------------|--------------|
| Hospitality Operations Intelligence | [`case-studies/hospitality-operations/results/evidence.json`](../../case-studies/hospitality-operations/results/evidence.json) | [evidence-register.md](../../case-studies/hospitality-operations/results/evidence-register.md) | `EVID-HOSP-001` `EVID-HOSP-002` `EVID-HOSP-003` `EVID-HOSP-004` `EVID-HOSP-005` `EVID-HOSP-006` `EVID-HOSP-007` `EVID-HOSP-008` `EVID-HOSP-009` |
| FoodOps 365 (F&B subprogram) | [`case-studies/hospitality-operations/foodops/results/evidence.json`](../../case-studies/hospitality-operations/foodops/results/evidence.json) | [evidence-register.md](../../case-studies/hospitality-operations/foodops/results/evidence-register.md) | `EVID-FOPS-001` `EVID-FOPS-002` `EVID-FOPS-003` `EVID-FOPS-004` `EVID-FOPS-005` `EVID-FOPS-006` `EVID-FOPS-007` `EVID-FOPS-008` `EVID-FOPS-009` `EVID-FOPS-010` `EVID-FOPS-011` `EVID-FOPS-012` |
| AI-Augmented Warehouse Operations | [`case-studies/warehouse-operations/results/evidence.json`](../../case-studies/warehouse-operations/results/evidence.json) | [evidence-register.md](../../case-studies/warehouse-operations/results/evidence-register.md) | `EVID-WH-001` `EVID-WH-002` `EVID-WH-003` `EVID-WH-004` `EVID-WH-005` `EVID-WH-006` `EVID-WH-007` `EVID-WH-008` `EVID-WH-009` `EVID-WH-010` `EVID-WH-011` `EVID-WH-012` `EVID-WH-013` `EVID-WH-014` `EVID-WH-015` `EVID-WH-016` |
| AI-Native Enterprise Operations | [`case-studies/enterprise-operations/results/evidence.json`](../../case-studies/enterprise-operations/results/evidence.json) | [evidence-register.md](../../case-studies/enterprise-operations/results/evidence-register.md) | `EVID-EO-001` `EVID-EO-002` `EVID-EO-003` `EVID-EO-004` `EVID-EO-005` `EVID-EO-006` `EVID-EO-007` `EVID-EO-008` `EVID-EO-009` `EVID-EO-010` `EVID-EO-011` `EVID-EO-012` `EVID-EO-013` `EVID-EO-014` `EVID-EO-015` `EVID-EO-016` `EVID-EO-017` `EVID-EO-018` `EVID-EO-019` |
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
