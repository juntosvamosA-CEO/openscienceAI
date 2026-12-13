# Chapter 9: Procurement & receiving

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate multi-line POs with supplier selection, MOQ/pack rules, cumulative partial receipts.

## Requirements
- Draft→submit→approve/reject→simulate send.
- Multi-line PO UI with supplier filter.
- Cumulative outstanding; unauthorized over-receive rejected.
- Receipt shortfall opens RECEIPT_QTY_MISMATCH.

## Dependencies
- createPurchaseOrder
- postGoodsReceipt
- outstandingPacks

## Detailed implementation procedure
1. Select supplier and add lines.
2. Submit; manager approve; simulate send.
3. Receive accepted/rejected per line against outstanding.
4. Repeat partials until closed.

## Data contracts
- PO line: productId, supplierProductId, quantityPacks, unitPriceMinor, currency
- GR line: acceptedPacks, rejectedPacks, purchaseOrderLineId

## Business rules
- Human approval required before send.
- No real supplier email/API in reference.

## Workflow diagram
```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted
  submitted --> approved
  submitted --> rejected
  approved --> sent_simulated
  sent_simulated --> partially_received
  partially_received --> closed
```

## Failure modes
- Over-receive
- Receive on draft PO
- T03 mid-line failure

## Verification procedures
- T01 T03
- Playwright procurement/receiving

## Acceptance criteria
- Partial receive updates stock by accepted only; exception owned.

## Production-only dependencies
- Supplier EDI/email connector
- Approval thresholds

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
