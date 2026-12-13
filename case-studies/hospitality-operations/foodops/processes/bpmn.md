# BPMN (Mermaid) — Core F&B Recording Flows

**Document class:** Prospective process model for reference orchestration.

## Purchase → Receive → Match
```mermaid
flowchart TD
  draft[DraftPO] --> submit[Submit]
  submit --> approve{Approve?}
  approve -->|yes| send[SimulateSend]
  approve -->|no| reject[Rejected]
  send --> receive[PostGoodsReceipt]
  receive --> shortfall{Shortfall?}
  shortfall -->|yes| exc[ExceptionOPEN]
  shortfall -->|no| close[POClosed]
  receive --> invoice[ThreeWayMatch]
  invoice --> fin{Matched and clear?}
  fin -->|yes| staged[Staged]
  fin -->|no| invExc[InvoiceException]
  staged --> finApp[FinanceApproveSimulated]
```

## Exception lifecycle
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> IN_PROGRESS
  IN_PROGRESS --> WAITING_EXTERNAL
  IN_PROGRESS --> RESOLVED
  WAITING_EXTERNAL --> RESOLVED
  RESOLVED --> CLOSED
  CLOSED --> REOPENED
  REOPENED --> IN_PROGRESS
```
