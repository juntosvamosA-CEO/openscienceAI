# Field Blueprint — AI-Augmented Warehouse Operations

**Source:** Sanitized derivative SRC-WH-FIELD-001 (21-page field notes consolidated).  
**Facility descriptor (only):** highly automated European e-commerce fulfillment environment · August 2026 operational immersion · anonymized facility.  
**Navigation:** Use section links below; companion exports in [`../exports/`](../exports/).

---

## Table of contents

1. [Executive summary](#1-executive-summary)  
2. [Operating context](#2-operating-context)  
3. [Evidence model](#3-evidence-model)  
4. [Field view — floor loops](#4-field-view--floor-loops)  
5. [Targets and KPI integrity](#5-targets-and-kpi-integrity)  
6. [Storage availability intelligence](#6-storage-availability-intelligence)  
7. [Picking — diagnose before optimizing](#7-picking--diagnose-before-optimizing)  
8. [Reference architecture layers](#8-reference-architecture-layers)  
9. [Autonomy L0–L5 progressive gates](#9-autonomy-l0l5-progressive-gates)  
10. [Use-case portfolio (prioritized)](#10-use-case-portfolio-prioritized)  
11. [Pilot design (illustrative gates)](#11-pilot-design-illustrative-gates)  
12. [Implementation roadmap phases 0–7](#12-implementation-roadmap-phases-07)  
13. [Responsible AI and worker privacy](#13-responsible-ai-and-worker-privacy)  
14. [Lean, DMAIC, PDCA, TOC](#14-lean-dmaic-pdca-toc)  
15. [Next field-observation agenda](#15-next-field-observation-agenda)  
16. [Business case logic (no invented ROI)](#16-business-case-logic-no-invented-roi)  
17. [Conclusions](#17-conclusions)  
18. [Module and artifact index](#18-module-and-artifact-index)

---

## 1. Executive summary

**Core finding (OBSERVED):** Picking follows a **scanner-guided** item-by-item loop; stow requires operators to **search for feasible storage locations**, creating asymmetric cognitive and travel load. High facility automation does not automatically equal uniform **decision** automation.

**Strategic response (N):**

| Pillar | Intent |
|--------|--------|
| Storage availability intelligence | Reduce search waste via visibility, ranked feasible locations, congestion awareness |
| Target fairness | Context-adjust productivity before any individual comparison (W06) |
| Control-room intelligence | First AI-augmented interface = situational synthesis + governed actions (W01) |
| GenAI role | Explain, retrieve, narrate—**not** replace hard-constraint optimization |

**Portfolio delivery:** W01–W12 synthetic workbench + documented governance cap L3 (EVID-WH-006).

---

## 2. Operating context

Public archetype (no vendor or site names):

- Multi-level automated storage with mechanized point-to-point transport.  
- Handheld scanners for task execution.  
- Separate stow-dense and pick-dense zones; mixed flows at boundaries.  
- Control room monitors exceptions and pacing.

**Explicit non-claims (EVID-WH-009):** No internal WMS/WES/WCS data model access; no contractual KPI export; architecture diagrams are **patterns to validate**.

| Stakeholder (generic) | Interest |
|-----------------------|----------|
| Floor operators | Clear next-best location, fewer failed attempts |
| Team leaders | Fair metrics, exception throughput |
| Control room | Zone health, proactive congestion relief |
| Engineering | Integrable event fabric, safety separation |
| Legal / HR | Purpose limitation on worker analytics |

---

## 3. Evidence model

Three-field taxonomy for blueprint prose:

| Label | Use |
|-------|-----|
| OBSERVED | Seen on floor or control room |
| REPORTED | Trainer or supervisor statements |
| TO VALIDATE | Needs authorized measurement or system read |

Portfolio register: [`../results/evidence.json`](../results/evidence.json).

---

## 4. Field view — floor loops

### 4.1 Stow search loop (OBSERVED)

```
Tote present → zone hint (optional) → aisle walk → fit/capacity check
→ (repeat on failure) → confirm scan → occupancy update
```

**Exception paths:** blocked bay, oversized SKU, high congestion, restriction mismatch.

### 4.2 Pick scanner loop (OBSERVED)

```
Queue assignment → directed travel → scan pick → next directive until complete
```

**Exception paths:** short pick, damaged unit, location empty, replan tour.

### 4.3 Asymmetry implications (INFERRED)

| Dimension | Pick | Stow |
|-----------|------|------|
| Next action source | System directive | Operator search |
| Hard-constraint check | Often at scan time | Pre-commit feasibility |
| Primary waste mode | Travel sequencing (TO VALIDATE) | Search + failed attempts |

See BPMN: [`../processes/bpmn.md`](../processes/bpmn.md).

---

## 5. Targets and KPI integrity

**REPORTED** trainer-stated benchmarks (not statistically verified here):

| Metric | Reported anchor | Portfolio stance |
|--------|-----------------|------------------|
| Pick rate | Trainer-reported (exact rate withheld) | Communication reference only — not a guilt threshold |
| Stow rate | Trainer-reported (exact rate withheld) | Same; shift/zone/tenure distributions **Pending** |

**(N) Context-adjusted expected productivity (W06):**

\[
\text{expected} = f(\text{occupancy}, \text{travel}, \text{failures}, \text{downtime}, \text{SKU mix proxy})
\]

Residual variance must **not** auto-map to individual blame (EVID-WH-008).

| KPI | Integrity rule |
|-----|----------------|
| Throughput | Denominator = productive minutes, not clock time only |
| Quality | Failed stows/picks tracked as **process** signals first |
| Fairness | No leaderboard in reference prototype |

---

## 6. Storage availability intelligence

**Maturity path L0–L4 (N):**

| Level | Capability | Example signal |
|-------|------------|----------------|
| L0 | Opaque occupancy | Operator memory + walking |
| L1 | Zone-level counts | “Stow zone 72% full” |
| L2 | Aisle-level free bins | List without ranking |
| L3 | Ranked feasible set | Hard constraints + score (W04) |
| L4 | Predictive availability | Forecast inbound + picks (W09) |

**Optimization objective (N):** Minimize expected **search duration + failed attempts** subject to safety, restrictions, and congestion—**not** volume-only fit.

W03 Storage Intelligence surfaces zone summaries; W04 applies constrained slotting (EVID-WH-004).

---

## 7. Picking — diagnose before optimizing

**Principle (M + N):** Do not assume pick-path optimization is the binding constraint until:

1. Pick tour adherence is verified (TO VALIDATE with WMS).  
2. Short-pick and exception rates are baselined.  
3. Stow-side search waste and slot churn are quantified.

W05 Picking Analysis provides **diagnostic framing** only—no claim of production inefficiency (acceptance tests).

| Diagnosis gate | Question |
|----------------|----------|
| G-P1 | Is scanner sequence optimal or merely feasible? |
| G-P2 | Are hot SKUs collocated with demand? |
| G-P3 | Do stow decisions inflate pick travel? |

---

## 8. Reference architecture layers

See [`../architecture/overview.md`](../architecture/overview.md) and C4 [`../architecture/c4-context.md`](../architecture/c4-context.md).

| Layer | Name | Reference status |
|-------|------|------------------|
| A | Systems of record (external WMS/WES/WCS) | Not integrated |
| B | Event & state fabric | Synthetic fixtures |
| C | Warehouse digital model | W02 + domain types |
| D | Workflow automation | W04, W07, L3 gates |
| E | BI & control room | W01, W09, W10 |
| F | Governed AI assistance | W11, explanations |

**Control Room as first AI interface:** Operators and supervisors interact with recommendations here—not silent auto-slotting.

---

## 9. Autonomy L0–L5 progressive gates

Detail: [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md).

| Level | Behavior | Reference |
|-------|----------|-----------|
| L0 | Manual only | Default |
| L1 | Suggestions, no persistence | W03 summaries |
| L2 | Ranked options with explain | W04 |
| L3 | Human-approved apply | W07 + governance |
| L4 | Auto-apply within policy | **Blocked** |
| L5 | Closed-loop equipment | **Blocked** |

---

## 10. Use-case portfolio (prioritized)

| Priority | Use case | Module | Rationale |
|----------|----------|--------|-----------|
| P1 | Feasible-location ranking for stow | W04 | Addresses OBSERVED search asymmetry |
| P1 | Storage occupancy intelligence | W03 | Prerequisite for ranking |
| P2 | Control-room unified snapshot | W01 | OBSERVED coordination load |
| P2 | Exception lifecycle + audit | W07 | Cross-cutting reliability |
| P3 | Context-adjusted productivity views | W06 | Fairness / REPORTED targets |
| P3 | Policy simulation A–D | W08 | Test before pilot |
| P4 | Pick-path diagnostics | W05 | After baseline |
| P4 | Capacity forecast | W09 | Peak planning |
| P5 | Economic sensitivity (illustrative) | W10 | Scenario only |
| P5 | SOP knowledge retrieval | W11 | Training acceleration |
| — | Governance & caps | W12 | Enabler |

---

## 11. Pilot design (illustrative gates)

**Not management-approved.** Gates for discussion only—see [`../validation/pilot-gates.md`](../validation/pilot-gates.md).

| Gate | Illustrative criterion | Data need |
|------|------------------------|-----------|
| PG-1 | Authorized zone + time window | Legal + ops sign-off |
| PG-2 | Baseline SDS / FLA measured | Time study |
| PG-3 | Shadow-mode ranking vs human choice | Scanner events |
| PG-4 | Non-inferior safety/exceptions | Safety review |
| PG-5 | Human-approved L3 apply rate bounded | Audit log |

No productivity **percent improvement** is claimed in this repository.

---

## 12. Implementation roadmap phases 0–7

Aligned with [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md).

| Phase | Name | Outcome |
|-------|------|---------|
| 0 | Charter & evidence taxonomy | This blueprint + register |
| 1 | Synthetic model & invariants | W02, inventory conservation |
| 2 | Storage intelligence + slotting | W03, W04 |
| 3 | Control room + exceptions | W01, W07 |
| 4 | Productivity + picking diagnostics | W06, W05 |
| 5 | Simulation + forecast + BI | W08, W09, W10 |
| 6 | Knowledge + governance | W11, W12 |
| 7 | Authorized pilot prep | Pending sponsor |

---

## 13. Responsible AI and worker privacy

[`../governance/responsible-ai.md`](../governance/responsible-ai.md) · GAP-WH-003.

- Purpose limitation: process diagnosis, not automated discipline.  
- No individual ranking in reference UI.  
- Autonomy cap L3; no PLC/write-back.  
- GenAI: approved corpus only (W11).

---

## 14. Lean, DMAIC, PDCA, TOC

| Method | Application tag | Artifact |
|--------|-----------------|----------|
| Lean Gemba | (H) | operational-discovery.md |
| DMAIC | (M)+(N) | dmaic-plan.md |
| PDCA | (M) | control-plan.md |
| TOC | (N) | toc-analysis.md |
| SIPOC / VSM / BPMN | (M) | processes/* |

---

## 15. Next field-observation agenda

[`observation-agenda.md`](observation-agenda.md) — prioritized measurements (GAP-WH-001, GAP-WH-002).

---

## 16. Business case logic (no invented ROI)

[`../project-management/business-case.md`](../project-management/business-case.md).

Logic chain only:

1. OBSERVED search asymmetry → hypothesized search waste.  
2. If waste measurable → policy options (visibility, ranking, congestion).  
3. W08 compares policies on **synthetic** workloads.  
4. Economic upside = **scenario sensitivity** (W10), not verified savings.

---

## 17. Conclusions

1. **Decision asymmetry** between pick and stow is the primary strategic insight from immersion.  
2. **Storage availability intelligence** should precede aggressive pick optimization.  
3. **Fair KPIs** require context adjustment and governance before worker-facing scores.  
4. **Control room** is the appropriate first AI surface.  
5. **Prototype demonstrates** testable domain logic; **production proof remains Pending**.

---

## 18. Module and artifact index

| ID | Module | Blueprint sections |
|----|--------|---------------------|
| W01 | Control Room | §8, §10 |
| W02 | Warehouse Model | §8 |
| W03 | Storage Intelligence | §6 |
| W04 | Dynamic Slotting | §6, §10 |
| W05 | Picking Analysis | §7 |
| W06 | Productivity | §5, §13 |
| W07 | Exceptions | §4, §11 |
| W08 | Simulation | §11, §16 |
| W09 | Capacity Forecast | §6 |
| W10 | BI / Sensitivity | §16 |
| W11 | Knowledge | §13 |
| W12 | Governance | §9, §13 |

Evidence: [`../results/evidence-register.md`](../results/evidence-register.md).