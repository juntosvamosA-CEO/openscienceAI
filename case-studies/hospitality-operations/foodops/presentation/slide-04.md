# Slide 4: Architecture overview

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Local React workbench + pure domain commands simulate Dataverse/Custom API semantics. Adapters are synthetic. See architecture/overview.md.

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
