# FoodOps 365 — Document Landing Page

> **Classification:** Independent local synthetic reference within Hospitality Operations Intelligence.  
> **Maturity:** Domain + UI Implemented / Tested (Vitest + Playwright). **Not** a live Microsoft 365 / Power Platform tenant.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there.  
> **Document library:** [`documents/`](documents/)

This page is the GitHub entry point. You do **not** need to run the application to evaluate the program.

---

## Role-based reading paths

### Executives / sponsors
1. [`documents/01-executive-summary.md`](documents/01-executive-summary.md)  
2. [`documents/02-executive-presentation.md`](documents/02-executive-presentation.md) → [`presentation/`](presentation/) · slide PDF in [`exports/`](exports/)  
3. [`documents/05-business-case.md`](documents/05-business-case.md)  
4. [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md)  
5. [`documents/12-financial-analysis.md`](documents/12-financial-analysis.md)

### Engineers / architects
1. [`documents/07-architecture-blueprint.md`](documents/07-architecture-blueprint.md)  
2. [`documents/08-implementation-playbook.md`](documents/08-implementation-playbook.md)  
3. [`architecture/`](architecture/) · [`implementation/microsoft-mapping.md`](implementation/microsoft-mapping.md)  
4. [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md)  
5. Code: `src/features/hospitality/` (supporting laboratory)

### Researchers / open-science reviewers
1. [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md)  
2. [`research/`](research/)  
3. [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md)  
4. [`results/evidence-register.md`](results/evidence-register.md)

### Project managers
1. [`documents/04-project-charter.md`](documents/04-project-charter.md)  
2. [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md)  
3. [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md)  
4. [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md)  
5. [`project-management/`](project-management/)

---

## Professional deliverables (01–14)

See the full index: [`documents/README.md`](documents/README.md).

| # | Deliverable | Entry |
|---|-------------|-------|
| 01 | Executive Summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) |
| 02 | Executive Presentation | [`presentation/`](presentation/) |
| 03 | Operational Research Report | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) |
| 04 | Project Charter | [`project-management/charter.md`](project-management/charter.md) |
| 05 | Business Case | [`project-management/business-case.md`](project-management/business-case.md) |
| 06 | Feasibility Study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) |
| 07 | Architecture Blueprint | [`architecture/`](architecture/) |
| 08 | Implementation Playbook | [`implementation/playbook/`](implementation/playbook/) |
| 09 | Project Management Plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) |
| 10 | Process Engineering Dossier | [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md) |
| 11 | Risk / Security / Compliance | [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md) |
| 12 | Financial Analysis | [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) |
| 13 | Validation & Experimental Results | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) |
| 14 | References & Methodology | [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md) |

Sanitized PDFs: [`exports/`](exports/).

---

## Status

| Layer | Status |
|-------|--------|
| F01–F14 workbench forms | Implemented / Tested (E2E) |
| Domain invariants, scenarios A–F, T01–T12 | Tested |
| Professional document library | Phase 9.2 expansion |
| Microsoft tenant, live PMS/POS, OCR, bank payment | **Pending** |

Parent case: [`../README.md`](../README.md).

---

## Optional laboratory reproduction

```bash
npm ci
npm test -- tests/features/hospitality/foodops
npm run build
npm run test:e2e
npm run export:foodops-pdfs
npm run export:presentation-slides
npm run dev   # optional UI — open #foodops
```
