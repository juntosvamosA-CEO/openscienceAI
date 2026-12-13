# Chapter 1 — W01 Control Room

**Tag:** (N) first AI interface layer · (H) motivated by control-room observation.

## Purpose
Unified operational snapshot and module navigation for supervisors—null-safe KPIs, no unsupervised writes.

## Requirements
- Aggregate backlog, occupancy highlights, open exceptions.
- Link to W03–W08 without implying live WMS refresh.
- Throughput metrics tolerate empty denominators.

## Dependencies
- `buildControlRoomSnapshot` in `application/controlRoom.ts`
- Current `WarehouseState` from seed or persisted snapshot

## Procedure
1. Load state via workbench provider.
2. Project snapshot; format KPIs with units.
3. Render module tabs; default landing W01.

## Business rules
- Never infer production ROI from snapshot.
- Exception counts reflect W07 state only.

## Verification
- `tests/features/warehouse/acceptance.test.ts` — W01 smoke.

## Acceptance
- Navigation reaches all modules; throughput null-safe.

## References
- [`../../architecture/overview.md`](../../architecture/overview.md) § Control Room