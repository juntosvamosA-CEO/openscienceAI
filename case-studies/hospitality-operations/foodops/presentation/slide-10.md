# Slide 10: Exceptions & control

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Owned exceptions with evidence, escalation and reopen; closure ratio is a proxy, not timed SLA.

## Diagram
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> RESOLVED
  RESOLVED --> CLOSED
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
