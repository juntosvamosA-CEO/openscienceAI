# Architecture Overview

**System:** Independent reference prototype — synthetic fulfillment intelligence laboratory.  
**Not:** Live WMS/WES/WCS, PLC, or equipment orchestration.

---

## Layered reference model

| Layer | Title | Implementation |
|-------|-------|----------------|
| A | Systems of record (external) | Assumed only; no connectors |
| B | Event & state fabric | `fixtures/seedState.ts`, commands, local snapshot |
| C | Warehouse digital model | W02, `domain/types.ts`, graph, geometry |
| D | Workflow automation | W04 slotting, W07 exceptions, governance approvals |
| E | BI & control room | W01, W09, W10 |
| F | Governed AI assistance | W11 knowledge, explain text on W04 |

```mermaid
flowchart TB
  subgraph external [Layer A - External]
    WMS[WMS/WES/WCS - not integrated]
  end
  subgraph lab [Portfolio laboratory]
    B[Layer B Events/Commands]
    C[Layer C Digital model]
    D[Layer D Workflows]
    E[Layer E BI / Control room]
    F[Layer F Knowledge / Explain]
  end
  WMS -.->|proposed Pending| B
  B --> C --> D --> E
  D --> F
  UI[Warehouse Workbench React] --> E
  UI --> D
```

---

## Control Room as first AI interface

W01 is the **primary human-facing intelligence surface**:

- Navigates operators/leads to W03–W08 modules.  
- Surfaces backlog, occupancy, exceptions without unsupervised writes.  
- Does not replace external WMS authority.

GenAI sits in Layer F (retrieval, narrative), **not** as the slotting solver.

---

## Key invariants

| Invariant | Enforcement |
|-----------|-------------|
| Inventory conservation | `domain/inventory.ts` + Vitest |
| Physical fit > volume alone | `domain/constraints.ts` |
| Autonomy ≤ L3 | `application/governance.ts` |
| No external LLM for W11 | Local keyword index |

C4: [`c4-context.md`](c4-context.md) · Data: [`data-model.md`](data-model.md) · Autonomy: [`autonomy-model.md`](autonomy-model.md).

---

## Deployment shape (portfolio)

Single-page React module under portfolio `#warehouse`; static build; browser localStorage optional via `storage/localStore.ts`.

**Tag:** (N) architecture for concept · (M) layered enterprise pattern.