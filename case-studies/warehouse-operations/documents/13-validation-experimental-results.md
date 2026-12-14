# Validation & Experimental Results — AI-Augmented Warehouse Operations

> **WH-DOC-013** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)  
> **⚠ SYNTHETIC:** All experimental results are from a deterministic simulation laboratory with uncalibrated timing coefficients. They are not measured warehouse improvements.

---

## 1. Purpose

Frame the W08 simulation results, pilot gate design, and acceptance criteria in a single validation narrative. Distinguish what has been **Tested** in the synthetic laboratory from what remains **Pending** field validation.

---

## 2. Validation Layers

| Layer | Scope | Status | Artifacts |
|-------|-------|--------|-----------|
| **Domain invariants** | Inventory conservation, physical fit > volume, constraint enforcement | Tested in CI | EVID-WH-004, EVID-WH-007, EVID-WH-014, EVID-WH-015 |
| **Governance boundaries** | Autonomy L3 cap, approval binding, role separation, import security | Tested in CI | EVID-WH-006, EVID-WH-013, EVID-WH-016 |
| **Synthetic experiments** | Paired CRN simulation arms A–D; hypothesis-aligned contrasts H1/H2/H3 | Tested in CI | EVID-WH-005, EVID-WH-016 |
| **Workbench integration** | W01–W12 modules operable in browser | Tested (E2E) | EVID-WH-011 |
| **Knowledge retrieval** | Local SOP search with attribution | Tested in CI | EVID-WH-012 |
| **Field validation** | Production SDS/FLA baselines, real timing data | **Pending** | GAP-WH-001 |
| **Pilot execution** | Shadow-mode and bounded L3 pilot | **Pending** | Pilot gates PG-0–PG-6 |
| **Financial validation** | Measured ROI, payback | **Not verified** | EVID-WH-010 |

---

## 3. W08 Simulation — Experimental Design

Full protocol: [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md)

### 3.1 Hypotheses Under Test

| ID | Statement | Paired contrast |
|----|-----------|----------------|
| H1 | Visibility of occupancy reduces mean search duration vs manual search | B_visibility vs A_manual |
| H2 | Ranked feasible recommendations further reduce failed attempts vs visibility | C_ranked vs B_visibility |
| H3 | Congestion-aware ranking changes travel/failure trade-offs vs plain ranking | D_combined vs C_ranked |

### 3.2 Four Policy Arms

| Arm | Policy | Description |
|-----|--------|-------------|
| A | Manual search | Baseline: operator-driven location selection (Fisher–Yates randomized) |
| B | Visibility | Zone/aisle occupancy information available to operator decision |
| C | Ranked recommendations | Hard-constraint feasible list from W04 slotting engine |
| D | Combined (congestion-aware) | Ranked list + congestion scoring (W08 arm D) |

### 3.3 Design Safeguards

| Safeguard | Implementation |
|-----------|---------------|
| Pairing | Every arm runs on the identical seeded initial warehouse state and task count |
| Common random numbers | Environment noise keyed by `(seed, taskIndex, attemptIndex)` |
| Hard constraints | Identical safety, reserved-product, dimensional, volume, unit, contiguous-compartment rules across all arms |
| Placement engine | Successful stows call the same `applyStow` / contiguous-compartment path as operational inventory |
| Quality violations | No arm-exclusive probabilistic bias |
| Seed uniqueness | Duplicate replications rejected |
| Ceilings | `HARD_MAX_SEEDS=50`, `HARD_MAX_TASKS_PER_SEED=200` (non-overridable) |

### 3.4 Reported Statistics

**Per arm (replication-aggregated):**
- Sample size `n_rep`
- Mean / median search duration
- Student-t 95% CI half-width when `n ≥ 2` (normal z when `n ≥ 30`); when `n < 2`, CI unavailable
- Failed attempts, completed / incomplete counts, completion rate
- Throughput: **0** when completed = 0 and elapsed > 0; **null** only when elapsed time denominator is zero

