# Warehouse Operations — Known Issues & Backlog

**Phase:** 8.2 final acceptance (integrated reference laboratory)  
**Status date:** 2026-12-13

## Remaining non-blocking limitations

| ID | Limitation | Why it remains |
|----|------------|----------------|
| LIM-WH-01 | Compartment model ≠ full 3D bin packing | Conservative synthetic abstraction; rotation/weight/stacking not implemented |
| LIM-WH-02 | Productivity coefficients uncalibrated | Illustrative synthetic bases only; no authorized facility telemetry |
| LIM-WH-03 | Synthetic experiment ≠ measured improvement | No production baseline access (GAP-WH-001) |
| LIM-WH-04 | L4/L5 not executable | Requires independent safety & production validation |
| LIM-WH-05 | localStorage single-writer persistence | Portfolio reference constraint |
| LIM-WH-06 | Small-sample CI assumptions | Student-t on replication means; not a substitute for designed field trials |
| LIM-WH-07 | Timing / workload coefficients synthetic | Documented in experimental protocol; not facility-calibrated |

## Production-only dependencies (Pending)

- Authorized WMS/WES/WCS data access and discovery
- DPIA / legal / employment-context review (GAP-WH-003)
- Pilot sponsor acceptance gates with measured baselines
- Industrial control separation validation for any future L4 path

## Deferred enhancements

- Calibrated timing study once authorized data exists
- Richer multi-SKU mixing inside compartments
- Formal power analysis for pilot sample sizes
