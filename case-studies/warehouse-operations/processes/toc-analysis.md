# Theory of Constraints — Where Is the System Constraint?

**Tag:** (N) TOC analytical lens · (H) grounded in observed asymmetry.

---

## System goal (generic FC)

Reliably ship customer orders on time with safe, sustainable floor labor.

---

## Candidate constraints (hypothesis ranking)

| Rank | Candidate constraint | Rationale | Test |
|------|---------------------|-----------|------|
| 1 | **Stow search / slot feasibility** | OBSERVED human search loop; pick is system-led | SDS/FLA baseline |
| 2 | Transport capacity | Qualitative congestion mentions | W09/W08 arm D |
| 3 | Exception handling capacity | Control room load | Exception MTTR |
| 4 | Pick path length | Not proven binding | W05 + WMS data |
| 5 | Pack/outbound | Out of immersion scope | — |

**Portfolio stance:** Elevate storage intelligence **before** investing in pick sequencer optimization.

---

## Five focusing steps (applied prospectively)

| Step | Action | Artifact |
|------|--------|----------|
| 1 Identify | Hypothesize stow search | This doc |
| 2 Exploit | Better hints without new automation capex | W03 L1–L2 |
| 3 Subordinate | Pick slot requests defer to stow feasibility policy | Blueprint §7 |
| 4 Elevate | Ranked slotting + congestion policy | W04, W08 |
| 5 Inertia | Avoid declaring victory from synthetic alone | EVID-WH-010 |

---

## Drum-buffer-rope (conceptual)

| Element | Stow context |
|---------|--------------|
| Drum | Inbound release rate aligned to stow capacity |
| Buffer | WIP totes in stow zones |
| Rope | Control room release signals (W01) |

**Production tuning Pending** authorized data.

---

## Policy conflict matrix

| Policy | Helps stow | Hurts pick | Resolution |
|--------|------------|------------|------------|
| Dense storage | Space | Travel | W08 trade-off experiments |
| Hot SKU forward | Pick | Stow churn | Diagnose first |

Related: [`value-stream.md`](value-stream.md).