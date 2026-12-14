# Process Engineering Dossier — AI-Augmented Warehouse Operations

> **WH-DOC-010** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

Consolidate all process-engineering analyses into a single navigable dossier. This document synthesizes SIPOC, BPMN, Value Stream Mapping, Theory of Constraints, and Root-Cause Analysis — linking each to source artifacts rather than duplicating them.

---

## 2. Process-Method Index

| Method | Artifact | Tag | Purpose in this case study |
|--------|----------|-----|---------------------------|
| SIPOC | [`../processes/sipoc.md`](../processes/sipoc.md) | (M) + (H) | Define supplier–input–process–output–customer boundaries for stow, pick, and control-room exception flows |
| BPMN | [`../processes/bpmn.md`](../processes/bpmn.md) | (M) + (H) + (N) | Model as-is stow search and pick loops with exception sub-processes; mark proposed L2/L3 insertion points |
| VSM | [`../processes/value-stream.md`](../processes/value-stream.md) | (M) + (H) + (N) | Map value-add vs non-value-add steps in the stow unit of flow; identify search waste as primary NVA candidate |
| TOC | [`../processes/toc-analysis.md`](../processes/toc-analysis.md) | (N) + (H) | Identify the system constraint (stow search) and apply the five focusing steps |
| Root-cause (Ishikawa + 5-Why) | [`../processes/root-cause.md`](../processes/root-cause.md) | (M) + (H) + (N) | Trace stow search waste to system/policy causes, not individual blame |
| As-is / To-be comparison | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) | (H) + (N) | Side-by-side current vs proposed flows with module insertion points |

---

## 3. SIPOC Summary

Three SIPOC analyses scope the operational boundaries:

### 3.1 Stow SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Inbound decant stations | Tote/container with SKU identity | Operator searches aisle structure for feasible bin → confirm scan | Occupancy updated; tote cleared | WMS/WES (external), transport system, team leader, problem solver |
| Prior shift slotting outcomes | Zone congestion state | | Stow task complete event | Control room pacing |
| Master data (dims/restrictions) | Safety rules | | | |

**Supplier notes:** Synthetic master data in W02; production interfaces Pending.

### 3.2 Pick SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Outbound order release | Pick tour queue | Scanner-directed sequential pick at bins | Picked units to pack buffer | WMS pick engine (external), pack stations |
| Inventory records | Location IDs | | Pick confirm events | Control room on exceptions |

### 3.3 Control-Room Exception SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Floor scanners | Exception alerts | Triage, reroute, escalate | Resolved exception log | Operators, team leaders, maintenance |
| Transport backlog signals | KPI boards (qualitative) | | Restored flow | IT support |

### 3.4 Portfolio Intelligence Overlay (N)

| Process step | W module augmentation |
|--------------|---------------------|
| Pre-stow feasibility | W03 occupancy, W04 rank |
| Exception coordination | W07 lifecycle |
| Shift review | W01 snapshot, W06 context rates |
| Policy what-if | W08 simulation |

---

## 4. BPMN Process Flows

### 4.1 Stow Process (As-Is)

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

**To-be insertion (N):** After `Receive`, optional `W04 ranked candidate list` (L2); `Human approve` (L3) before `Scan`.

### 4.2 Pick Process (As-Is)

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

**Note:** Optimize pick routing only after diagnose gates in field blueprint §7.

### 4.3 Exception Subprocess (Shared)

```mermaid
flowchart LR
  E[Exception detected] --> Log[Log state W07]
  Log --> Assign[Assign role]
  Assign --> Investigate[Investigate]
  Investigate --> Resolve[Resolve]
  Resolve --> Close[Close + audit]
```

---

## 5. Value Stream Map — Stow Unit of Flow

### 5.1 Current State (Qualitative)

| Step | Activity | VA? | Notes |
|------|----------|-----|-------|
| 1 | Receive tote at station | VA | |
| 2 | Read task / SKU | VA | |
| 3 | Travel to aisle entry | NVA-but-necessary | |
| 4 | **Search & evaluate bins** | **NVA waste candidate** | OBSERVED burden — primary focus |
| 5 | Failed fit / retry loops | **NVA** | TO VALIDATE rate (GAP-WH-001) |
| 6 | Confirm scan | VA | |
| 7 | Return / next tote | Necessary | |

**Portfolio hypothesis:** Steps 4–5 dominate cycle time under high occupancy.

### 5.2 Future State (With W03/W04)

| Step | Change |
|------|--------|
| 4 | Directed to top-k feasible bins (L2) — reduces search |
| 5 | Reduced retries (target in simulation, not production) |
| — | Control room sees rising FLA zones early via W01 |

