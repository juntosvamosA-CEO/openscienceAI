# Requirements Traceability Matrix (excerpt)

| Req ID | Observation / need | Hypothesis | Method | ADR / design | Test | Evidence |
|--------|--------------------|------------|--------|--------------|------|----------|
| REQ-FOPS-001 | Manual PO/receipt mismatch handling | Atomic receipt + exception | Domain command | ADR-0008 | T01,T03 | EVID-FOPS-001 |
| REQ-FOPS-002 | POS sale/cancel integrity | Versioned recipe + reversal | POS command | ADR-0008 | T04,T05,T06 | EVID-FOPS-002 |
| REQ-FOPS-003 | Breakfast covers → purchase suggestion | Aggregate-only PMS adapter | Forecast | ADR-0008 | T11 | EVID-FOPS-003 |
| REQ-FOPS-004 | Invoice 3-way match without payment | Match engine + finance gate | Invoice commands | ADR-0008 | T01 | EVID-FOPS-004 |
| REQ-FOPS-005 | Notification failure isolation | Outbox separate from ledger | Outbox | ADR-0008 | T12 | EVID-FOPS-005 |
