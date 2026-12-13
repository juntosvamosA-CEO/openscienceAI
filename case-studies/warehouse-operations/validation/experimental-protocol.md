# Experimental Protocol — Stow Search Strategies (Synthetic)

**Classification:** Newly executed synthetic experiments (N). Not measured facility outcomes.  
**Change:** Phase 8.1 scientific validity (GOV-CHG-013).

## Hypotheses (synthetic)

| ID | Statement | Comparison |
|----|-----------|------------|
| H1 | Visibility of occupancy reduces mean search duration vs manual search | B vs A |
| H2 | Ranked feasible recommendations further reduce failed attempts vs visibility | C vs B |
| H3 | Congestion-aware ranking changes travel/failure trade-offs vs plain ranking | D vs C |

All hypotheses are tested only on synthetic workloads. Confirmation in production requires authorized baselines (GAP-WH-001).

## Design

- **Unit of independent observation:** replication (= seed), not task-within-replication.
- **Pairing:** every arm runs on the identical seeded initial warehouse state and task count.
- **Common random numbers:** environment noise keyed by `(seed, taskIndex, attemptIndex)`.
- **Policy stream:** separate RNG per arm (Fisher–Yates for manual; deterministic sorts/rankings otherwise).
- **Hard constraints:** identical safety, reserved-product, dimensional, volume, unit, and contiguous-compartment rules for all arms.
- **Quality violations:** no arm-exclusive probabilistic bias.

## Timing model (synthetic)

Includes travel, base location check/scan, failed-attempt handling, and success confirm/handling. Unsuccessful tasks retain full search effort in totals.

## Reported statistics

Per arm (replication-aggregated): sample size (n_rep), mean/median search, approximate 95% CI half-width (n≥2), failed attempts, completed/incomplete counts, completion rate, throughput (**null** when undefined).

Paired differences vs manual baseline on common seeds.

## Bias / limitations

- Synthetic timing coefficients are not calibrated.
- Within-replication tasks are dependent (shared evolving occupancy).
- Heuristic slotting is not a proven optimum.
- Do not present deltas as measured warehouse improvements.

## Parameter validation

Seeds (safe integers), positive task counts, product existence, units, and max size limits are enforced before execution.
