# Slide 4: Architecture overview

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
React workbench + pure domain commands simulate transactional semantics. Synthetic adapters stand in for PMS/POS/documents.

## Diagram
```mermaid
flowchart TB
  ui[WorkbenchF01-F14] --> cmd[DomainCommands]
  cmd --> store[LocalSnapshot]
  adapt[SyntheticAdapters] --> cmd
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
