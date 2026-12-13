# Slide 5: Master data & recipes

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Products, packs, MOQ, price history, versioned recipes and effective-dated POS mappings; deactivate instead of hard-delete.

## Diagram
```mermaid
flowchart LR
  prod[Products] --> pack[SupplierPacks]
  recipe[RecipeVersions] --> map[POSMappings]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
