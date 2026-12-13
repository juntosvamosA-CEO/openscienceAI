# Chapter 7: POS integration

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Define synthetic POS event handling: book, cancel, map recipes, quarantine unmapped items.

## Requirements
- Idempotent externalId apply.
- Effective-dated PosRecipeMapping.
- Cancellation compensates theoretical consumption without deleting history.
- Unmapped items quarantine + UNMAPPED_POS exception.

## Dependencies
- applyPosSale
- synthetic POS adapter
- recipe versions

## Detailed implementation procedure
1. Receive item_booked event.
2. Resolve mapping for businessDate.
3. If missing → quarantine; stop.
4. Apply consumption movements; store recipeVersionIdApplied.
5. On cancel → locate original; reverse open theoretical entries.

## Data contracts
- Event: {externalId, posItemId, outletId, quantity, cancelled?, cancelsExternalId?}
- Outlet must match on cancel.

## Business rules
- Never equate theoretical use to physical count.
- Preserve original recipe version on past sales (T06).

## Workflow diagram
```mermaid
sequenceDiagram
  POS->>FoodOps: item_booked
  FoodOps->>FoodOps: map recipe
  alt unmapped
    FoodOps->>FoodOps: quarantine
  else mapped
    FoodOps->>FoodOps: consume
  end
```

## Failure modes
- Duplicate externalId silent double consume (prevented).
- Cancel without original → quarantine.

## Verification procedures
- T04 T05 T06

## Acceptance criteria
- Cancel net zero theoretical impact; unmapped quarantined.

## Production-only dependencies
- Vendor webhook signature validation
- Rate limits
- Shift close reconciliation API

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
