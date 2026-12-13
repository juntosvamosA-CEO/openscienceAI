# DMAIC Plan — Storage Search & KPI Fairness

**Program:** Independent field-based engineering concept (warehouse operations).  
**Methodology:** (M) DMAIC as structured improvement frame · (H) problem anchored in August 2026 immersion · (N) synthetic Measure/Analyze in W08/W06.

---

## Charter link

Project charter: [`../project-management/charter.md`](../project-management/charter.md).

---

## Define

| Element | Content |
|---------|---------|
| Problem | OBSERVED stow search vs scanner-guided pick asymmetry; REPORTED rigid productivity anchors |
| CTQ | Search duration per stow (SDS), failed location attempts (FLA), fairness of rate comparisons |
| Scope | Stow zones + control-room intelligence; pick optimization deferred until diagnose gates pass |
| SIPOC | [`../processes/sipoc.md`](../processes/sipoc.md) |

**Deliverable:** Sanitized field blueprint + evidence taxonomy (Phase 0 complete in portfolio).

---

## Measure

| Measure | Source | Tag | Status |
|---------|--------|-----|--------|
| SDS, FLA | W08 synthetic events | N | Tested in CI |
| Zone occupancy % | W03 | N | Prototype |
| Pick/stow completions/h | W06 synthetic cohort | N | Illustrative coefficients |
| Production time study | Authorized gemba | H→M | **Pending** GAP-WH-001 |
| Scanner telemetry | WMS export | — | **Pending** |

**Data collection plan (future field):**

1. Stratify by zone, shift segment, tenure band (aggregated IDs only).  
2. Record search start/end at aisle entry/confirm scan.  
3. Count failed location attempts before success.

---

## Analyze

| Analysis | Tool | Tag |
|----------|------|-----|
| Root cause clusters | Fishbone [`../processes/root-cause.md`](../processes/root-cause.md) | M |
| Constraint identification | TOC [`../processes/toc-analysis.md`](../processes/toc-analysis.md) | N |
| Policy counterfactuals | W08 arms A–D | N |
| Pick vs stow binding step | VSM [`../processes/value-stream.md`](../processes/value-stream.md) | M |

**Current conclusion (synthetic):** Visibility + ranked feasibility dominate volume-only policies under congested seeds (EVID-WH-005).

---

## Improve

| Intervention | Autonomy | Dependency |
|--------------|----------|------------|
| Aisle-level availability feed | L1–L2 | W03 |
| Constrained slotting rank | L2 | W04 |
| Human-approved slot commit | L3 | W07, W12 |
| Control-room pacing hints | L1–L2 | W01 |

**Pilot:** Illustrative gates only — [`../validation/pilot-gates.md`](../validation/pilot-gates.md).

---

## Control

| Control | Owner (generic) | Artifact |
|---------|-----------------|----------|
| Autonomy cap | Platform governance | W12 |
| KPI disclaimer on W06 | Product / HR policy | governance SOP |
| Inventory invariants | Engineering | Vitest EVID-WH-007 |
| Evidence classification | Portfolio owner | evidence.json |

[`../project-management/control-plan.md`](../project-management/control-plan.md) · PDCA cadence.

---

## Phase mapping

| DMAIC | Roadmap phase |
|-------|---------------|
| Define | 0 |
| Measure | 1–2 (+ field Pending) |
| Analyze | 4–5 |
| Improve | 7 (pilot prep) |
| Control | 6 + ongoing governance |