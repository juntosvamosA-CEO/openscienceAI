# Slide 9: Breakfast demand

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Versioned standards + service date + covers → need − on-hand − inbound outstanding → pack suggestions → human draft PO.

## Diagram
```mermaid
flowchart TD
  covers[Covers] --> need[IngredientNeed]
  need --> sugg[Suggestions]
  sugg --> draft[HumanDraftPO]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
