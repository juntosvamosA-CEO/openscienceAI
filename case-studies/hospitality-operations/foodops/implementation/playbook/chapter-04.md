# Chapter 4: Dataverse data model

**Document class:** Sanitized implementation playbook derivative (SRC-FOPS-002). **Not deployment evidence.**

## Purpose and scope
Entity relationships, keys, versioning, fixed-point quantities — mapped conceptually; local types are the reference implementation.

## Requirements
- Align to Phase 7 functional modules and transactional invariants.
- Preserve anonymization; synthetic data only in this repository.

## Dependencies
- Local FoodOps domain commands and fixtures (`src/features/hospitality/foodops/`).
- Proposed Microsoft mapping documented separately — not deployed here.

## Detailed implementation procedure (reference)
1. Validate role, property, quantities, units, and idempotency at the command boundary.
2. Stage related movements/exceptions in memory; commit atomically or roll back.
3. Emit outbox/integration events only after successful commit where applicable.
4. Record audit entries with correlation ids.

## Data contracts
- Fixed-point micro-units for quantities; integer minor currency units.
- Explicit UTC timestamps and property business dates.
- Idempotency: same key + same payload → original result; same key + different payload → reject.

## Business rules
- Partial receipts never auto-close full ordered quantity.
- Theoretical consumption ≠ physical stock.
- Finance approval never executes payment.
- Breakfast forecast never posts physical inventory.

## Workflow
```mermaid
flowchart TD
  cmd[Command] --> validate[Validate]
  validate -->|ok| apply[Apply atomically]
  validate -->|fail| reject[Reject / quarantine]
  apply --> audit[Audit + outbox]
```

## Failure modes
- Mid-command failure → no partial ledger writes.
- Missing mapping / bad attachment → quarantine + exception.
- Notification failure after commit → retry notification only.

## Verification procedures
- Vitest acceptance T01–T12 and invariant suite.
- Scenario runners A–F.
- Browser E2E form workflows where configured.

## Acceptance criteria (reference)
- Behavior demonstrated via domain tests and operable UI forms.
- Claims classified per GOV-005/006; production validation Pending.

## Production-only dependencies
- Live Microsoft 365 tenant, Dataverse plug-ins, real PMS/POS connectors, OCR, bank payment — **Pending production**.

## References
- Phase 7 implementation brief (SRC-FOPS-001/002 sanitized recovery).
- `docs/decisions/ADR-0008` (if present) and FoodOps evidence register.

