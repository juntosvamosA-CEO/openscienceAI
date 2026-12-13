# Value Stream Map — Stow Unit of Flow

**Unit:** One successful stow (tote → occupied bin). **Tag:** (M) VSM · (H)+(N).

---

## Current state (qualitative)

| Step | Activity | VA? | Notes |
|------|----------|-----|-------|
| 1 | Receive tote at station | VA | |
| 2 | Read task / SKU | VA | |
| 3 | Travel to aisle entry | NVA-but-necessary | |
| 4 | **Search & evaluate bins** | **NVA waste candidate** | OBSERVED burden |
| 5 | Failed fit / retry loops | **NVA** | TO VALIDATE rate |
| 6 | Confirm scan | VA | |
| 7 | Return / next tote | Necessary | |

**Portfolio hypothesis:** Step 4–5 dominate cycle time under high occupancy.

---

## Future state (with W03/W04)

| Step | Change |
|------|--------|
| 4 | Directed to top-k feasible bins (L2) |
| 5 | Reduced retries (target in simulation, not production) |
| — | Control room sees rising FLA zones early (W01) |

---

## Metrics on map

| Metric | Symbol | Data |
|--------|--------|------|
| Search duration per stow | SDS | Synthetic W08 |
| Failed location attempts | FLA | Synthetic |
| Lead time | LT | Pending time study |
| Process time | PT | Pending |

---

## Pick stream (summary)

Scanner-guided steps largely VA; **do not** shrink pick travel until stow-driven slot churn validated (W05).

```mermaid
flowchart LR
  subgraph stow [Stow VSM focus]
    A[Receive] --> B[Search/evaluate]
    B --> C[Scan]
  end
  subgraph pick [Pick - diagnose later]
    D[Direct] --> E[Pick] --> D
  end
  C -.->|slot quality| D
```

DMAIC: [`../research/dmaic-plan.md`](../research/dmaic-plan.md).