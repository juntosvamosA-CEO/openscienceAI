# Warehouse Operations — Executive Presentation



---

# Slide 1 — AI-Augmented Warehouse Operations

**Subtitle:** Closing decision gaps between automation and floor work

- Independent field-based engineering concept  
- August 2026 operational immersion · anonymized facility  
- Highly automated European e-commerce fulfillment pattern (descriptor only)  
- Portfolio prototype W01–W12 on synthetic data  

**Not claimed:** live WMS access, measured ROI, management approval


---

# Slide 2 — Executive Summary

| Finding | Implication |
|---------|-------------|
| Pick: scanner-guided sequence | Lower search decision load |
| Stow: human search for feasible bin | Primary friction candidate |
| High automation | Does not equal uniform **decision** automation |

**Response pillars**

1. Storage availability intelligence (W03, W04)  
2. Target fairness via context adjustment (W06)  
3. Control room as first AI interface (W01)  
4. GenAI = explain/retrieve, not primary optimizer (W11)


---

# Slide 3 — Operating Context

- Public archetype: multi-level AS/RS-style storage, mechanized transport, handheld tasks  
- Separate stow-dense and pick-dense work  
- Control room coordinates exceptions and pacing  

**Boundary**

- Internal WMS/WES/WCS schemas **not accessed** (EVID-WH-009)  
- Architecture = patterns to validate, not as-built documentation


---

# Slide 4 — Evidence Model

| Label | Meaning |
|-------|---------|
| OBSERVED | Floor / control-room direct |
| REPORTED | Trainer statements |
| TO VALIDATE | Needs authorized measurement |

Register: 12 evidence records + 3 gaps  
SSOT: `results/evidence.json`

**Open science:** classify before claiming Tested or production deployment


---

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


---

# Slide 6 — KPI Fairness

**REPORTED anchors (not verified distributions)**

| Task | Trainer-stated reference |
|------|--------------------------|
| Pick | Trainer-reported (exact rate withheld) |
| Stow | Trainer-reported (exact rate withheld) |

**Portfolio stance**

- Treat as communication benchmarks, not blame thresholds  
- W06: expected rate adjusts for occupancy, travel, failures, downtime  
- **No** individual leaderboards in reference UI (EVID-WH-008)


---

# Slide 7 — Storage Intelligence Maturity

| Level | Capability |
|-------|------------|
| L0 | Opaque walk-search |
| L1 | Zone occupancy |
| L2 | Feasible lists |
| L3 | Ranked + human approve |
| L4 | Predictive availability (concept) |

**Objective:** minimize SDS + FLA subject to safety and restrictions

Modules: W03 → W04 → W08 experiments


---

# Slide 8 — Architecture & Control Room

Layers A–F: external WMS (not integrated) → synthetic events → digital model → workflows → BI → governed AI

**W01 Control Room**

- First human-facing intelligence surface  
- Navigates W03–W08; no silent writes  
- KPI null-safety

Demo: portfolio `#warehouse` workbench


---

# Slide 9 — Autonomy L0–L5

| Level | Portfolio |
|-------|-----------|
| L0–L2 | Inform & recommend (W03, W04) |
| L3 | Human-approved apply (W07, W12) |
| L4–L5 | **Blocked** in reference |

Progressive gates require shadow mode, audit, legal review before elevation

EVID-WH-006: demonstrated cap L3 in synthetic tests


---

# Slide 10 — Simulation & Pilot

**W08 arms (synthetic only)**

| Arm | Policy |
|-----|--------|
| A | Manual search |
| B | + Visibility |
| C | + Ranked feasible |
| D | + Congestion aware |

**Pilot gates PG-0…PG-6:** illustrative — not approved  
**No** claimed % productivity improvement (EVID-WH-010)


---

# Slide 11 — Responsible AI

- Purpose limitation: process diagnosis, not automated discipline  
- DPIA required before worker-identifiable analytics (GAP-WH-003)  
- W11: approved local SOP corpus only  
- GenAI not used as unconstrained procedure source  
- No PLC / equipment write-back  

Policy: `governance/responsible-ai.md` · FMEA F-04


---

# Slide 12 — Conclusions & Next Steps

**Conclusions**

1. Decision asymmetry is the strategic insight  
2. Storage intelligence before pick-route optimization  
3. Prototype proves testable domain logic; production proof Pending  

**Next**

- Observation agenda O-1…O-8 with authorization  
- Shadow-mode pilot design  
- Recalibrate simulation if aggregated stats become shareable  

Evidence: EVID-WH-001 … EVID-WH-012 · Limitations: `results/results-and-limitations.md`