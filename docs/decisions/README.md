# Architecture Decision Records — Index

Canonical ADR **records** for the interactive portfolio viewer live in:

[`src/content/openScienceData.ts`](../../src/content/openScienceData.ts) (`ADR_RECORDS`)

This directory is the documentation entry point so contributors can find decisions without hunting through UI content modules.

| ADR ID | Title | Status |
|--------|-------|--------|
| `ADR-0001` | Integer-cent currency arithmetic | Accepted |
| `ADR-0002` | Seedable Mulberry32 PRNG (Seed 42) | Accepted |
| `ADR-0003` | Human-in-the-loop gate for AI assistance | Accepted |
| `ADR-0004` | Typed i18n dictionary (EN primary, PT ready) | Accepted |
| `ADR-0006` | Lightweight Automation via Governed Workspace APIs | Accepted |
| `ADR-0007` | Feature-module information architecture (Phase 6) | Accepted |
| `ADR-0008` | FoodOps 365 local synthetic reference + Microsoft mapping | Accepted — [`ADR-0008-foodops-reference.md`](ADR-0008-foodops-reference.md) |
| `ADR-0009` | Warehouse operations laboratory boundaries | Accepted |
| `ADR-0010` | Warehouse scientific validity (paired CRN, transactional inventory) | Accepted |
| `ADR-0011` | Enterprise operations third flagship (L1–L4, SoR separation) | Accepted |
| `ADR-0012` | Identity-derived simulated auth + SHA-256 approval binding | Accepted |
| `ADR-HUB-001` | Digital Business Hub Workspace-first baseline | Accepted — [`ADR-HUB-001.md`](ADR-HUB-001.md) |

Viewer: portfolio UI `#architecture` → ADR panel.

### ADR-0007 summary (Phase 6)

**Context:** Flat `src/components` mixed portfolio chrome with hospitality domain logic; evidence claim text was duplicated across TypeScript and Markdown.

**Decision:** Cohesive `src/features/hospitality` module; portfolio sections under `src/sections`; canonical `evidence.json` per case study with runtime validation; global evidence index as ID/path references only.

**Consequences (+):** Discoverability, single claim SSOT, clearer boundaries.  
**Consequences (−):** Import path churn; contributors must update `evidence.json` (not Markdown prose) for claim wording.
