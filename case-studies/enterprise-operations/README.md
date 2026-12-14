# AI-Native Enterprise Operations — Case Study Documentation

> **Classification:** Independent conceptual strategic proposal (July 2026) within the OpenscienceAI portfolio, plus a **reference prototype** on synthetic data. **Not** an approved corporate strategy, production deployment, or measured savings claim.  
> **Boundary:** The **provider** owns the operational intelligence layer; each **client** retains CRM, ITSM, ERP, and related systems of record.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there.

## Anonymization Notice

Synthetic tenants **Client Aurora** (`TEN-AURORA`) and **Client Borealis** (`TEN-BOREALIS`) illustrate multi-tenant boundaries. This repository **does not** name employers, real BPO clients, vendor tenants, or proprietary integration endpoints. Google Cloud product names appear as **target architecture mappings** only — not as deployed or contracted components in this portfolio.

---

## Status

| Layer | Status | Notes |
|-------|--------|-------|
| Strategic blueprint (July 2026 reconstruction) | Documented | Sections 1–26 in [`research/strategic-blueprint.md`](research/strategic-blueprint.md) |
| Historical vs portfolio separation | Documented | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Target Google reference architecture | Documented | [`architecture/google-reference.md`](architecture/google-reference.md) — **not deployed** |
| Domain engines / workbench E01–E16 | **Implemented in Prototype / Tested** | `src/features/enterprise-operations` + Vitest + Playwright |
| Professional documentation library | **Complete** | [`documents/`](documents/) — 14 deliverables (Phase 9.2) |
| Live CRM/ITSM connectors, AHT/CSAT deltas, ROI | **Pending** | EVID-EO-010; no invented outcomes |
| Autonomy above L4 unsupervised execute | **Blocked** | L4 requires explicit human approval in blueprint and gateway |

---

## Reading Paths by Role

### Executive / Operations VP
1. [Executive Summary](documents/01-executive-summary.md) — strategic thesis and portfolio boundary
2. [Feasibility Study](documents/06-feasibility-study.md) — go/no-go framing and cost drivers
3. [Presentation Deck](presentation/) — 12-slide executive narrative
4. [Results & Limitations](results/results-and-limitations.md) — honest scope of what is demonstrated

### ️ Enterprise / Solution Architect
1. [Operational Research Report](documents/03-operational-research-report.md) — problem framing and hypotheses
2. [Architecture Overview](architecture/overview.md) → [Google Reference](architecture/google-reference.md) → [Tenant Isolation](architecture/tenant-isolation.md)
3. [Feasibility Study §§ Technical, Integration](documents/06-feasibility-study.md)
4. [Risk & Security Assessment](documents/11-risk-security-compliance-assessment.md)

### Project / Program Manager
1. [Project Management Plan](documents/09-project-management-plan.md) — charter, WBS, RACI, Marco roadmap
2. [Process Engineering Dossier](documents/10-process-engineering-dossier.md) — methodology justification
3. [PM source files](project-management/) — charter, risk register, business case, FinOps, etc.
4. [Validation Results](documents/13-validation-experimental-results.md) — acceptance matrices

### Engineer / Developer
1. [Implementation Playbook](implementation/playbook/) — E01–E16 chapter-by-chapter
2. [Application code](../../labs/src/features/enterprise-operations/) — domain engines, fixtures, workbench
3. [Validation Results](documents/13-validation-experimental-results.md) — test coverage and defect tracing
4. [References & Methodology](documents/14-references-methodology-register.md) — technology and methodology sources

### Security / Compliance Reviewer
1. [Risk, Security & Compliance](documents/11-risk-security-compliance-assessment.md) — single-document view
2. [Responsible AI](governance/responsible-ai.md) — workforce posture
3. [Security & Privacy](project-management/security-privacy.md) — TARGET controls and privacy themes

---

## Document Library (Markdown + PDF)

Markdown is canonical; PDFs are sanitized publication derivatives ([`exports/`](exports/)).

