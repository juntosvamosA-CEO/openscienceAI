# Slide 8: Stock & POS consumption

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Append-only ledger; paired transfers; theoretical consumption with cancel compensation; theoretical ≠ physical.

## Diagram
```mermaid
flowchart LR
  sale[POSSale] --> theo[TheoreticalUse]
  cancel[Cancel] --> rev[Compensation]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
