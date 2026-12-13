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
4. Source code: [`src/features/warehouse/`](../../src/features/warehouse/)

### Project Manager
Start here for scope, planning, and governance:

1. **[Project Charter](documents/04-project-charter.md)** → [`project-management/charter.md`](project-management/charter.md)
2. [Project Management Plan](documents/09-project-management-plan.md) — WBS, milestones, RACI, risks, acceptance, change management
3. [Stakeholder Presentation](documents/02-stakeholder-presentation.md) → [`presentation/`](presentation/)
4. [Feasibility Study](documents/06-feasibility-study.md)

---

## Document Library

The [`documents/`](documents/) folder contains fourteen professional deliverables. See the **[Document Library Index](documents/README.md)** for the full register and navigation guide.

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
| Application code | [`../../src/features/warehouse/`](../../src/features/warehouse/) | Domain engines, simulation, BI sensitivity |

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
npm ci
npm test -- tests/features/warehouse    # domain invariants + acceptance
npm run build                           # TypeScript compilation
npm run test:e2e                        # warehouse workbench E2E flows
npm run dev                             # portfolio — navigate to #warehouse
```

Synthetic seed and snapshot export are available from the workbench toolbar (`warehouse-snapshot.json`).

---

## Parent Portfolio

[`../../README.md`](../../README.md) · Application code: [`../../src/features/warehouse/`](../../src/features/warehouse/)
