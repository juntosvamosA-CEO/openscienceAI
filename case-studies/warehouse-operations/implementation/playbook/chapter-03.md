# Chapter 3 — W03 Storage Intelligence

**Tag:** (N) L0–L4 maturity path §6 blueprint.

## Purpose
Zone-level occupancy and stow/mixed zone summaries feeding slotting and control room.

## Requirements
- Summarize available volume/units by zone kind.
- Highlight stow-relevant zones for intelligence maturity L1–L2.

## Dependencies
- `application/storageIntel.ts`
- Occupancy records on locations

## Procedure
1. Roll up occupied vs capacity per zone.
2. Expose congestion hints when aggregate thresholds exceeded.
3. Pass summaries to W01 and W04.

## Business rules
- Summaries are point-in-time on synthetic clock.
- No predictive claims without W09.

## Verification
- Acceptance: stow/mixed zones returned.

## Acceptance
- Summary API stable for seeded state.

## References
- [`../../research/field-blueprint.md`](../../research/field-blueprint.md) §6