# Chapter 5 — W05 Picking Analysis

**Tag:** (N) diagnose before optimize · Blueprint §7.

## Purpose
Frame pick tours, travel proxies, and exception rates **without** claiming production inefficiency.

## Requirements
- Copy and metrics must state diagnostic intent.
- No automated “optimize route” execution in reference.

## Dependencies
- `application/pickingAnalysis.ts`
- Pick tasks in state

## Procedure
1. Select pick tasks from snapshot.
2. Compute descriptive stats (counts, mean travel proxy).
3. Surface TODO gates G-P1..G-P3 in UI help text.

## Business rules
- Absence of WMS data → hypotheses only.

## Verification
- Acceptance: does not claim production inefficiency.

## Acceptance
- Disclaimer strings present in module output.

## References
- [`../../research/hypotheses.md`](../../research/hypotheses.md) H-WH-08