# Warehouse Operations — Professional Document Library

> **WH-DOC-000** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers

---

## Purpose

This library collects fourteen professional deliverables that make the AI-Augmented Warehouse Operations case study independently understandable without running the software. Each document is self-contained, links to the evidence SSOT ([`../results/evidence.json`](../results/evidence.json)), and references companion artifacts rather than duplicating them.

---

## Document Register

| # | Document | ID | Description |
|---|----------|----|-------------|
| 01 | [Executive Summary](01-executive-summary.md) | WH-DOC-001 | Standalone briefing: problem, approach, findings, limitations, next steps |
| 02 | [Stakeholder Presentation](02-stakeholder-presentation.md) | WH-DOC-002 | Pointer → `presentation/` slide deck and PDF export |
| 03 | [Operational Research Report](03-operational-research-report.md) | WH-DOC-003 | Synthesized research: discovery, blueprint, hypotheses; Aug 2026 immersion vs retrospective analysis |
| 04 | [Project Charter](04-project-charter.md) | WH-DOC-004 | Pointer → `project-management/charter.md` |
| 05 | [Business Case](05-business-case.md) | WH-DOC-005 | Pointer → `project-management/business-case.md` (expanded) |
| 06 | [Feasibility Study](06-feasibility-study.md) | WH-DOC-006 | Technical, economic, and operational feasibility with alternatives analysis |
| 07 | [Architecture Blueprint](07-architecture-blueprint.md) | WH-DOC-007 | Pointer → `architecture/` overview, C4, autonomy model, data model |
| 08 | [Implementation Playbook](08-implementation-playbook.md) | WH-DOC-008 | Pointer → `implementation/playbook/` W01–W12 chapters |
| 09 | [Project Management Plan](09-project-management-plan.md) | WH-DOC-009 | Full PM plan: scope, WBS, milestones, RACI, risks, acceptance, change management |
| 10 | [Process Engineering Dossier](10-process-engineering-dossier.md) | WH-DOC-010 | Consolidated SIPOC, BPMN, VSM, TOC, root-cause analysis |
| 11 | [Risk, Security & Compliance Assessment](11-risk-security-compliance-assessment.md) | WH-DOC-011 | Risk register, FMEA, responsible AI, GAP-WH-003, compliance posture |
| 12 | [TCO & ROI Sensitivity](12-tco-roi-sensitivity.md) | WH-DOC-012 | Pointer → `project-management/tco-roi-sensitivity.md` (expanded with transparent formulas) |
| 13 | [Validation & Experimental Results](13-validation-experimental-results.md) | WH-DOC-013 | W08 simulation framing, pilot gates, acceptance — synthetic Tested vs Pending field |
| 14 | [References & Methodology Register](14-references-methodology-register.md) | WH-DOC-014 | Methodology catalogue, bibliography, evidence-class definitions, artifact index |

---

## Reading Paths by Role

### Executive / Operations Leadership
1. [01 Executive Summary](01-executive-summary.md) — 5-minute strategic overview
2. [05 Business Case](05-business-case.md) → `project-management/business-case.md`
3. [06 Feasibility Study](06-feasibility-study.md) — go/no-go structure
4. [12 TCO & ROI Sensitivity](12-tco-roi-sensitivity.md) → `project-management/tco-roi-sensitivity.md`

### Engineer / Architect
1. [07 Architecture Blueprint](07-architecture-blueprint.md) → `architecture/`
2. [08 Implementation Playbook](08-implementation-playbook.md) → `implementation/playbook/`
3. [10 Process Engineering Dossier](10-process-engineering-dossier.md) — SIPOC/BPMN/VSM/TOC/RCA
4. [13 Validation & Experimental Results](13-validation-experimental-results.md) — simulation protocol and results

### Researcher / Open Science Reviewer
1. [03 Operational Research Report](03-operational-research-report.md) — full research narrative
2. [11 Risk, Security & Compliance](11-risk-security-compliance-assessment.md) — responsible AI + FMEA
3. [14 References & Methodology Register](14-references-methodology-register.md) — evidence taxonomy and methods
4. Source code: `src/features/warehouse/`

### Project Manager
1. [04 Project Charter](04-project-charter.md) → `project-management/charter.md`
2. [09 Project Management Plan](09-project-management-plan.md) — WBS, RACI, milestones, risks
3. [02 Stakeholder Presentation](02-stakeholder-presentation.md) → `presentation/`
4. [06 Feasibility Study](06-feasibility-study.md)

---

## Companion Artifacts (outside this folder)

| Area | Path | Description |
|------|------|-------------|
| Evidence SSOT | [`../results/evidence.json`](../results/evidence.json) | Single source of truth for all evidence claims |
| Evidence register (readable) | [`../results/evidence-register.md`](../results/evidence-register.md) | Human-readable version |
| Research artifacts | [`../research/`](../research/) | Field blueprint, discovery, hypotheses, DMAIC, observation agenda |
| Project management | [`../project-management/`](../project-management/) | Charter, WBS, RACI, risk, FMEA, TCO, business case, control plan |
| Processes | [`../processes/`](../processes/) | SIPOC, BPMN, VSM, TOC, root-cause, as-is/to-be |
| Architecture | [`../architecture/`](../architecture/) | Overview, C4, autonomy model, data model |
| Playbook | [`../implementation/playbook/`](../implementation/playbook/) | W01–W12 implementation chapters |
| Validation | [`../validation/`](../validation/) | Experimental protocol, pilot gates, UAT, test plan |
| Results | [`../results/`](../results/) | Acceptance matrix, implementation matrix, results & limitations, backlog |
| Governance | [`../governance/responsible-ai.md`](../governance/responsible-ai.md) | Responsible AI framework |
| PDF exports | [`../exports/`](../exports/) | Presentation, blueprint, dossier PDFs |
| Application code | [`../../../src/features/warehouse/`](../../../labs/src/features/warehouse/) | Domain engines, simulation, BI sensitivity |

---

## Document Conventions

- **Evidence links** reference IDs from `evidence.json` (e.g., EVID-WH-001). Claim prose is never duplicated; documents link to the SSOT.
- **Classification banners** appear at the top of each deliverable: `⚠ SYNTHETIC`, `ILLUSTRATIVE`, or `PENDING FIELD VALIDATION` where applicable.
- **Methodology tags:** (H) historically applied during immersion, (M) methodology-aligned practice, (N) newly proposed analytical work.
- **All financial figures are synthetic** and labeled as such. No measured ROI is claimed (EVID-WH-010).