### 5.3 Pick Stream (Summary)

Scanner-guided steps are largely value-add; **do not** shrink pick travel until stow-driven slot churn is validated (W05, field blueprint §7).

---

## 6. Theory of Constraints — System Constraint Identification

### 6.1 System Goal

Reliably ship customer orders on time with safe, sustainable floor labor.

### 6.2 Candidate Constraints (Hypothesis Ranking)

| Rank | Candidate | Rationale | Validation |
|------|-----------|-----------|------------|
| 1 | **Stow search / slot feasibility** | OBSERVED human search loop; pick is system-led | SDS/FLA baseline (GAP-WH-001) |
| 2 | Transport capacity | Qualitative congestion mentions | W09/W08 arm D |
| 3 | Exception handling capacity | Control room load | Exception MTTR |
| 4 | Pick path length | Not proven binding | W05 + WMS data (GAP-WH-002) |
| 5 | Pack / outbound | Out of immersion scope | — |

**Portfolio stance:** Elevate storage intelligence **before** investing in pick sequencer optimization.

### 6.3 Five Focusing Steps (Applied Prospectively)

| Step | Action | Artifact |
|------|--------|----------|
| 1 Identify | Hypothesize stow search as constraint | This dossier |
| 2 Exploit | Better hints without new automation capex | W03 L1–L2 |
| 3 Subordinate | Pick slot requests defer to stow feasibility policy | Blueprint §7 |
| 4 Elevate | Ranked slotting + congestion policy | W04, W08 |
| 5 Inertia | Avoid declaring victory from synthetic alone | EVID-WH-010 |

### 6.4 Policy Conflict Matrix

| Policy | Helps stow | Hurts pick | Resolution |
|--------|------------|------------|------------|
| Dense storage | Space | Travel | W08 trade-off experiments |
| Hot SKU forward | Pick | Stow churn | Diagnose first (W05 gates) |

---

## 7. Root-Cause Analysis

### 7.1 Fishbone (Ishikawa) — Stow Search Waste

| Category | Contributors | Evidence |
|----------|-------------|----------|
| Method | No ranked feasible list; zone-only hints | OBSERVED |
| Machine/software | WMS may not expose real-time free bin | TO VALIDATE |
| Material | SKU dimension diversity, restrictions | OBSERVED (qualitative) |
| Manpower | Training on search heuristics | REPORTED |
| Measurement | Raw rate KPIs without context | REPORTED |
| Environment | Congestion, multi-level travel | OBSERVED |

### 7.2 5-Why (Illustrative)

1. **Why** long stow cycle? → Operator walks multiple bays before success.
2. **Why** multiple bays? → Several candidates fail hard fit.
3. **Why** fail fit? → Occupancy and dimensions not visible until at bin.
4. **Why** not visible? → Intelligence at L0–L1 maturity.
5. **Why** accept L0? → Picking automation prioritized; stow decision left human.

**Stopping rule:** Stop at system/policy level — **not** individual operator blame.

### 7.3 Countermeasure Mapping

| Cause cluster | Countermeasure | Module |
|---------------|---------------|--------|
| Low visibility | Occupancy summaries | W03 |
| Feasibility errors | Hard-constraint rank | W04 |
| Congestion | Score + simulation arm D | W08 |
| Unfair KPIs | Context adjustment | W06 |
| Repeat exceptions | Audited workflow | W07 |

---

## 8. Integrated Process Improvement View

The five process-engineering methods converge on a single narrative:

```
OBSERVED asymmetry (SIPOC/BPMN)
  → Search waste is the primary NVA candidate (VSM)
  → Stow search is the hypothesized system constraint (TOC)
  → Root causes are system/policy-level, not individual (RCA)
  → W03/W04 address the constraint; W08 simulates the trade-offs
  → Production validation Pending (GAP-WH-001)
```

This convergence supports the portfolio's strategic decision to pursue **storage availability intelligence first** and defer pick-path optimization until the binding constraint is validated.

---

## 9. Document References

| Artifact | Path |
|----------|------|
| SIPOC | [`../processes/sipoc.md`](../processes/sipoc.md) |
| BPMN | [`../processes/bpmn.md`](../processes/bpmn.md) |
| Value stream map | [`../processes/value-stream.md`](../processes/value-stream.md) |
| TOC analysis | [`../processes/toc-analysis.md`](../processes/toc-analysis.md) |
| Root-cause analysis | [`../processes/root-cause.md`](../processes/root-cause.md) |
| As-is / to-be | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) |
| DMAIC plan | [`../research/dmaic-plan.md`](../research/dmaic-plan.md) |
| Field blueprint | [`../research/field-blueprint.md`](../research/field-blueprint.md) |
