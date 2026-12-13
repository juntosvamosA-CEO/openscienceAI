# Slide 7: Invoice capture & match

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Select PO and receipt, edit extracted lines, three-way match, finance approve simulation — never payment.

## Diagram
```mermaid
flowchart TD
  doc[Document] --> edit[EditFields]
  edit --> match[ThreeWayMatch]
  match --> fin[FinanceApproveSim]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