**Paired differences:** H1/H2/H3 as adjacent-arm contrasts (not all-vs-A).

---

## 4. Simulation Results Framing

> **⚠ SYNTHETIC:** The following summarizes the structural patterns observed in the synthetic laboratory. Absolute numbers are **not calibrated** to any facility.

### 4.1 Structural Patterns (Synthetic)

| Contrast | Observed pattern | Interpretation | Confidence level |
|----------|-----------------|----------------|-----------------|
| H1: B vs A | Visibility arm shows lower mean search duration | Occupancy visibility allows operators to avoid known-full areas | Synthetic Tested; field Pending |
| H2: C vs B | Ranked arm shows fewer failed location attempts | Hard-constraint pre-filtering eliminates impossible candidates | Synthetic Tested; field Pending |
| H3: D vs C | Combined arm modifies travel/failure trade-off profile | Congestion scoring redirects from busy aisles; net effect depends on congestion level | Synthetic Tested; field Pending |

### 4.2 What These Results Mean

The simulation demonstrates that the **proposed policy hierarchy** (manual → visibility → ranking → congestion-aware) produces the expected directional improvements **in a synthetic environment with illustrative parameters**. This supports the hypothesis that storage availability intelligence is a productive intervention target.

### 4.3 What These Results Do Not Mean

- Measured warehouse improvements or realized production benefits
- Calibrated timing coefficients (travel sec/m, check duration, fail penalty, scan time are all synthetic)
- Optimal solutions (heuristic slotting is not a proven mathematical optimum)
- Independent observations within replications (tasks share evolving occupancy state)
- Full 3D packing validation (rotation, weight, stacking not modeled — EVID-WH-014 notes)

---

## 5. Domain Invariant Verification

| Invariant | Evidence | Test artifact | CI status |
|-----------|---------|---------------|-----------|
| Inventory conservation across stow/pick mutations | EVID-WH-007 | `tests/features/warehouse/invariants.test.ts` | ✅ |
| Physical fit > volume alone (dimension mismatch rejection) | EVID-WH-004 | `tests/features/warehouse/invariants.test.ts` | ✅ |
| Contiguous-compartment placement rejects fragmentation | EVID-WH-014 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Reserved locations reject unrelated products | EVID-WH-014 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Positive safe-integer quantities enforced | EVID-WH-015 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Atomic rollback on stow/pick failure | EVID-WH-015 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Duplicate completion rejection | EVID-WH-015 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |

---

## 6. Governance Boundary Verification

| Boundary | Evidence | Test artifact | CI status |
|----------|---------|---------------|-----------|
| L3 approvals bind immutable operation descriptor | EVID-WH-013 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| L3 approvals consumed once | EVID-WH-013 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Safety-blocked locations cannot be overridden | EVID-WH-013 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| Viewer roles cannot mutate domain state | EVID-WH-013 | `tests/features/warehouse/phase81-validity.test.ts` | ✅ |
| L4/L5 actions rejected | EVID-WH-006 | `tests/features/warehouse/invariants.test.ts` | ✅ |
| Import rejects elevated autonomy | EVID-WH-016 | `tests/features/warehouse/phase82-acceptance.test.ts` | ✅ |
| Import rejects unbound L3 approvals | EVID-WH-016 | `tests/features/warehouse/phase82-acceptance.test.ts` | ✅ |

---

## 7. Phase 8.2 Acceptance Gates

| Gate | Criterion | Status | Evidence |
|------|-----------|--------|----------|
| Simulation stows use operational applyStow path | Same contiguous-compartment logic | ✅ Passed | EVID-WH-016 |
| W04 recommendations bind to selected task | Product/quantity match | ✅ Passed | EVID-WH-016 |
| Recommendation-driven stow requires consumed L3 approval | Manual mode does not | ✅ Passed | EVID-WH-016 |
| H1/H2/H3 paired contrasts reported | Hypothesis alignment | ✅ Passed | EVID-WH-016 |
| Import security validated | Elevated autonomy and unbound approvals rejected | ✅ Passed | EVID-WH-016 |

> **Phase 8.2 status:** Reference laboratory accepted for portfolio integration. **Not** a validated real-world warehouse deployment.

---

## 8. Pilot Gate Design (Illustrative — Not Approved)

Full pilot gates: [`../validation/pilot-gates.md`](../validation/pilot-gates.md)

> **EVID-WH-010:** No management sign-off or measured improvement percentages are claimed.

| Gate | Name | Entry criteria | Exit criteria | Status |
|------|------|----------------|---------------|--------|
| PG-0 | Sponsor & legal | Written scope | DPIA path for worker data | **Not met** |
| PG-1 | Zone selection | Safety sign-off | Single zone + shift window authorized | **Not met** |
| PG-2 | Baseline measure | PG-1 | SDS/FLA distributions logged | **Not met** (GAP-WH-001) |
| PG-3 | Shadow ranking | PG-2 | W04 list vs human choice log | **Not met** |
| PG-4 | Safety non-inferiority | PG-3 | No increase in critical exceptions | **Not met** |
| PG-5 | L3 pilot apply | PG-4 | Bounded % tasks via approval UI | **Not met** |
| PG-6 | Scale decision | PG-5 | External business case with measured data | **Not met** |

### Stop Conditions

- Regression in exception severity
- Works council / privacy objection
- WMS team cannot support read-only feed

---

## 9. UAT Acceptance (Portfolio Scope)

Full UAT: [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)

| ID | Scenario | Pass |
|----|----------|------|
| UAT-1 | Control room overview renders KPIs | ✅ |
| UAT-2 | Slotting rank shows feasible list with explanations | ✅ |
| UAT-3 | Simulation produces four labeled arms | ✅ |
| UAT-4 | Productivity disclaimer visible | ✅ |
| UAT-5 | Governance cap blocks L4 | ✅ |
| UAT-6 | Knowledge query returns corpus doc ID | ✅ |
| UAT-7 | Exception transition grows history | ✅ |
| UAT-8 | Snapshot export produces valid JSON | ✅ |

---

## 10. Acceptance Matrix Summary

Full matrix: [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)

| Capability | Documentation | Domain logic | UI | Automated tests | Production |
|------------|--------------|--------------|----|-----------------|-|
| W01–W12 modules | Met | Met | Met | Vitest + E2E | Pending |
| Physical fit / compartments | Met | Met | Met | Vitest | Not full 3D packing |
| Transactional inventory | Met | Met | Met | Vitest | Pending multi-writer store |
| H1/H2/H3 hypothesis testing | Met (protocol) | Met | Met | Vitest + E2E | Synthetic only |
| Live WMS integration | Met (proposed) | n/a | n/a | n/a | **Not started** |
| Measured ROI / pilot outcomes | Met (disclaimer) | n/a | n/a | n/a | **Not verified** |

---

## 11. Limitations Specific to Validation

1. **Synthetic timing coefficients** are not calibrated — do not interpret absolute seconds or durations as field measurements.
2. **Within-replication task dependency** — tasks share evolving occupancy state; they are not independent observations.
3. **Heuristic ranking** is not a proven mathematical optimum.
4. **Compartment model** is a contiguous-compartment abstraction, not full 3D packing.
5. **No production stress testing** — concurrent users, network latency, WMS event lag not simulated.
6. **Statistical power** — replication count is bounded by HARD_MAX_SEEDS; power analysis for production pilot TBD.

---

## 12. Document References

| Artifact | Path |
|----------|------|
| Experimental protocol | [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md) |
| Pilot gates | [`../validation/pilot-gates.md`](../validation/pilot-gates.md) |
| UAT acceptance | [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md) |
| Test plan | [`../validation/test-plan.md`](../validation/test-plan.md) |
| Acceptance matrix | [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md) |
| Results and limitations | [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |
| Evidence SSOT | [`../results/evidence.json`](../results/evidence.json) |
