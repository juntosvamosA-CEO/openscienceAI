# Chapter 16: Troubleshooting & migration

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate inbox/outbox replay, quarantine, reconciliation and synthetic migration previews.

## Requirements
- Replay quarantined/failed events.
- Reconcile after controlled review.
- Migration preview counts; reset/export/import snapshots.
- Reject invalid schemas/duplicate ids.

## Dependencies
- replayQuarantinedEvent
- reconcileIntegrationEvent
- localStore

## Detailed implementation procedure
1. Inspect inbox state.
2. Replay → retrying; reconcile → applied.
3. Retry failed outbox without stock mutation.
4. Import snapshot with validation.

## Data contracts
- IntegrationEventState
- StoredSnapshot schemaVersion 1.0.0

## Business rules
- No ERP export from reference.
- Id sequence hydrated after import.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter16Input] --> b[Chapter16Process]
  b --> c[Chapter16Output]
```

## Failure modes
- Blind retry of non-idempotent actions
- Import duplicate ids

## Verification procedures
- T09 T12
- persistence tests
- import E2E

## Acceptance criteria
- Replay/reconcile operable; invalid import rejected.

## Production-only dependencies
- Azure Service Bus / Event Grid
- Migration runbooks

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
