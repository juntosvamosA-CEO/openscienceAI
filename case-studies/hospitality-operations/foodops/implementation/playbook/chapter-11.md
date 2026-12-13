# Chapter 11: Inventory & theoretical consumption

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Maintain append-only ledger, paired transfers, waste, count adjustments, and theoretical consumption separation.

## Requirements
- Paired transfer_out/transfer_in with idempotency.
- Physical projection exclude/include theoretical via flag.
- Count adjustments once; offline conflict.
- Waste with optional costMinor.

## Dependencies
- transferStock
- postWaste
- approveCountAdjustment
- projectStockBaseMicro

## Detailed implementation procedure
1. Inspect balances by product/location.
2. Transfer with validated qty/locations.
3. Record waste with reason/evidence.
4. Count → sync → manager approve adjustments.

## Data contracts
- InventoryMovementType set
- correlationId links paired transfers

## Business rules
- Do not sum mixed base units across SKUs in KPIs.
- Insufficient stock rejects transfer.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter11Input] --> b[Chapter11Process]
  b --> c[Chapter11Output]
```

## Failure modes
- Single-sided transfer
- Double count post

## Verification procedures
- T07 T08
- invariants transfer/count

## Acceptance criteria
- Ledger reconstructible; theoretical separate from physical.

## Production-only dependencies
- Warehouse barcode scanners
- Cycle count policy

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
