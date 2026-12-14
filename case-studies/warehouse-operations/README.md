# AI-Augmented Warehouse Operations

> **Classification:** Independent field-based engineering concept within the OpenscienceAI portfolio  
> **Maturity:** Reference prototype on synthetic data (W01–W12). **Not** a live WMS/WES/WCS deployment.  
> **Provenance:** Sanitized derivative of August 2026 operational immersion in a **highly automated European e-commerce fulfillment environment**  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there

## Anonymization Notice

This repository documents patterns and hypotheses only. It **does not** name employers, clients, facilities, vendors, or proprietary system identifiers. The synthetic facility layout in `src/features/warehouse` **does not** reproduce any real warehouse. Do not combine public descriptors in ways that could re-identify the anonymized facility.

---

## Reading Paths by Role

### Executive / Operations Leadership
Start here for strategic context and decision structure:

1. **[Executive Summary](documents/01-executive-summary.md)** — 5-minute briefing on problem, approach, findings, limitations
2. [Business Case](documents/05-business-case.md) → [`project-management/business-case.md`](project-management/business-case.md) — logic chain without invented ROI
3. [Feasibility Study](documents/06-feasibility-study.md) — technical/economic/operational go/no-go structure
4. [TCO & ROI Sensitivity](documents/12-tco-roi-sensitivity.md) → [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) — transparent formulas, scenario tables

### Engineer / Architect
Start here for technical depth:

1. **[Architecture Blueprint](documents/07-architecture-blueprint.md)** → [`architecture/`](architecture/) — six-layer model, C4, autonomy L0–L5
2. [Implementation Playbook](documents/08-implementation-playbook.md) → [`implementation/playbook/`](implementation/playbook/) — W01–W12 build chapters
3. [Process Engineering Dossier](documents/10-process-engineering-dossier.md) — SIPOC, BPMN, VSM, TOC, root-cause consolidated
4. [Validation & Experimental Results](documents/13-validation-experimental-results.md) — simulation protocol, invariants, acceptance gates

### Researcher / Open Science Reviewer
Start here for methodology and evidence:

1. **[Operational Research Report](documents/03-operational-research-report.md)** — full research synthesis with temporal distinction (immersion vs retrospective)
2. [Risk, Security & Compliance](documents/11-risk-security-compliance-assessment.md) — responsible AI, FMEA, GAP-WH-003
3. [References & Methodology Register](documents/14-references-methodology-register.md) — evidence taxonomy, methodology catalogue, glossary
4. Source code: [`src/features/warehouse/`](../../labs/src/features/warehouse/)

### Project Manager
Start here for scope, planning, and governance:

1. **[Project Charter](documents/04-project-charter.md)** → [`project-management/charter.md`](project-management/charter.md)
2. [Project Management Plan](documents/09-project-management-plan.md) — WBS, milestones, RACI, risks, acceptance, change management
3. [Stakeholder Presentation](documents/02-stakeholder-presentation.md) → [`presentation/`](presentation/)
4. [Feasibility Study](documents/06-feasibility-study.md)

---

## Document Library

Fourteen professional deliverables. Markdown is canonical; PDFs are sanitized publication derivatives ([`exports/`](exports/)).

| Priority deliverable | Markdown | PDF |
|----------------------|----------|-----|
| Executive presentation | [`presentation/`](presentation/) | [Slides](exports/Warehouse-Executive-Presentation-Slides.pdf) · [Bound](exports/Warehouse-Executive-Presentation.pdf) |
| Executive summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) | [PDF](exports/Warehouse-Executive-Summary.pdf) |
| Operational research | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) | [PDF](exports/Warehouse-Operational-Research-Report.pdf) |
| Business case | [`project-management/business-case.md`](project-management/business-case.md) | [PDF](exports/Warehouse-Business-Case.pdf) |
| Feasibility study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) | [PDF](exports/Warehouse-Feasibility-Study.pdf) |
| Architecture blueprint | [`documents/07-architecture-blueprint.md`](documents/07-architecture-blueprint.md) | [Technical Blueprint PDF](exports/Warehouse-Technical-Blueprint.pdf) |
| Implementation playbook | [`implementation/playbook/`](implementation/playbook/) | (included in Technical Blueprint PDF) |
| Project management plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) | [PDF](exports/Warehouse-Project-Management-Plan.pdf) |
| Financial analysis | [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) | [PDF](exports/Warehouse-Financial-Analysis.pdf) |
| Validation report | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) | [PDF](exports/Warehouse-Validation-Experimental-Results.pdf) |

