# AI-Native Enterprise Operations — Case Study Documentation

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
| Domain engines / workbench E01–E16 | **Implemented in Prototype / Tested** | `src/features/enterprise-operations` + Vitest + Playwright |
| Live CRM/ITSM connectors, AHT/CSAT deltas, ROI | **Pending** | EVID-EO-010; no invented outcomes |
| Autonomy above L4 unsupervised execute | **Blocked** | L4 requires explicit human approval in blueprint and gateway |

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

## Module map (code ↔ docs)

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
