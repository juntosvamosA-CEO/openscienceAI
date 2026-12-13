# Slide 5 — Stow vs Pick Asymmetry

```mermaid
flowchart LR
  subgraph pick [Pick OBSERVED]
    P1[System directive] --> P2[Scan confirm]
  end
  subgraph stow [Stow OBSERVED]
    S1[Zone hint optional] --> S2[Search aisles]
    S2 --> S3[Fit check loop]
    S3 --> S4[Confirm scan]
  end
```

**Hypothesis (synthetic-tested):** Visibility + ranked feasibility reduces search waste (W08 arms B–D)

**Not yet:** production time study (GAP-WH-001)