# Chapter 9 — W09 Capacity Forecast

**Tag:** (N) planning assumptions exposed.

## Purpose
Project stow/pick capacity under explicit shift and growth assumptions—not production forecast.

## Requirements
- UI lists assumptions (shifts, headcount proxy, inbound curve).
- Output ranges labeled illustrative.

## Dependencies
- `application/capacityForecast.ts`

## Procedure
1. Collect assumption inputs.
2. Compute utilization projection on synthetic baseline.
3. Surface sensitivity to ±% inbound.

## Verification
- Acceptance: assumptions object exposed in API result.

## Acceptance
- Missing inputs degrade gracefully with defaults.

## References
- Blueprint §6 L4 predictive availability (concept)