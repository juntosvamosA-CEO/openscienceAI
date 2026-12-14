# F&B Operations Intelligence

> **Public name:** F&B Operations Intelligence.  
> **Technical identifiers:** FoodOps, `foodops` paths, and `EVID-FOPS-*` (unchanged).  
> **Classification:** Independent local synthetic reference prototype within Hospitality Operations Intelligence.  
> **Maturity:** Domain logic and workbench implemented in the reference laboratory; Vitest and Playwright cover the synthetic workflows. **Not** a live Microsoft 365 or Power Platform tenant deployment.  
> **Provenance:** Reconstructed from recovered planning sources `SRC-FOPS-001` … `SRC-FOPS-004` (sanitized derivatives only).  
> **Backlog:** [`results/backlog.md`](results/backlog.md) — deferred items and production-only Pending work.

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

Fourteen professional deliverables. Markdown is canonical; PDFs are sanitized publication derivatives ([`exports/`](exports/)).

| # | Deliverable | Read online | PDF |
|---|-------------|-----------------|-----|
| 01 | Executive summary | [Markdown](documents/01-executive-summary.md) | [PDF](exports/FoodOps-Executive-Summary.pdf) |
| 02 | Executive presentation | [Markdown](documents/02-executive-presentation.md) | [Slides](exports/FoodOps-Executive-Presentation-Slides.pdf) · [Bound](exports/FoodOps-Executive-Presentation.pdf) |
| 03 | Operational research | [Markdown](documents/03-operational-research-report.md) | [PDF](exports/FoodOps-Operational-Research-Report.pdf) |
| 04 | Project charter | [Markdown](documents/04-project-charter.md) | In the [PM dossier](exports/FoodOps-Project-Management-Dossier.pdf) |
| 05 | Business case | [Markdown](documents/05-business-case.md) | [PDF](exports/FoodOps-Business-Case.pdf) |
| 06 | Feasibility study | [Markdown](documents/06-feasibility-study.md) | [PDF](exports/FoodOps-Feasibility-Study.pdf) |
| 07 | Architecture blueprint | [Markdown](documents/07-architecture-blueprint.md) | No separate PDF |
| 08 | Implementation playbook | [Markdown](documents/08-implementation-playbook.md) | [PDF](exports/FoodOps-Technical-Implementation-Playbook.pdf) |
| 09 | Project management plan | [Markdown](documents/09-project-management-plan.md) | [PDF](exports/FoodOps-Project-Management-Plan.pdf) |
| 10 | Process engineering dossier | [Markdown](documents/10-process-engineering-dossier.md) | No separate PDF |
| 11 | Risk, security and compliance | [Markdown](documents/11-risk-security-compliance-assessment.md) | [PDF](exports/FoodOps-Risk-Security-Compliance.pdf) |
| 12 | Financial analysis | [Markdown](documents/12-financial-analysis.md) | [PDF](exports/FoodOps-Financial-Analysis.pdf) |
| 13 | Validation report | [Markdown](documents/13-validation-experimental-results.md) | [PDF](exports/FoodOps-Validation-Experimental-Results.pdf) |
| 14 | References and methodology | [Markdown](documents/14-references-methodology-register.md) | No separate PDF |

Full 01–14 index: [`documents/README.md`](documents/README.md) · Export index: [`exports/README.md`](exports/README.md)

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

**Canonical SSOT:** [`results/evidence.json`](results/evidence.json) — 12 records (`EVID-FOPS-001` … `EVID-FOPS-012`).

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
