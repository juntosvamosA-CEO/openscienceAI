# ADR-HUB-003 — Meta Ads CSV import first; API conditional

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-HUB-003 |
| **Status** | Accepted (design engagement) |
| **Date** | 2026-12-14 |
| **Case study** | Client Helix — Digital Business Operations Hub |

## Context

Client Helix runs Meta Ads for prospecting and retargeting. Marketing needs campaign-level spend and performance in the same hub as order-based ROAS. Meta Marketing API access requires Business Manager roles, app review for some permissions, token rotation, and rate limits — overhead a small team may not sustain on day one.

Manual exports from Ads Manager are error-prone but **zero-code** and sufficient for weekly leadership cadence.

## Decision

1. **Phase A (baseline):** Scheduled **CSV export import** from Meta Ads Manager into `Advertising spend` / `Campaign performance` via Drive drop folder + Apps Script parser.  
2. **Phase B (conditional):** Enable **Marketing API** only when all gates pass:  
   - Named Meta technical owner at Client Helix  
   - Documented system user token storage in Script Properties / Secret Manager (if Cloud project used)  
   - Idempotent daily job proven under Apps Script 6-minute limit with pagination  
   - Fallback to CSV path remains documented and tested quarterly  
3. **Attribution rule:** Meta-reported purchase/conversion values are **platform-attributed**, not unique transactions. They **must not** be summed with Google Ads attributed conversions as unique order counts (see `kpi-formulas.md`).

## Consequences

### Positive

- Fastest time-to-value for weekly reporting.  
- Avoids premature OAuth/app review dependency.  

### Negative

- CSV lag (human export cadence) hurts `data freshness` KPI unless automated API follows.  
- Column rename in Ads Manager breaks parsers — versioned import mappings in `Import logs`.

## Related

- [`../architecture/integrations.md`](../architecture/integrations.md)  
- ADR-HUB-004