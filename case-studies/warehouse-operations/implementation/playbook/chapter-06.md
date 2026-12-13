# Chapter 6 — W06 Productivity Intelligence

**Tag:** (N) context-adjusted rates · (H) REPORTED targets · EVID-WH-008.

## Purpose
Separate process friction from residual variance; **not** employment discipline.

## Requirements
- Expected rate function uses occupancy, travel, failures, downtime coefficients (synthetic).
- Prominent disclaimer: no individual ranking.
- Compare to trainer-reported target difficulty as **reported references only** (exact rates withheld publicly).

## Dependencies
- `application/productivity.ts`

## Procedure
1. Build cohort aggregates (anonymous).
2. Compute observed vs expected.
3. Render variance bands for process diagnosis.

## Failure modes
- Misuse for HR action — mitigated by copy + governance.

## Verification
- Unit tests on disclaimer text.

## Acceptance
- Disclaimers required in output structure.

## References
- [`../../governance/responsible-ai.md`](../../governance/responsible-ai.md)