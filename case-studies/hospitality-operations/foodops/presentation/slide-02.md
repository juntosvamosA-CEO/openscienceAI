# Slide 2: Operational problem

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Fragmented recording across stock, POS, supplier documents and breakfast planning creates exception lag and weak provenance. Observations are qualitative unless separately evidenced.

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
