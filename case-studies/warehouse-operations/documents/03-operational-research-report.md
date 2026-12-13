# Operational Research Report — AI-Augmented Warehouse Operations

> **WH-DOC-003** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Research Scope and Temporal Structure

This report synthesizes three bodies of work into a single research narrative:

| Phase | Period | Nature | Primary artifacts |
|-------|--------|--------|-------------------|
| **Operational immersion** | August 2026 | Historical — direct floor and control-room observation in a highly automated European e-commerce fulfillment environment | [`../research/operational-discovery.md`](../research/operational-discovery.md) |
| **Field blueprint construction** | August–October 2026 | Retrospective — structured reconstruction from sanitized field notes (SRC-WH-FIELD-001 derivative) | [`../research/field-blueprint.md`](../research/field-blueprint.md) |
| **Retrospective portfolio analysis** | October–December 2026 | Analytical — synthetic laboratory build, hypothesis testing, governance design | `src/features/warehouse/`, [`../validation/`](../validation/) |

> **Distinction:** The August 2026 immersion produced qualitative observations and trainer reports. The subsequent portfolio work is retrospective engineering analysis — it was not conducted during or under the authority of the original operational engagement. This distinction is maintained throughout.

---

## 2. Research Questions

| # | Question | Origin | Status |
|---|----------|--------|--------|
| RQ-1 | Does high facility automation necessarily eliminate human decision burden at every operational step? | Immersion observation | Addressed — EVID-WH-001, EVID-WH-003 |
| RQ-2 | Can storage availability intelligence reduce stow search waste more effectively than pick-path optimization? | Immersion + TOC analysis | Supported synthetically — EVID-WH-005; field validation Pending |
| RQ-3 | Do trainer-reported productivity targets account for occupancy, exception, and shift-context variability? | Trainer dialogue | Partially addressed — EVID-WH-002; measured distributions Pending |
| RQ-4 | Can autonomy governance (L0–L3) preserve human agency while enabling AI-augmented recommendations? | Design requirement | Demonstrated in prototype — EVID-WH-006, EVID-WH-013 |

---

## 3. Operational Immersion (August 2026) — Historical Phase

### 3.1 Discovery Intent

Translate firsthand floor and control-room observation into testable engineering hypotheses — without claiming access to internal WMS/WES/WCS schemas, contractual KPIs, or management approvals (EVID-WH-009).

### 3.2 Operating Context (Public Pattern Only)

| Dimension | Observation type | Detail |
|-----------|-----------------|--------|
| Facility archetype | OBSERVED | High-automation e-commerce fulfillment center with multi-level storage, mechanized point-to-point transport, handheld scanners for task execution |
| Automation scope | OBSERVED | Material handling and task presentation automated; some human search/decision steps remain |
| Portfolio access | OBSERVED | Walk-through, trainer dialogue, control-room tour (qualitative) |
| Systems of record | BOUNDARY | **Not accessed** in this study (EVID-WH-009) |

Methodology: (H) Gemba-style floor walks on inbound/stow and outbound/pick paths. Observation notes structured by task kind, exception path, and decision owner (human vs system).

### 3.3 Core Observation — Decision Asymmetry

**Stow search loop (OBSERVED — EVID-WH-001):**

```
Tote present → zone hint (optional) → aisle walk → fit/capacity check
→ (repeat on failure) → confirm scan → occupancy update
```

Exception paths: blocked bay, oversized SKU, high congestion, restriction mismatch. The operator bears the search-and-feasibility burden.

**Pick scanner loop (OBSERVED — EVID-WH-001):**

```
Queue assignment → directed travel → scan pick → next directive until complete
```

Exception paths: short pick, damaged unit, location empty, replan tour. The system bears the routing burden.

**Asymmetry (INFERRED — EVID-WH-003):**

| Dimension | Pick | Stow |
|-----------|------|------|
| Next action source | System directive | Operator search |
| Hard-constraint check | Often at scan time | Pre-commit feasibility |
| Primary waste mode | Travel sequencing (TO VALIDATE) | Search + failed attempts |