| # | Deliverable | Read online | PDF |
|---|-------------|-----------------|-----|
| 01 | Executive summary | [Markdown](documents/01-executive-summary.md) | [PDF](exports/Warehouse-Executive-Summary.pdf) |
| 02 | Executive presentation | [Markdown](documents/02-stakeholder-presentation.md) | [Slides](exports/Warehouse-Executive-Presentation-Slides.pdf) · [Bound](exports/Warehouse-Executive-Presentation.pdf) |
| 03 | Operational research | [Markdown](documents/03-operational-research-report.md) | [PDF](exports/Warehouse-Operational-Research-Report.pdf) |
| 04 | Project charter | [Markdown](documents/04-project-charter.md) | In the [research dossier](exports/Warehouse-Applied-Research-PM-Dossier.pdf) |
| 05 | Business case | [Markdown](documents/05-business-case.md) | [PDF](exports/Warehouse-Business-Case.pdf) |
| 06 | Feasibility study | [Markdown](documents/06-feasibility-study.md) | [PDF](exports/Warehouse-Feasibility-Study.pdf) |
| 07 | Architecture blueprint | [Markdown](documents/07-architecture-blueprint.md) | [PDF](exports/Warehouse-Technical-Blueprint.pdf) |
| 08 | Implementation playbook | [Markdown](documents/08-implementation-playbook.md) | No separate PDF |
| 09 | Project management plan | [Markdown](documents/09-project-management-plan.md) | [PDF](exports/Warehouse-Project-Management-Plan.pdf) |
| 10 | Process engineering dossier | [Markdown](documents/10-process-engineering-dossier.md) | No separate PDF |
| 11 | Risk, security and compliance | [Markdown](documents/11-risk-security-compliance-assessment.md) | [PDF](exports/Warehouse-Risk-Security-Compliance.pdf) |
| 12 | Financial analysis | [Markdown](documents/12-tco-roi-sensitivity.md) | [PDF](exports/Warehouse-Financial-Analysis.pdf) |
| 13 | Validation report | [Markdown](documents/13-validation-experimental-results.md) | [PDF](exports/Warehouse-Validation-Experimental-Results.pdf) |
| 14 | References and methodology | [Markdown](documents/14-references-methodology-register.md) | No separate PDF |

Index: [`documents/README.md`](documents/README.md) · [`exports/README.md`](exports/README.md)

---

## Status

| Layer | Status | Notes |
|-------|--------|-------|
| Field blueprint (sanitized) | Documented | OBSERVED / REPORTED / TO VALIDATE taxonomy |
| Domain engines (slotting, inventory, simulation) | Implemented in Prototype / Tested | Vitest invariants + acceptance |
| Workbench UI W01–W12 | Implemented in Prototype / Tested | E2E `e2e/warehouse-workflows.spec.ts` |
| Professional document library | Published | 14 deliverables in `documents/` |
| Live WMS telemetry, time studies, ROI | **Pending** | EVID-WH-010; no invented savings |
| Autonomy L4–L5, industrial control | **Blocked** | Governance cap L3 in reference |
| Production DPIA / worker-data processing | **Pending** | GAP-WH-003 |

---

## Navigate All Artifacts

| Area | Path | Description |
|------|------|-------------|
| **Document library** | [`documents/`](documents/) | 14 professional deliverables with reading paths |
| Research | [`research/`](research/) | Field blueprint, operational discovery, hypotheses, DMAIC, observation agenda |
| Project management | [`project-management/`](project-management/) | Charter, WBS, RACI, risk, FMEA, TCO, business case, control plan |
| Processes | [`processes/`](processes/) | SIPOC, BPMN, VSM, TOC, root-cause, as-is/to-be |
| Architecture | [`architecture/`](architecture/) | Overview, C4, autonomy model, data model |
| Implementation playbook | [`implementation/playbook/`](implementation/playbook/) | W01–W12 build chapters |
| Data contracts | [`data/`](data/) | Data dictionary, module manifest |
| Validation | [`validation/`](validation/) | Experimental protocol, pilot gates, UAT, test plan |
| Results & evidence | [`results/`](results/) | Evidence register, acceptance matrix, results & limitations, backlog |
| Governance | [`governance/responsible-ai.md`](governance/responsible-ai.md) | Responsible AI framework |
| Presentation | [`presentation/`](presentation/) | Executive slide deck (12 slides) |
| PDF exports | [`exports/`](exports/) | Presentation, blueprint, dossier PDFs |
| Application code | [`../../src/features/warehouse/`](../../labs/src/features/warehouse/) | Domain engines, simulation, BI sensitivity |

---

## Module Map (Code ↔ Docs)

| Module | Workbench | Playbook chapter | Domain engine |
|--------|-----------|-----------------|---------------|
| W01 Control Room | ✓ | [chapter-01](implementation/playbook/chapter-01.md) | `controlRoom.ts` |
| W02 Warehouse Model | ✓ | chapter-02 | `warehouseModel.ts` |
| W03 Storage Intelligence | ✓ | chapter-03 | `storageIntel.ts` |
| W04 Dynamic Slotting | ✓ | chapter-04 | `dynamicSlotting.ts` |
| W05 Picking Analysis | ✓ | chapter-05 | `pickingAnalysis.ts` |
| W06 Productivity | ✓ | chapter-06 | `productivity.ts` |
| W07 Exceptions | ✓ | chapter-07 | `exceptions.ts` |
| W08 Simulation (A–D) | ✓ | chapter-08 | `simulation.ts` |
| W09 Capacity Forecast | ✓ | chapter-09 | `capacityForecast.ts` |
| W10 BI / Sensitivity | ✓ | chapter-10 | `businessIntel.ts` |
| W11 Knowledge Assistant | ✓ | chapter-11 | `knowledge.ts` |
| W12 Governance | ✓ | chapter-12 | `governance.ts` |

Manifest: [`data/module-manifest.json`](data/module-manifest.json)

---

## Reproduce

```bash
cd labs
npm ci
npm test -- tests/features/warehouse    # domain invariants + acceptance
npm run build                           # TypeScript compilation
npm run test:e2e                        # warehouse workbench E2E flows
npm run dev                             # portfolio — navigate to #warehouse
```

Synthetic seed and snapshot export are available from the workbench toolbar (`warehouse-snapshot.json`).

---

## Parent Portfolio

[`../../README.md`](../../README.md) · Application code: [`../../src/features/warehouse/`](../../labs/src/features/warehouse/)
