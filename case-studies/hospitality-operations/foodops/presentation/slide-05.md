# Slide 5: Master data & recipes

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Products, packs, MOQ, price history, versioned recipes and POS mappings with effective dating; deactivate rather than hard-delete.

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
