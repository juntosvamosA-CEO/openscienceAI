# Chapter 4: Dataverse data model

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Map the local FoodOps typed model to a proposed Dataverse schema for transactional F&B operations.

## Requirements
- Tables for Product, Supplier, SupplierProduct, PO, POLine, GoodsReceipt, Movement, Exception, Invoice.
- Alternate keys for external POS/PMS ids.
- Integer currency minor units and quantity micro-units.

## Dependencies
- Local types.ts as semantic reference
- Dataverse plug-in / Custom API for atomic posts (proposed)

## Detailed implementation procedure
1. Model 1:1 logical entities from domain/types.ts.
2. Define relationships: PO 1-N Line; GR N-1 PO; Movement N-1 Location/Product.
3. Add status choice columns matching PurchaseOrderStatus and ExceptionState.
4. Index idempotencyKey as alternate key.

## Data contracts
- quantityBaseMicro: Int64
- netPriceMinor: Int32
- businessDate: DateOnly
- occurredAtUtc: DateTime

## Business rules
- Append-only movements; compensating entries for corrections.
- RecipeVersion retained on PosSaleEvent.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter4Input] --> b[Chapter4Process]
  b --> c[Chapter4Output]
```

## Failure modes
- Floating money fields → rounding disputes.
- Missing alternate key → duplicate integration apply.

## Verification procedures
- data/data-dictionary.md
- seedState fixtures compile.

## Acceptance criteria
- Dictionary covers required entities; local types compile.

## Production-only dependencies
- Dataverse table creation
- Plug-in registration for transactions

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
