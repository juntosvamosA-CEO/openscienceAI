# Enterprise Operations Intelligence — Case Study Documentation

> **Classification:** Independent conceptual strategic proposal (July 2026) within the OpenscienceAI portfolio, plus a **reference prototype** on synthetic data. **Not** an approved corporate strategy, production deployment, or measured savings claim.  
> **Boundary:** The **provider** owns the operational intelligence layer; each **client** retains CRM, ITSM, ERP, and related systems of record.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there.

## Anonymization notice

Synthetic tenants **Client Aurora** (`TEN-AURORA`) and **Client Borealis** (`TEN-BOREALIS`) illustrate multi-tenant boundaries. This repository **does not** name employers, real BPO clients, vendor tenants, or proprietary integration endpoints. Google Cloud product names appear as **target architecture mappings** only—not as deployed or contracted components in this portfolio.

## Status

| Layer | Status | Notes |
|-------|--------|-------|
| Strategic blueprint (July 2026 reconstruction) | Documented | Sections 1–26 in [`research/strategic-blueprint.md`](research/strategic-blueprint.md) |
| Historical vs portfolio separation | Documented | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Target Google reference architecture | Documented | [`architecture/google-reference.md`](architecture/google-reference.md) — **not deployed** |
| Domain engines / workbench E01–E16 | **Phase 9 documentation** | Playbook + manifest; code path `src/features/enterprise` **Pending** |
| Live CRM/ITSM connectors, AHT/CSAT deltas, ROI | **Pending** | EVID-EO-010; no invented outcomes |
| Autonomy above L4 unsupervised execute | **Blocked** | L4 requires explicit human approval in blueprint |

## Navigate

| Area | Path |
|------|------|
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
| Consolidated exports | [`exports/`](exports/) |

## Reproduce (when prototype lands)

```bash
npm ci
npm test -- tests/features/enterprise   # Pending — Phase 9 docs-first
npm run build
npm run dev        # portfolio section #enterprise — E01–E16 (Pending)
```

## Module map (docs ↔ planned code)

| Module | Name | Playbook |
|--------|------|----------|
| E01 | Ops Command Center | [`implementation/playbook/chapter-01.md`](implementation/playbook/chapter-01.md) |
| E02 | Tenant & Client Boundary | chapter-02 |
| E03 | Queue & Workforce Model | chapter-03 |
| E04 | Real-Time Agent Assist | chapter-04 |
| E05 | Knowledge & Policy Corpus | chapter-05 |
| E06 | Work-Item Routing | chapter-06 |
| E07 | Exceptions & Escalations | chapter-07 |
| E08 | Quality & Compliance | chapter-08 |
| E09 | Capacity & Forecast | chapter-09 |
| E10 | Executive Analytics | chapter-10 |
| E11 | Integration Fabric | chapter-11 |
| E12 | Governed Tool Gateway | chapter-12 |
| E13 | Agent Evaluation Lab | chapter-13 |
| E14 | Autonomy & Approvals | chapter-14 |
| E15 | FinOps Telemetry | chapter-15 |
| E16 | Governance Console | chapter-16 |

Manifest: [`data/module-manifest.json`](data/module-manifest.json).

Parent portfolio: [`../README.md`](../README.md) (if present).