# Exception State Machine

`OPEN → ACKNOWLEDGED → IN_PROGRESS → WAITING_EXTERNAL | RESOLVED → CLOSED` with `REOPENED → IN_PROGRESS`.  
Escalation is derived from due date (flag), not destructive state replacement.
