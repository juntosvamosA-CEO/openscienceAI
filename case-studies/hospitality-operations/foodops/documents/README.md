# FoodOps 365 — Document Library Index

> **Document ID:** FOPS-DOC-LIB | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference documentation — not a production deployment record.

---

## Purpose

This directory provides a single navigable index to every formal deliverable in the FoodOps 365 program documentation. Documents are numbered 01–14 following a professional engineering project lifecycle. Each entry either contains substantive content directly or acts as a canonical pointer to the authoritative location within the FoodOps tree.

## Evidence SSOT

Claim prose lives exclusively in the evidence registers:

- **FoodOps claims:** [`../results/evidence.json`](../results/evidence.json) — IDs `EVID-FOPS-001` … `EVID-FOPS-011`
- **Parent hospitality claims:** [`../../results/evidence.json`](../../results/evidence.json) — IDs `EVID-HOSP-001` … `EVID-HOSP-009`

Do not duplicate claim text in documents; reference evidence IDs instead.

---

## Deliverable Map

| # | Deliverable | Path | Type |
|---|-------------|------|------|
| 01 | Executive Summary | [`01-executive-summary.md`](01-executive-summary.md) | Substantive |
| 02 | Executive Presentation Index | [`02-executive-presentation.md`](02-executive-presentation.md) | Pointer → [`../presentation/`](../presentation/) |
| 03 | Operational Research Report | [`03-operational-research-report.md`](03-operational-research-report.md) | Substantive |
| 04 | Project Charter | [`04-project-charter.md`](04-project-charter.md) | Pointer → [`../project-management/charter.md`](../project-management/charter.md) |
| 05 | Business Case | [`05-business-case.md`](05-business-case.md) | Pointer → [`../project-management/business-case.md`](../project-management/business-case.md) |
| 06 | Feasibility Study | [`06-feasibility-study.md`](06-feasibility-study.md) | Substantive |
| 07 | Architecture Blueprint | [`07-architecture-blueprint.md`](07-architecture-blueprint.md) | Pointer + synthesis → [`../architecture/`](../architecture/) |
| 08 | Implementation Playbook | [`08-implementation-playbook.md`](08-implementation-playbook.md) | Pointer → [`../implementation/playbook/`](../implementation/playbook/) |
| 09 | Project Management Plan | [`09-project-management-plan.md`](09-project-management-plan.md) | Substantive |
| 10 | Process Engineering Dossier | [`10-process-engineering-dossier.md`](10-process-engineering-dossier.md) | Substantive |
| 11 | Risk, Security & Compliance Assessment | [`11-risk-security-compliance-assessment.md`](11-risk-security-compliance-assessment.md) | Substantive |
| 12 | Financial Analysis | [`12-financial-analysis.md`](12-financial-analysis.md) | Pointer → [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) |
| 13 | Validation & Experimental Results | [`13-validation-experimental-results.md`](13-validation-experimental-results.md) | Substantive |
| 14 | References & Methodology Register | [`14-references-methodology-register.md`](14-references-methodology-register.md) | Substantive |

## Supporting Artifacts (Not Numbered)

| Artifact | Location |
|----------|----------|
| Evidence register (JSON SSOT) | [`../results/evidence.json`](../results/evidence.json) |
| Evidence index (Markdown) | [`../results/evidence-register.md`](../results/evidence-register.md) |
| Multi-status implementation matrix | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) |
| Phase 7.1 gap analysis | [`../results/phase71-gap-analysis.md`](../results/phase71-gap-analysis.md) |
| Data dictionary | [`../data/data-dictionary.md`](../data/data-dictionary.md) |
| Module manifest (JSON) | [`../data/module-manifest.json`](../data/module-manifest.json) |
| Microsoft platform mapping | [`../implementation/microsoft-mapping.md`](../implementation/microsoft-mapping.md) |
| Lessons learned | [`../project-management/lessons-learned.md`](../project-management/lessons-learned.md) |
| Deferred backlog | [`../results/backlog.md`](../results/backlog.md) |
| Sanitized PDF exports | [`../exports/`](../exports/) |

## Executable Reference

The FoodOps workbench is a browser-based React/TypeScript application running on 100% synthetic data:

```bash
npm ci && npm test -- tests/features/hospitality/foodops   # domain + invariant tests
npm run build && npm run test:e2e                            # Playwright browser E2E
npm run dev                                                  # open http://localhost:5173/#foodops
```

Source: [`src/features/hospitality/foodops/`](../../../../src/features/hospitality/foodops/)

---

*This index is maintained as part of FOPS-DOC-LIB. For governance compliance, see [GOV-001](../../../../docs/governance/governance-framework.md).*
