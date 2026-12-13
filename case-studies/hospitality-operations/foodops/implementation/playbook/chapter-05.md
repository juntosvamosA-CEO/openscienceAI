# Chapter 5: Transactional operations

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Specify the command boundary for atomic inventory and document operations in the reference and proposed Dataverse target.

## Requirements
- Validate role, property, quantities, units, idempotency before mutate.
- Commit all related movements/exceptions or none.
- Separate outbox notifications from committed stock.

## Dependencies
- commands.ts
- validation.ts
- idempotencyRecords

## Detailed implementation procedure
1. Begin command; validate inputs.
2. Stage pending movements/exceptions in memory.
3. On injected failure before commit → throw; no array push.
4. On success push + remember idempotency fingerprint.
5. Enqueue outbox after commit when needed.

## Data contracts
- Idempotency: same key+hash → replay; same key+different hash → reject.
- failAfterLineIndex supported only in reference for T03.

## Business rules
- Notification failure must not roll back stock.
- Over-receive blocked unless explicitly authorized.

## Workflow diagram
```mermaid
flowchart TD
  cmd[Command] --> val[Validate]
  val -->|ok| stage[Stage]
  stage --> commit[AtomicCommit]
  stage -->|fail| roll[Rollback]
  commit --> out[Outbox]
```

## Failure modes
- Partial GR lines posted
- Transfer without paired in/out
- Key reuse with different payload

## Verification procedures
- T01–T03, T07, T12
- invariants.test.ts

## Acceptance criteria
- All atomicity tests green; rollback audit recorded.

## Production-only dependencies
- ExecuteTransaction or synchronous Custom API
- Outbox processor with retry policy

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