### 3.4 Productivity and Fairness (REPORTED — EVID-WH-002)

Trainers reported approximate pick and stow productivity targets with emphasis that:
- Many operators struggle to sustain these rates across a full shift.
- Favorable conditions (SKU mix, congestion, equipment availability) materially affect outcomes.

Exact numeric rates are withheld from public derivatives to reduce indirect re-identification risk. These reports are **not** statistical distributions; they are sufficient to investigate context adjustment (W06) but insufficient as proof that targets are invalid.

### 3.5 Control-Room and Intelligence Gap (OBSERVED)

Control room staff synthesize backlog, exceptions, and pacing across zones using human judgment. Consolidated "storage availability intelligence" was not surfaced as a first-class control-room product during the immersion window (EVID-WH-001).

---

## 4. Field Blueprint Synthesis — Retrospective Structuring

The 18-section field blueprint ([`../research/field-blueprint.md`](../research/field-blueprint.md)) was constructed retrospectively from sanitized field notes. It introduces the three-field evidence taxonomy (OBSERVED / REPORTED / TO VALIDATE) and structures the immersion findings into actionable engineering sections.

### 4.1 Key Blueprint Contributions

| Section | Contribution | Evidence class |
|---------|-------------|----------------|
| §4 Field view — floor loops | Formal stow/pick process diagrams with exception paths | OBSERVED |
| §5 Targets and KPI integrity | Context-adjustment formula framework | REPORTED + (N) design |
| §6 Storage availability intelligence | L0–L4 maturity model for slot visibility | (N) proposed |
| §7 Picking — diagnose before optimizing | Gate-based deferral of pick optimization | (M) + (N) |
| §8 Reference architecture layers | Six-layer A–F model | (N) pattern |
| §9 Autonomy L0–L5 | Progressive gates with L4/L5 blocked | (M) + (N) |
| §10 Use-case portfolio | Priority-ranked W01–W12 | (N) |
| §11 Pilot design | Illustrative PG-0 through PG-6 gates (not approved) | (N) |

### 4.2 Storage Availability Intelligence — Maturity Path

| Level | Capability | Example signal |
|-------|------------|----------------|
| L0 | Opaque occupancy | Operator memory + walking |
| L1 | Zone-level counts | "Stow zone 72% full" |
| L2 | Aisle-level free bins | List without ranking |
| L3 | Ranked feasible set | Hard constraints + score (W04) |
| L4 | Predictive availability | Forecast inbound + picks (W09) |

The optimization objective: minimize expected **search duration + failed attempts** subject to safety, restrictions, and congestion — **not** volume-only fit.

---

## 5. Research Hypotheses

Twelve hypotheses were formulated, linking immersion observations to testable synthetic experiments ([`../research/hypotheses.md`](../research/hypotheses.md)):

| ID | Hypothesis | Tag | Status |
|----|-----------|-----|--------|
| H-WH-01 | Stow operators expend measurable time searching when system does not direct a specific free bin | H | Pending field (GAP-WH-001) |
| H-WH-02 | Picking tasks are predominantly scanner-guided sequential directives | H | Supported (observation) |
| H-WH-03 | Search waste increases with occupancy, decreases with aisle-level visibility | N | Supported (synthetic — EVID-WH-005) |
| H-WH-04 | Hard-constraint slotting reduces failed attempts vs volume-only heuristics | N | Tested — EVID-WH-004 |
| H-WH-05 | Ranked recommendations (L2/L3) reduce mean search duration under equal seeds | N | Tested (synthetic — EVID-WH-005) |
| H-WH-06 | Trainer-reported targets omit occupancy and exception context | H | Partial (EVID-WH-002) |
| H-WH-07 | Context-adjusted models reduce false "underperformer" flags in synthetic cohorts | N | Implemented — EVID-WH-008 |
| H-WH-08 | Pick-path re-optimization is secondary until stow-side slot churn is bounded | M+N | Proposed |
| H-WH-09 | Control-room-first AI reduces time-to-diagnosis for zone congestion | N | Pending |
| H-WH-10 | Autonomy above L3 introduces unacceptable safety/accountability risk without new gates | M | Supported (design — EVID-WH-006) |
| H-WH-11 | Keyword SOP retrieval improves mean-time-to-answer without external LLM | N | Tested — EVID-WH-012 |
| H-WH-12 | No internal WMS connector is required to validate domain invariants in prototype | M | Supported — EVID-WH-009 |

