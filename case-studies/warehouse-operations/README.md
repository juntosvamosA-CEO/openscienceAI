# AI-Augmented Warehouse Operations — Case Study Documentation

> **Classification:** Independent field-based engineering concept within the OpenscienceAI portfolio.  
> **Maturity:** Reference prototype on synthetic data (W01–W12). **Not** a live WMS/WES/WCS deployment.  
> **Provenance:** Sanitized derivative of August 2026 operational immersion in a **highly automated European e-commerce fulfillment environment**.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there.

## Anonymization notice

This repository documents patterns and hypotheses only. It **does not** name employers, clients, facilities, vendors, or proprietary system identifiers. The synthetic facility layout in `src/features/warehouse` **does not** reproduce any real warehouse. Do not combine public descriptors in ways that could re-identify the anonymized facility.

## Status

| Layer | Status | Notes |
|-------|--------|-------|
| Field blueprint (sanitized) | Documented | OBSERVED / REPORTED / TO VALIDATE taxonomy |
| Domain engines (slotting, inventory, simulation) | Implemented in Prototype / Tested | Vitest invariants + acceptance |
| Workbench UI W01–W12 | Implemented in Prototype / Tested | E2E `e2e/warehouse-workflows.spec.ts` |
| Live WMS telemetry, time studies, ROI | **Pending** | EVID-WH-010; no invented savings |
| Autonomy L4–L5, industrial control | **Blocked** | Governance cap L3 in reference |
| Production DPIA / worker-data processing | **Pending** | GAP-WH-003 |

## Navigate

| Area | Path |
|------|------|
| Operational discovery | [`research/operational-discovery.md`](research/operational-discovery.md) |
| Field blueprint (18 sections) | [`research/field-blueprint.md`](research/field-blueprint.md) |
| Hypotheses & DMAIC | [`research/hypotheses.md`](research/hypotheses.md), [`research/dmaic-plan.md`](research/dmaic-plan.md) |
| Observation agenda | [`research/observation-agenda.md`](research/observation-agenda.md) |
| Project management | [`project-management/`](project-management/) |
| Processes (SIPOC, BPMN, VSM, TOC) | [`processes/`](processes/) |
| Architecture | [`architecture/`](architecture/) |
| Implementation playbook (W01–W12) | [`implementation/playbook/`](implementation/playbook/) |
| Data contracts | [`data/`](data/) |
| Validation & pilots | [`validation/`](validation/) |
| Results & evidence register | [`results/`](results/) |
| Executive presentation | [`presentation/`](presentation/) |
| Responsible AI | [`governance/responsible-ai.md`](governance/responsible-ai.md) |
| Consolidated exports | [`exports/`](exports/) |

## Reproduce

```bash
npm ci
npm test -- tests/features/warehouse
npm run build
npm run test:e2e   # includes warehouse workbench flows
npm run dev        # portfolio section #warehouse — W01–W12 modules
```

Synthetic seed and snapshot export are available from the workbench toolbar (`warehouse-snapshot.json`).

## Module map (code ↔ docs)

| Module | Workbench | Playbook chapter |
|--------|-----------|------------------|
| W01 Control Room | ✓ | [`implementation/playbook/chapter-01.md`](implementation/playbook/chapter-01.md) |
| W02 Warehouse Model | ✓ | chapter-02 |
| W03 Storage Intelligence | ✓ | chapter-03 |
| W04 Dynamic Slotting | ✓ | chapter-04 |
| W05 Picking Analysis | ✓ | chapter-05 |
| W06 Productivity | ✓ | chapter-06 |
| W07 Exceptions | ✓ | chapter-07 |
| W08 Simulation (A–D) | ✓ | chapter-08 |
| W09 Capacity Forecast | ✓ | chapter-09 |
| W10 BI / Sensitivity | ✓ | chapter-10 |
| W11 Knowledge Assistant | ✓ | chapter-11 |
| W12 Governance | ✓ | chapter-12 |

Manifest: [`data/module-manifest.json`](data/module-manifest.json).

Parent portfolio: [`../README.md`](../README.md) (if present) · Application code: `src/features/warehouse/`.