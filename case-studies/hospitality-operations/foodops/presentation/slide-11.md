# Slide 11: Governance & security

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Simulated browser roles; private repo; no credentials; audit trail for reference actions.

## Diagram
```mermaid
flowchart LR
  role[SimulatedRole] --> cmd[CommandAuthZ]
  cmd --> audit[AuditTrail]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
