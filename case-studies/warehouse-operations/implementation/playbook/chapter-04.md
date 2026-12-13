# Chapter 4 — W04 Dynamic Slotting

**Tag:** (N) constrained OR-style ranking · EVID-WH-004.

## Purpose
Rank **hard-feasible** storage locations; volume alone does not prove fit.

## Requirements
- Filter: dimensions, restrictions, capacity, status, safety proxies.
- Score: distance, congestion, remaining capacity (interpretable).
- Emit human-readable explanation strings (Layer F assist, not GenAI optimizer).

## Dependencies
- `domain/constraints.ts`, `application/dynamicSlotting.ts`
- Travel graph from W02

## Procedure
1. Input SKU + optional source node.
2. Reject infeasible candidates (invariant tests).
3. Return ordered list for L2 display; L3 apply via governance.

## Failure modes
- Volume-only pick → dimension mismatch failures (tested).

## Verification
- `tests/features/warehouse/invariants.test.ts` hard-constraint suite.

## Acceptance
- Infeasible locations never appear in ranked output.

## References
- [`../../processes/bpmn.md`](../../processes/bpmn.md) to-be insertion