# Slide 6: Purchasing & receiving

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Multi-line PO with supplier selection → approve → simulate send → cumulative partial receive with mismatch exceptions.

## Diagram
```mermaid
flowchart LR
  po[MultiLinePO] --> appr[Approve]
  appr --> recv[PartialReceive]
  recv --> exc[MismatchException]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