| Priority deliverable | Markdown | PDF |
|----------------------|----------|-----|
| Executive presentation | [`presentation/`](presentation/) | [Slides](exports/Enterprise-Executive-Presentation-Slides.pdf) · [Bound](exports/AI-Native-Enterprise-Operations-Executive-Presentation.pdf) |
| Executive summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) | [PDF](exports/Enterprise-Executive-Summary.pdf) |
| Operational research | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) | [PDF](exports/Enterprise-Operational-Research-Report.pdf) |
| Business case | [`project-management/business-case.md`](project-management/business-case.md) | [PDF](exports/Enterprise-Business-Case.pdf) |
| Feasibility study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) | [PDF](exports/Enterprise-Feasibility-Study.pdf) |
| Architecture blueprint | [`architecture/`](architecture/) · [`research/strategic-blueprint.md`](research/strategic-blueprint.md) | [Blueprint PDF](exports/AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf) |
| Implementation playbook | [`implementation/playbook/`](implementation/playbook/) | (included in Blueprint PDF) |
| Project management plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) | [PDF](exports/Enterprise-Project-Management-Plan.pdf) |
| Financial analysis | [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) | [PDF](exports/Enterprise-Financial-Analysis.pdf) |
| Validation report | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) | [PDF](exports/Enterprise-Validation-Experimental-Results.pdf) |

Full index: [`documents/README.md`](documents/README.md) · Export index: [`exports/README.md`](exports/README.md)

---

## Navigate

| Area | Path |
|------|------|
| **Document library (14 deliverables)** | [**`documents/`**](documents/) |
| Strategic blueprint (26 sections) | [`research/strategic-blueprint.md`](research/strategic-blueprint.md) |
| Historical design choices | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Hypotheses | [`research/hypotheses.md`](research/hypotheses.md) |
| Project management dossier | [`project-management/`](project-management/) |
| Processes (as-is/to-be, SIPOC, BPMN) | [`processes/`](processes/) |
| Architecture | [`architecture/`](architecture/) |
| Implementation playbook (E01–E16) | [`implementation/playbook/`](implementation/playbook/) |
| Data contracts | [`data/`](data/) |
| Validation & pilots | [`validation/`](validation/) |
| Results & evidence register | [`results/`](results/) |
| Executive presentation | [`presentation/`](presentation/) |
| Responsible AI | [`governance/responsible-ai.md`](governance/responsible-ai.md) |
| Consolidated exports (PDF + markdown) | [`exports/`](exports/) |
| Application source code | [`../../src/features/enterprise-operations/`](../../labs/src/features/enterprise-operations/) |

---

## Reproduce

```bash
npm ci
npm test -- tests/features/enterprise-operations
npm run build
npm run test:e2e -- e2e/enterprise-workflows.spec.ts
npm run export:enterprise-pdfs
npm run dev        # portfolio section #enterprise — E01–E16
```

Synthetic seed and snapshot export are available from the workbench toolbar (`enterprise-snapshot.json`).

---

## Module Map (Code ↔ Docs)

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

Manifest: [`data/module-manifest.json`](data/module-manifest.json).

Application code: `src/features/enterprise-operations/`.

---

## Document Library Quick Index

| # | Document | Link |
|---|----------|------|
| 01 | Executive Summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) |
| 02 | Executive Presentation | [`documents/02-executive-presentation.md`](documents/02-executive-presentation.md) |
| 03 | Operational Research Report | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) |
| 04 | Project Charter | [`documents/04-project-charter.md`](documents/04-project-charter.md) |
| 05 | Business Case | [`documents/05-business-case.md`](documents/05-business-case.md) |
| 06 | Feasibility Study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) |
| 07 | Architecture Blueprint | [`documents/07-architecture-blueprint.md`](documents/07-architecture-blueprint.md) |
| 08 | Implementation Playbook | [`documents/08-implementation-playbook.md`](documents/08-implementation-playbook.md) |
| 09 | Project Management Plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) |
| 10 | Process Engineering Dossier | [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md) |
| 11 | Risk, Security & Compliance | [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md) |
| 12 | Financial Analysis | [`documents/12-financial-analysis.md`](documents/12-financial-analysis.md) |
| 13 | Validation & Results | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) |
| 14 | References & Methodology | [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md) |
