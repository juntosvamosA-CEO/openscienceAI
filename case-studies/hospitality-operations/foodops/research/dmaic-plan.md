# DMAIC Roadmap — FoodOps 365

> **Document ID:** FOPS-RES-003 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective methodology application — not a completed Six Sigma certification project.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Purpose

DMAIC (Define–Measure–Analyze–Improve–Control) provides a structured improvement framework for the FoodOps reference program. This document maps DMAIC phases to the actual work performed and explicitly notes where the methodology was applied prospectively versus where formal tollgate reviews would be required in a production Six Sigma context.

**Methodology tag:** M (Medium confidence) — applied as a structuring framework, not as a formally governed Six Sigma project with organizational sponsors, Black Belt certification, or statistical process control.

---

## Define Phase

**Objective:** Establish the problem statement, program scope, stakeholders, and success criteria.

| Activity | Artifact | Status |
|----------|----------|--------|
| Operational immersion and direct observation | [`operational-discovery.md`](operational-discovery.md) | Completed — `EVID-FOPS-006` |
| Problem statement formulation | [`../project-management/charter.md`](../project-management/charter.md) | Completed |
| Scope definition (in/out) | Charter §Scope | Completed |
| SIPOC boundary definition | [`../processes/sipoc.md`](../processes/sipoc.md) | Completed |
| Stakeholder identification (anonymized) | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) | Completed |
| Research questions formulated | [`hypotheses.md`](hypotheses.md) | Completed |

**Define gap:** No formal project sponsor tollgate review was conducted. Management expressed interest (`EVID-FOPS-012`, User-Reported) but no formal Define-phase sign-off is recorded.

---

## Measure Phase

**Objective:** Establish baseline measurements and define the metrics that will evaluate improvement.

| Activity | Artifact | Status |
|----------|----------|--------|
| Synthetic data fixtures (Seed = 42) | `src/features/hospitality/foodops/domain/seed.ts` | Completed — `EVID-HOSP-005` |
| Scenario definitions (A–F) | Acceptance test scenarios | Completed |
| Analytics metric definitions (F12) | `src/features/hospitality/foodops/application/analytics.ts` | Completed — `EVID-FOPS-010` |
| Data dictionary | [`../data/data-dictionary.md`](../data/data-dictionary.md) | Completed |
| Module manifest | [`../data/module-manifest.json`](../data/module-manifest.json) | Completed |

**Measure gap:** The Measure phase in a production DMAIC context would require baseline measurements from the actual operational environment — exception frequency, cycle times, error rates, waste quantities. These are `Pending`. The reference prototype establishes the measurement framework (what to measure and how) but not the baseline values.

---

## Analyze Phase

**Objective:** Identify root causes of operational bottlenecks and prioritize improvement opportunities.

| Activity | Artifact | Status |
|----------|----------|--------|
| Bottleneck identification (3 primary) | [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md) §2 | Completed (qualitative) |
| Exception pattern analysis | Exception types in domain model | Completed (reference design) |
| FMEA — failure mode identification | [`../project-management/fmea.md`](../project-management/fmea.md) | Completed (prospective) |
| Variance analysis framework | Analytics with honest availability | Completed (`EVID-FOPS-010`) |
| BPMN process flow analysis | [`../processes/bpmn.md`](../processes/bpmn.md) | Completed |

**Analyze gap:** Root cause analysis in the reference is based on qualitative observations and expert assessment, not statistical analysis of production data. FMEA severity and occurrence ratings are estimates.

---

## Improve Phase

**Objective:** Implement solutions that address identified root causes.

| Activity | Artifact | Status |
|----------|----------|--------|
| Domain commands with invariant enforcement | `src/features/hospitality/foodops/domain/commands.ts` | Implemented + Tested — `EVID-FOPS-007` |
| Atomic receipt posting | T03 — `EVID-FOPS-001` | Tested |
| Three-way match with approval guard | T01 — `EVID-FOPS-004` | Tested |
| Exception lifecycle (ownership, escalation) | F11 — WF08 | Tested |
| Read-only breakfast forecast | T11 — `EVID-FOPS-003` | Tested |
| UI workbench (F03–F12 E2E; F01/F02/F13/F14 present) | FoodOps Workbench | Tested (qualified E2E) — `EVID-FOPS-009` |
| Outbox pattern for notification isolation | T12 — `EVID-FOPS-005` | Tested |

**Improve gap:** Improvements are implemented in the reference prototype only. Production implementation on Microsoft Power Platform is `Pending`.

---

## Control Phase

**Objective:** Establish mechanisms to sustain improvements and prevent regression.

| Activity | Artifact | Status |
|----------|----------|--------|
| Vitest acceptance suite (T01–T12) | `tests/features/hospitality/foodops/acceptance.test.ts` | Active in CI |
| Invariant suite | `tests/features/hospitality/foodops/invariants.test.ts` | Active in CI |
| Playwright E2E suite (12 cases × 2 viewports) | `e2e/foodops-workflows.spec.ts` | Active in CI |
| Evidence schema validation | CI validation job | Active in CI |
| Privacy audit | `tests/security/privacy-audit.test.ts` | Active in CI — `EVID-HOSP-009` |
| Control plan (reference → production mapping) | [`../project-management/control-plan.md`](../project-management/control-plan.md) | Documented |
| Multi-status implementation matrix | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) | Maintained |

**Control gap:** Control mechanisms in the reference are automated test suites. Production control requires organizational process controls — SPC charts, regular audits, management reviews — that are outside the reference scope.

---

## DMAIC Maturity Summary

| Phase | Reference Maturity | Production Maturity |
|-------|-------------------|-------------------|
| Define | Completed (charter, SIPOC, stakeholders, hypotheses) | `Pending` formal sponsor approval |
| Measure | Framework established (metrics, fixtures) | `Pending` baseline measurement |
| Analyze | Qualitative analysis completed (bottlenecks, FMEA) | `Pending` statistical analysis |
| Improve | Implemented and tested in reference prototype | `Pending` production deployment |
| Control | Automated test suites in CI | `Pending` organizational process controls |

---

*Document FOPS-RES-003. Governance: GOV-004, GOV-006. DMAIC applied prospectively — not a claim of completed Six Sigma certification.*
