# ADR-HUB-004 — Sheets-native dashboards; exclude Looker Studio baseline

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-HUB-004 |
| **Status** | Accepted (design engagement) |
| **Date** | 2026-12-14 |
| **Case study** | Client Helix — Digital Business Operations Hub |

## Context

The legacy README sketch referenced Looker Studio for executive KPI portals. Client Helix leadership asked for **one place** to edit assumptions (KPI definitions, targets) and see charts without learning a second BI product. Looker Studio adds connector permissions, refresh scheduling, and broken-chart risk when Sheet schema tabs rename.

## Decision

1. **Executive and marketing dashboards** are implemented as:  
   - Governed **Sheets tabs** with charts, pivot tables, and sparklines (`Management_Summary`, `Marketing_Weekly`).  
   - **Google Sites** pages embedding those charts and linking to SOPs.  
2. **Looker Studio is excluded** from the Phase 10 baseline. Revisit only if:  
   - Client Helix hires analytics staff who want governed semantic layers, or  
   - Sheet chart performance degrades beyond acceptable load times (measure; currently Pending).  
3. **`KPI definitions`** tab is the semantic layer — versioned formulas documented in [`kpi-formulas.md`](../architecture/kpi-formulas.md).

## Consequences

### Positive

- KPI logic visible in Sheets (+ formula audit trail).  
- Fewer OAuth connectors and sharing models to admin.  

### Negative

- Mobile executive experience weaker than a dedicated BI app.  
- Complex cross-filter exploration limited vs Looker — acceptable for weekly cadence design target.

## Related

- ADR-HUB-001  
- [`../architecture/sites-and-appsheet.md`](../architecture/sites-and-appsheet.md)