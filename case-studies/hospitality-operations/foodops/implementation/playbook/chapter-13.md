# Chapter 13: Exceptions & control engine

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate the exception state machine with ownership, evidence, escalation and reopen.

## Requirements
- States OPEN→ACKNOWLEDGED→IN_PROGRESS→RESOLVED→CLOSED / REOPENED.
- Assignable ownerRole.
- Evidence refs on resolve.
- Escalation flag auditable.

## Dependencies
- assignExceptionOwner
- resolveException
- escalateException

## Detailed implementation procedure
1. Create via domain rules (receipt mismatch, unmapped POS, invoice fail, doc fail).
2. Assign owner; acknowledge; work; resolve with evidence; close.
3. Reopen if needed; escalate when overdue.

## Data contracts
- FoodOpsException fields
- dueAtUtc for proxy closure ratio

## Business rules
- Escalation does not destroy state history.
- Closure ratio is not timed SLA.

## Workflow diagram
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> IN_PROGRESS
  IN_PROGRESS --> RESOLVED
  RESOLVED --> CLOSED
  CLOSED --> REOPENED
```

## Failure modes
- Close before resolve

## Verification procedures
- Exception UI E2E
- reopen_rate metric

## Acceptance criteria
- Full lifecycle operable with evidence.

## Production-only dependencies
- Teams adaptive cards
- SLA clocks

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
