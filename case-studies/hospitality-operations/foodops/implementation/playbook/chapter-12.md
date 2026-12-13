# Chapter 12: Breakfast replenishment

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Forecast ingredient need from versioned standards and outstanding inbound; human-approved suggestions only.

## Requirements
- Configurable BreakfastConsumptionStandard.
- Service date input.
- Inbound = outstanding packs after partial receipts.
- Approve suggestions → draft PO only (no auto-send).

## Dependencies
- upsertBreakfastStandard
- forecastBreakfast
- approveBreakfastSuggestionsAsDraftPo

## Detailed implementation procedure
1. Maintain standards per product.
2. Enter covers + safety factor + service date.
3. Review need/on-hand/inbound/suggested packs.
4. Human approve to draft PO.

## Data contracts
- perCoverBaseMicro, safetyFactorMicro
- suggestedPacks rounded to MOQ

## Business rules
- Reservations/forecast never post physical stock.
- Inactive products/suppliers excluded.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter12Input] --> b[Chapter12Process]
  b --> c[Chapter12Output]
```

## Failure modes
- Hard-coded coefficients (removed in 7.1).
- Auto-ordering without approval.

## Verification procedures
- T11
- inbound outstanding invariant

## Acceptance criteria
- Standards editable; draft PO requires human approval.

## Production-only dependencies
- Official consumption standards approval
- Cutoff calendars

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
