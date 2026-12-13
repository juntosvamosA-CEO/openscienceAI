# FoodOps 365 — Architecture Blueprint (Library Entry)

> **Document ID:** FOPS-DOC-007 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Pointer + synthesis — the architecture directory contains the authoritative content.

---

## Architecture Components

The FoodOps architecture is documented across four artifacts:

| Artifact | Location | Content |
|----------|----------|---------|
| Architecture Overview | [`../architecture/overview.md`](../architecture/overview.md) | Reference vs. proposed Microsoft target comparison |
| C4 Context Diagram | [`../architecture/c4-context.md`](../architecture/c4-context.md) | System context with actors and external systems |
| Data Model | [`../architecture/data-model.md`](../architecture/data-model.md) | Entity catalog with authoritative TypeScript reference |
| Microsoft Platform Mapping | [`../implementation/microsoft-mapping.md`](../implementation/microsoft-mapping.md) | Capability-to-platform mapping table |

## Architecture Synthesis

FoodOps follows the parent hospitality case study's six-layer architecture:

```
Layer 6  Governed AI assistance (read-only, human-in-the-loop) — Proposed
Layer 5  Business intelligence (formula-based KPIs) — Implemented in reference
Layer 4  Workflow automation (domain commands, exception lifecycle) — Implemented in reference
Layer 3  Governed data (typed entities, audit trail, evidence register) — Implemented in reference
Layer 2  Integration (synthetic adapters; production: REST/webhooks) — Synthetic in reference
Layer 1  Systems of record (PMS, POS, card terminals) — External, untouched
```

The reference prototype implements Layers 3–5 in React/TypeScript with an in-memory state store persisted to localStorage snapshots. The proposed production deployment targets Microsoft Dataverse (Layer 3), Power Apps (Layer 5 UI), and Power Automate (Layer 4 orchestration).

**Key architectural decisions:**
- **ADR-0001:** Integer-cent arithmetic for all financial calculations.
- **ADR-0002:** Seedable PRNG (Seed = 42) for deterministic synthetic data.
- **ADR-0003:** Mandatory human-in-the-loop gate for financial state changes.
- **ADR-0008:** Reference-to-Microsoft mapping strategy (see overview.md).

## Implementation Playbook

For chapter-by-chapter implementation procedures aligned to the architecture, see:

**[`../implementation/playbook/`](../implementation/playbook/)** (17 chapters)

---

*Document FOPS-DOC-007. Refer to the architecture directory for full content.*
