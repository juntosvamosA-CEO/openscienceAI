# Slide 7: Invoice capture & match

**Status:** Sanitized executive presentation recovery (SRC-FOPS-001). No client identity.

## Narrative
Synthetic document ingest, confidence staging, PO↔receipt↔invoice match, finance approval simulation, no payment.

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
