# Chapter 14: Analytics & reporting

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Publish honest KPIs with formulas, denominators, units and availability classification.

## Requirements
- inventory_accuracy, stockout_rate (proxy), waste_value, mapping coverage, supplier variance, reopen_rate, freshness.
- breakfast_cost_per_cover unavailable until served covers + COGS exist.
- waste_quantity unavailable as cross-SKU total.

## Dependencies
- computeFoodOpsAnalytics

## Detailed implementation procedure
1. Compute each metric independently.
2. Set availability available|proxy|unavailable.
3. Render n/a when value null.

## Data contracts
- MetricValue {key,label,value,unit,definition,denominator,limitation,availability}

## Business rules
- Never display 0 for undefined.
- Never sum incompatible physical units.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter14Input] --> b[Chapter14Process]
  b --> c[Chapter14Output]
```

## Failure modes
- Labeling proxy as SLA
- Using forecast as served

## Verification procedures
- analytics unit tests
- F12 UI

## Acceptance criteria
- All metrics documented; breakfast cost unavailable.

## Production-only dependencies
- Power BI semantic model
- Served-cover fact table

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
