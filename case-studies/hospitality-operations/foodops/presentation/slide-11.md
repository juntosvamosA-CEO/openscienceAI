# Slide 11: Governance & security

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Simulated browser roles only. Production Entra/Dataverse security, DLP and export gates remain Pending.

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
