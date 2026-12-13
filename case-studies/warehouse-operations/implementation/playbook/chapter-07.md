# Chapter 7 — W07 Exceptions

**Tag:** (M) incident workflow · (N) audit trail for L3.

## Purpose
Lifecycle for operational exceptions with history suitable for control-room review.

## Requirements
- States: open → assigned → investigating → resolved/closed/escalated.
- Append-only history entries on transitions.
- Link severity to control-room prioritization.

## Dependencies
- `application/exceptions.ts`
- Commands for state transitions

## Procedure
1. Create exception from task failure or manual seed.
2. Transition with role check (synthetic roles).
3. Display timeline in UI.

## Verification
- Acceptance: audit history retained.

## Acceptance
- History length increases monotonically on transitions.

## References
- [`../../processes/bpmn.md`](../../processes/bpmn.md) exception subprocess