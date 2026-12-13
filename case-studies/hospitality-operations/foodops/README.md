# FoodOps 365 — F&B Operations Program

> **Classification:** Independent local synthetic reference prototype within Hospitality Operations Intelligence.  
> **Maturity:** Domain + UI implemented in reference; Vitest + Playwright verified. **Not** a live Microsoft 365 / Power Platform tenant deployment.  
> **Working name:** FoodOps 365 (publication naming approval pending).  
> **Provenance:** Reconstructed from recovered planning sources `SRC-FOPS-001` … `SRC-FOPS-004` (sanitized derivatives only).  
> **Backlog:** [`results/backlog.md`](results/backlog.md) — deferred items + production-only Pending work.

---

## Status

| Layer | Status |
|-------|--------|
| Local React/TypeScript reference workbench (`#foodops`) F01–F14 forms | Implemented in UI / Tested (E2E) |
| Domain commands, invariants, scenarios A–F, acceptance T01–T12 | Tested |
| Playbook (17 chapters) + executive slides (12) + PM dossier | Documented |
| Professional document library (14 deliverables) | Documented (Phase 9.2) |
| Microsoft tenant, live PMS/POS, bank payment, OCR | Pending production validation |

---

## Document Library

The complete FoodOps document library is organized as 14 professional deliverables:

| # | Deliverable | Path |
|---|-------------|------|
| 01 | Executive Summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) |
| 02 | Executive Presentation | [`documents/02-executive-presentation.md`](documents/02-executive-presentation.md) → [`presentation/`](presentation/) |
| 03 | Operational Research Report | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) |
| 04 | Project Charter | [`documents/04-project-charter.md`](documents/04-project-charter.md) → [`project-management/charter.md`](project-management/charter.md) |
| 05 | Business Case | [`documents/05-business-case.md`](documents/05-business-case.md) → [`project-management/business-case.md`](project-management/business-case.md) |
| 06 | Feasibility Study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) |
| 07 | Architecture Blueprint | [`documents/07-architecture-blueprint.md`](documents/07-architecture-blueprint.md) → [`architecture/`](architecture/) |
| 08 | Implementation Playbook | [`documents/08-implementation-playbook.md`](documents/08-implementation-playbook.md) → [`implementation/playbook/`](implementation/playbook/) |
| 09 | Project Management Plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) |
| 10 | Process Engineering Dossier | [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md) |
| 11 | Risk, Security & Compliance | [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md) |
| 12 | Financial Analysis | [`documents/12-financial-analysis.md`](documents/12-financial-analysis.md) → [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) |
| 13 | Validation & Results | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) |
| 14 | References & Methodology | [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md) |

Library index: [`documents/README.md`](documents/README.md)

---

## Reading Paths

| Audience | Recommended path |
|----------|-----------------|
| **Executive / sponsor** | [Executive Summary](documents/01-executive-summary.md) → [Feasibility Study](documents/06-feasibility-study.md) → [Business Case](project-management/business-case.md) → [Financial Analysis](project-management/tco-roi-sensitivity.md) |
| **Engineer / architect** | [Architecture Blueprint](documents/07-architecture-blueprint.md) → [Data Model](architecture/data-model.md) → [Implementation Playbook](implementation/playbook/) → [Validation Results](documents/13-validation-experimental-results.md) |
| **Researcher / reviewer** | [Operational Research](documents/03-operational-research-report.md) → [Process Dossier](documents/10-process-engineering-dossier.md) → [Evidence Register](results/evidence.json) → [References](documents/14-references-methodology-register.md) |
| **Project manager** | [PM Plan](documents/09-project-management-plan.md) → [Charter](project-management/charter.md) → [Risk Assessment](documents/11-risk-security-compliance-assessment.md) → [WBS](project-management/wbs-roadmap.md) |

---

## Navigate by Area

| Area | Path |
|------|------|
| Document library (14 deliverables) | [`documents/`](documents/) |
| Project management (charter, RACI, risks, FMEA, WBS, TCO, control plan, RTM) | [`project-management/`](project-management/) |
| Research / discovery (immersion, hypotheses, DMAIC) | [`research/`](research/) |
| Processes (SIPOC, BPMN, as-is/to-be, exception FSM) | [`processes/`](processes/) |
| Architecture (overview, C4, data model) | [`architecture/`](architecture/) |
| Implementation playbook (17 chapters) | [`implementation/playbook/`](implementation/playbook/) |
| Microsoft platform mapping | [`implementation/microsoft-mapping.md`](implementation/microsoft-mapping.md) |
| Data contracts (dictionary, module manifest) | [`data/`](data/) |
| Validation (test plan, E2E results, pilot gates, UAT) | [`validation/`](validation/) |
| Results (evidence, matrix, gap analysis, lessons, backlog) | [`results/`](results/) |
| Executive presentation (12 slides) | [`presentation/`](presentation/) |
| Sanitized PDF exports | [`exports/`](exports/) |

---

## Evidence Register

**Canonical SSOT:** [`results/evidence.json`](results/evidence.json) — 11 records (`EVID-FOPS-001` … `EVID-FOPS-011`).

| Classification | Count |
|:-------------:|:-----:|
| Tested | 9 |
| Directly Observed | 1 |
| Implemented in Prototype | 1 |

Evidence index: [`results/evidence-register.md`](results/evidence-register.md)

---

## Executable Reference

The FoodOps workbench is a browser-based React/TypeScript application running on 100% synthetic data:

```bash
npm ci
npm test -- tests/features/hospitality/foodops   # domain + invariant tests
npm run build && npm run test:e2e                  # Playwright browser E2E (24 executions)
npm run dev                                        # open http://localhost:5173/#foodops
```

Source code: [`src/features/hospitality/foodops/`](../../../src/features/hospitality/foodops/)

Use module forms for primary interaction (scenario runner is secondary).

---

Parent case study: [`../README.md`](../README.md)