### Falsification Criteria (Selected)

| Hypothesis | Would falsify if… |
|------------|-------------------|
| H-WH-01 | Authorized time study shows negligible search fraction in representative zones |
| H-WH-03 | Visibility does not shift synthetic SDS/FLA under controlled seeds |
| H-WH-06 | Management provides tenure/zone-adjusted targets matching measured distributions |

---

## 6. Synthetic Laboratory — Retrospective Portfolio Analysis

### 6.1 Experimental Design (W08 Simulation)

The simulation laboratory uses paired Common Random Numbers (CRN) to compare four stow policies on identical seeded initial states ([`../validation/experimental-protocol.md`](../validation/experimental-protocol.md)):

| Arm | Policy | Description |
|-----|--------|-------------|
| A | Manual search | Baseline: operator-driven location selection |
| B | Visibility | Zone/aisle occupancy information available |
| C | Ranked recommendations | Hard-constraint feasible list (W04) |
| D | Combined (congestion-aware) | Ranked list + congestion scoring |

**Design safeguards:**
- Unit of independent observation: replication (= seed), not task-within-replication
- Hard constraints identical across all arms (safety, reserved-product, dimensional, volume, unit, contiguous-compartment)
- Successful stows use the same `applyStow` / contiguous-compartment path as operational inventory
- Seeds unique; duplicate replications rejected; ceilings `HARD_MAX_SEEDS=50`, `HARD_MAX_TASKS_PER_SEED=200`

### 6.2 Hypothesis-Aligned Paired Contrasts

| Contrast | Hypothesis | Comparison |
|----------|-----------|------------|
| H1 | Visibility reduces mean search duration | B_visibility vs A_manual |
| H2 | Ranked recommendations reduce failed attempts | C_ranked vs B_visibility |
| H3 | Congestion awareness changes travel/failure trade-offs | D_combined vs C_ranked |

Reported statistics: per-arm mean/median search, Student-t 95% CI (when n ≥ 2), failed attempts, completion rate; paired differences for H1/H2/H3.

### 6.3 Limitations of Synthetic Results

> **⚠ SYNTHETIC:** Timing coefficients (travel sec/m, check, fail extra, handle, scan) are **synthetic and not calibrated** to any facility time study. Workload product/units are laboratory parameters. Within-replication tasks are dependent (shared evolving occupancy). Heuristic slotting is not a proven mathematical optimum. Compartment model ≠ full 3D packing. Deltas are **not** measured warehouse improvements.

---

## 7. Theory of Constraints and Root-Cause Analysis

### 7.1 TOC — System Constraint Identification

| Rank | Candidate constraint | Rationale | Test |
|------|---------------------|-----------|------|
| 1 | **Stow search / slot feasibility** | OBSERVED human search loop; pick is system-led | SDS/FLA baseline |
| 2 | Transport capacity | Qualitative congestion mentions | W09/W08 arm D |
| 3 | Exception handling capacity | Control room load | Exception MTTR |
| 4 | Pick path length | Not proven binding | W05 + WMS data |

**Portfolio stance:** Elevate storage intelligence **before** investing in pick sequencer optimization.

### 7.2 Root-Cause Analysis — Fishbone + 5-Why

**Fishbone categories** for stow search waste:

| Category | Contributors | Evidence |
|----------|-------------|----------|
| Method | No ranked feasible list; zone-only hints | OBSERVED |
| Machine/software | WMS may not expose real-time free bin | TO VALIDATE |
| Material | SKU dimension diversity, restrictions | OBSERVED (qualitative) |
| Manpower | Training on search heuristics | REPORTED |
| Measurement | Raw rate KPIs without context | REPORTED |
| Environment | Congestion, multi-level travel | OBSERVED |

