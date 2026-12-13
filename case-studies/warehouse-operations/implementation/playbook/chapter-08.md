# Chapter 8 — W08 Simulation Laboratory

**Tag:** (N) EVID-WH-005 · deterministic policy compare.

## Purpose
Compare stow search policies under equal seeded workloads.

## Experimental arms

| Arm | Policy | Intent |
|-----|--------|--------|
| A_manual | `A_manual` | Baseline human search model |
| B_visibility | `B_visibility` | Aisle/bin visibility reduction |
| C_ranked | `C_ranked` | L2 ranked feasible list |
| D_combined | `D_combined` | Visibility + rank + congestion |

## Requirements
- Same `ExperimentParams` except arm policy.
- Report mean SDS, FLA, completions; fair sample assertions in CI.
- Persist results on state for UI table.

## Dependencies
- `application/simulation.ts`

## Procedure
1. Resolve params from UI or defaults.
2. Run all four arms sequentially.
3. Display comparative table; label **synthetic only**.

## Verification
- invariants + acceptance tests on statistics fields.

## Acceptance
- All arms produce results; determinism for fixed seed.

## References
- [`../../research/dmaic-plan.md`](../../research/dmaic-plan.md) Analyze