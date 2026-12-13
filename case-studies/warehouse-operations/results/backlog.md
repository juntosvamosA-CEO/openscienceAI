# Warehouse Operations — Known Issues & Backlog

**Phase:** 8.1 scientific validity  
**Status date:** 2026-12-13

## Remaining limitations (accepted)

| ID | Limitation | Why it remains |
|----|------------|----------------|
| LIM-WH-01 | Compartment model ≠ full 3D bin packing | Conservative synthetic abstraction; rotation/weight/stacking not implemented |
| LIM-WH-02 | Productivity coefficients uncalibrated | Illustrative only; no authorized facility telemetry |
| LIM-WH-03 | Synthetic experiment ≠ measured improvement | No production baseline access (GAP-WH-001) |
| LIM-WH-04 | L4/L5 not executable | Requires independent safety & production validation |
| LIM-WH-05 | localStorage single-writer persistence | Portfolio reference constraint |
| LIM-WH-06 | Approximate normal CI for small n | Protocol documents approximation; not a substitute for designed field trials |

## Deferred enhancements

- Calibrated timing study once authorized data exists
- Richer multi-SKU mixing inside compartments
- Formal power analysis for pilot sample sizes
- DPIA package for any future worker-data path (GAP-WH-003)