**5-Why chain:**
1. Long stow cycle → walks multiple bays before success
2. Multiple bays → several candidates fail hard fit
3. Fail fit → occupancy and dimensions not visible until at bin
4. Not visible → intelligence at L0–L1 maturity
5. Accept L0 → picking automation prioritized; stow decision left human

**Stopping rule:** Stop at system/policy level — **not** individual operator blame.

---

## 8. DMAIC Alignment

| DMAIC Phase | Roadmap phase | Artifacts | Status |
|-------------|---------------|-----------|--------|
| Define | 0 | Charter, field blueprint, evidence taxonomy | Complete |
| Measure | 1–2 (+ field Pending) | W08 synthetic events, W03, W06 synthetic cohort | Synthetic complete; production time study Pending (GAP-WH-001) |
| Analyze | 4–5 | Root-cause, TOC, W08 arms A–D, VSM | Complete (synthetic) |
| Improve | 7 (pilot prep) | W03/W04 interventions, L1–L3, pilot gates | Design complete; execution Pending sponsor |
| Control | 6 + ongoing | W12 governance, autonomy cap, PDCA, evidence.json | Operational in portfolio |

See [`../research/dmaic-plan.md`](../research/dmaic-plan.md) for the detailed plan.

---

## 9. GenAI Positioning

Generative AI is treated as **interface and explanation layer** (SOP retrieval, narrative summaries, recommendation rationale) — **not** the primary mixed-integer optimizer for slotting. Hard constraints remain deterministic in W04 (`domain/constraints.ts`). W11 uses deterministic keyword retrieval over approved synthetic SOPs with source attribution and does not require external LLM credentials (EVID-WH-012).

---

## 10. Research Boundaries — What This Study Does Not Establish

| Boundary | Evidence reference |
|----------|-------------------|
| Measured search times, failed-attempt rates, or pick-path inefficiency in production | EVID-WH-010 |
| Formal management approval of any pilot or budget | EVID-WH-010 |
| Financial ROI, payback period, or realized savings | EVID-WH-010 |
| Legal basis for processing individual worker performance data | GAP-WH-003 |
| Access to internal WMS/WES/WCS data models, contractual KPIs, or network topology | EVID-WH-009 |
| Full 3D packing (rotation/weight/stacking) | EVID-WH-014 notes |
| Validation on real warehouse workloads | EVID-WH-005 notes |

---

## 11. Conclusions

1. **Decision asymmetry** between pick (system-directed) and stow (human search) is the primary strategic insight from the August 2026 immersion (EVID-WH-001, EVID-WH-003).
2. **Storage availability intelligence** should precede aggressive pick optimization — supported by TOC analysis and synthetic experiments (EVID-WH-005).
3. **Fair KPIs** require context adjustment and governance before worker-facing scores (EVID-WH-002, EVID-WH-008).
4. **Control room** is the appropriate first AI surface — augmenting human judgment, not replacing it.
5. **Synthetic laboratory demonstrates** testable domain logic (EVID-WH-004, EVID-WH-005, EVID-WH-006, EVID-WH-007); **production proof remains Pending** (EVID-WH-010).

---

## 12. References

| Artifact | Path |
|----------|------|
| Operational discovery | [`../research/operational-discovery.md`](../research/operational-discovery.md) |
| Field blueprint (18 sections) | [`../research/field-blueprint.md`](../research/field-blueprint.md) |
| Hypotheses | [`../research/hypotheses.md`](../research/hypotheses.md) |
| DMAIC plan | [`../research/dmaic-plan.md`](../research/dmaic-plan.md) |
| Observation agenda | [`../research/observation-agenda.md`](../research/observation-agenda.md) |
| Experimental protocol | [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md) |
| Root-cause analysis | [`../processes/root-cause.md`](../processes/root-cause.md) |
| TOC analysis | [`../processes/toc-analysis.md`](../processes/toc-analysis.md) |
| Evidence register (SSOT) | [`../results/evidence.json`](../results/evidence.json) |
| Results and limitations | [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |
