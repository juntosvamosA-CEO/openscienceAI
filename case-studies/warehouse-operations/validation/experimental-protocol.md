# Experimental Protocol — Stow Search Strategies (Synthetic)

**Classification:** Newly executed synthetic experiments (N). Not measured facility outcomes.  
**Change:** Phase 8.2 final acceptance (GOV-CHG-014); preserves Phase 8.1 paired CRN design.

## Hypotheses (synthetic)

| ID | Statement | Paired contrast (implemented) |
|----|-----------|-------------------------------|
| H1 | Visibility of occupancy reduces mean search duration vs manual search | B_visibility vs A_manual |
| H2 | Ranked feasible recommendations further reduce failed attempts vs visibility | C_ranked vs B_visibility |
| H3 | Congestion-aware ranking changes travel/failure trade-offs vs plain ranking | D_combined vs C_ranked |

All hypotheses are tested only on synthetic workloads. Confirmation in production requires authorized baselines (GAP-WH-001).

## Design

- **Unit of independent observation:** replication (= seed), not task-within-replication.
- **Pairing:** every arm runs on the identical seeded initial warehouse state and task count.
- **Common random numbers:** environment noise keyed by `(seed, taskIndex, attemptIndex)`.
- **Policy stream:** separate RNG per arm (Fisher–Yates for manual; deterministic sorts/rankings otherwise).
- **Hard constraints:** identical safety, reserved-product, dimensional, volume, unit, and contiguous-compartment rules for all arms.
- **Placement engine:** successful stows call the same `applyStow` / contiguous-compartment path as operational inventory (no divergent occupancy logic).
- **Quality violations:** no arm-exclusive probabilistic bias.
- **Seeds:** must be unique; duplicate replications rejected.
- **Ceilings:** `HARD_MAX_SEEDS=50`, `HARD_MAX_TASKS_PER_SEED=200` (non-overridable).

## Timing & workload assumptions (synthetic)

Timing coefficients (travel sec/m, check, fail extra, handle, scan) are **synthetic and not calibrated** to any facility time study. Workload product/units are laboratory parameters. Do not interpret absolute seconds as field measurements.

## Reported statistics

Per arm (replication-aggregated):

- sample size `n_rep`
- mean / median search
- Student-t 95% CI half-width when `n≥2` (normal z when `n≥30`); when `n<2`, CI unavailable — report descriptive variability only
- failed attempts, completed / incomplete, completion rate
- throughput: **0** when completed=0 and elapsed>0; **null** only when elapsed time denominator is zero

Paired differences: H1/H2/H3 as above (not all vs A).

## Bias / limitations

- Synthetic timing, workload and productivity parameters are illustrative.
- Within-replication tasks are dependent (shared evolving occupancy).
- Heuristic slotting is not a proven mathematical optimum.
- Compartment model ≠ full 3D packing (orientation/rotation/weight/stacking not modeled).
- Do not present deltas as measured warehouse improvements or realized financial benefits.

## Parameter validation

Safe-integer seeds (unique), positive task counts ≤ hard ceiling, product existence, positive units — enforced before execution.
