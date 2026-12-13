# Chapter 8: PMS breakfast feeds

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Ingest read-only breakfast cover aggregates without guest PII.

## Requirements
- Property/date/service/adult/child covers only.
- Compare aggregate to official-report equivalent when available.
- No guest names, rooms, or identity documents.

## Dependencies
- createSyntheticPmsAdapter
- forecastBreakfast

## Detailed implementation procedure
1. Fetch aggregate for service date.
2. Optionally compare to report fixture; record mismatch exception if diverge.
3. Pass covers into forecast; do not post stock.

## Data contracts
- BreakfastCoverAggregate schema
- source: pms_aggregate | official_report_equivalent

## Business rules
- Forecast covers are not served covers for KPI purposes.
- Children weighted at 0.5 adult-equivalent in reference formula (documented).

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter8Input] --> b[Chapter8Process]
  b --> c[Chapter8Output]
```

## Failure modes
- Using forecast as served in cost/cover KPI (corrected to unavailable).

## Verification procedures
- T11
- analytics breakfast_cost_per_cover unavailable

## Acceptance criteria
- Forecast does not mutate movements; KPI honesty documented.

## Production-only dependencies
- PMS vendor API contract
- Report equivalence sign-off

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
