# Slide 10: Exceptions & control

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Rule-based exceptions with ownership, due dates, escalation, evidence, reopen — auditable state machine.

## Visual
```mermaid
flowchart LR
  immerse[OperationalImmersion] --> design[Architecture]
  design --> ref[LocalReference]
  ref --> pilot[PilotGates]
  pilot --> prod[ProductionPending]
```

## Speaker notes
Emphasize reference vs production. Do not present simulated integrations as live.
