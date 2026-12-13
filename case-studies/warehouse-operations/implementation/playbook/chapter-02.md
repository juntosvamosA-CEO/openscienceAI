# Chapter 2 — W02 Warehouse Model

**Tag:** (N) synthetic digital twin · (M) facility modeling practice.

## Purpose
Multi-floor zones, aisles, locations, travel graph—explicitly **not** a real site layout.

## Requirements
- Floors → zones → aisles → locations hierarchy.
- Physical max dimensions per location; congestionScore 0–100.
- Graph nodes for travel estimation.

## Dependencies
- `projectFacilityModel`, `fixtures/seedState.ts`

## Procedure
1. Build state with `SEED` constant in fixtures.
2. Project read model for UI lists and filters.
3. Export snapshot JSON from workbench toolbar.

## Business rules
- Do not georeference or label real sites.
- Location codes are synthetic (`SYN-*` patterns).

## Verification
- Acceptance: multi-floor presence test.

## Acceptance
- Model projects without error for default seed.

## References
- [`../../architecture/data-model.md`](../../architecture/data-model.md)