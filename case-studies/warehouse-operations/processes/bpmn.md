# BPMN — Stow Search & Scanner-Guided Pick

**Tag:** (M) BPMN-style modeling · (H) flows observed in anonymized facility · (N) recommended L2/L3 insertions.

---

## Stow process (as-is)

```mermaid
flowchart TD
  Start((Start)) --> Receive[Receive stow task / tote]
  Receive --> Hint{System gives specific free bin?}
  Hint -->|Rarely / partial| Search[Walk aisle — evaluate fit & restrictions]
  Hint -->|Sometimes zone only| Search
  Search --> Fit{Hard feasible?}
  Fit -->|No| Search
  Fit -->|Yes| Scan[Confirm scan — commit occupancy]
  Scan --> End((Complete))
  Fit -->|Blocked/maintenance| Exc1[Exception: alternate search or supervisor]
  Exc1 --> Search
```

**Portfolio to-be insertion (N):** After `Receive`, optional `W04 ranked candidate list` (L2); `Human approve` (L3) before `Scan`.

---

## Pick process (as-is)

```mermaid
flowchart TD
  Start((Start)) --> Assign[Assigned pick tour]
  Assign --> Direct[Handheld directs next location + qty]
  Direct --> Travel[Travel to bin]
  Travel --> Pick[Pick & scan confirm]
  Pick --> More{More lines?}
  More -->|Yes| Direct
  More -->|No| End((Complete))
  Pick --> Short{Short / empty / damage?}
  Short -->|Yes| PS[Problem solve / control room]
  PS --> Direct
```

**Note:** Optimize only after diagnose gates in [`../research/field-blueprint.md`](../research/field-blueprint.md) §7.

---

## Exception subprocess (shared)

```mermaid
flowchart LR
  E[Exception detected] --> Log[Log state W07]
  Log --> Assign[Assign role]
  Assign --> Investigate[Investigate]
  Investigate --> Resolve[Resolve]
  Resolve --> Close[Close + audit]
```

---

## Legend

| Shape | Meaning |
|-------|---------|
| Rectangle | Activity |
| Diamond | Decision |
| W07 | Reference exception module |

Cross-walk: [`as-is-to-be.md`](as-is-to-be.md) · [`value-stream.md`](value-stream.md).