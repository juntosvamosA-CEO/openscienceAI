# AI-Native Enterprise Operations — Document Landing Page

> **Classification:** Independent conceptual strategic proposal (July 2026) + reference prototype on synthetic data.  
> **Not** an approved corporate strategy, production deployment, or measured savings claim.  
> **Boundary:** Provider owns the operational intelligence layer; clients retain CRM/ITSM/ERP systems of record.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json)  
> **Document library:** [`documents/`](documents/)  
> **Canonical module map:** [`data/module-manifest.json`](data/module-manifest.json) (E01–E16 below)

Understand this project on GitHub without running software.

---

## Anonymization notice

Synthetic tenants **Client Aurora** (`TEN-AURORA`) and **Client Borealis** (`TEN-BOREALIS`) only. Google Cloud product names are **TARGET architecture mappings** — not deployed or contracted components in this portfolio.

---

## Role-based reading paths

### Executives
1. [`documents/01-executive-summary.md`](documents/01-executive-summary.md)  
2. [`presentation/`](presentation/) · [`exports/`](exports/)  
3. [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md)  
4. [`project-management/business-case.md`](project-management/business-case.md)  
5. [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md)

### Engineers
1. [`research/strategic-blueprint.md`](research/strategic-blueprint.md)  
2. [`architecture/`](architecture/) · [`architecture/google-reference.md`](architecture/google-reference.md) (TARGET)  
3. [`implementation/playbook/`](implementation/playbook/)  
4. [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md)  
5. Code: `src/features/enterprise-operations/`

### Researchers
1. [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md)  
2. [`research/historical-design-choices.md`](research/historical-design-choices.md)  
3. [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md)  
4. [`results/evidence-register.md`](results/evidence-register.md)

### Project managers
1. [`project-management/charter.md`](project-management/charter.md)  
2. [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md)  
3. [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md)  
4. [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md)

Full index: [`documents/README.md`](documents/README.md).

---

## Status

| Layer | Status |
|-------|--------|
| Strategic blueprint (July 2026 reconstruction) | Documented |
| Historical vs portfolio separation | Documented |
| Domain engines / workbench E01–E16 | **Implemented / Tested** (Phase 9 / 9.1) |
| Live CRM/ITSM connectors, AHT/CSAT, ROI | **Pending** (EVID-EO-010) |
| Autonomy above L4 unsupervised execute | **Blocked** |

---

## Module map (canonical)

| Module | Workbench | Playbook |
|--------|-----------|----------|
| E01 | Command Center | [`implementation/playbook/chapter-01.md`](implementation/playbook/chapter-01.md) |
| E02 | Clients & Contracts | chapter-02 |
| E03 | Contact Center | chapter-03 |
| E04 | Agent Workspace | chapter-04 |
| E05 | Ticketing | chapter-05 |
| E06 | Knowledge | chapter-06 |
| E07 | QA Intelligence | chapter-07 |
| E08 | SLA / Capacity | chapter-08 |
| E09 | RCA | chapter-09 |
| E10 | Client Portal | chapter-10 |
| E11 | Agent Registry | chapter-11 |
| E12 | Tool Gateway | chapter-12 |
| E13 | Integrations | chapter-13 |
| E14 | Data / BI | chapter-14 |
| E15 | Security & Governance | chapter-15 |
| E16 | FinOps | chapter-16 |

---

## Optional laboratory reproduction

```bash
npm ci
npm test -- tests/features/enterprise-operations
npm run build
npm run export:enterprise-pdfs
npm run export:presentation-slides
npm run dev   # optional — #enterprise
```
