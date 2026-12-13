# Slide 2: Operational problem

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Fragmented F&B recording across stock, POS, supplier documents and breakfast planning creates exception lag. Qualitative immersion informs scope; metrics remain Pending until measured.

## Diagram
```mermaid
flowchart TD
  frag[FragmentedTools] --> lag[ExceptionLag]
  lag --> risk[WeakProvenance]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
