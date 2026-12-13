# Chapter 10: Supplier invoices & 3-way match

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Stage supplier documents, edit extracted fields, match PO↔receipt↔invoice, block finance approval on unresolved issues.

## Requirements
- Select specific PO and GR (not first-only).
- Editable qty/price/tax/description.
- Duplicate documentHash → exception.
- Attachment failure quarantines (T09).
- No bank payment.

## Dependencies
- threeWayMatchInvoice
- ingestSupplierDocument
- approveInvoiceSimulated

## Detailed implementation procedure
1. Ingest document metadata.
2. Select PO/GR; edit lines; run match.
3. If matched and no open receipt exceptions → staged.
4. Finance approve simulated record only.

## Data contracts
- documentHash, extractionConfidenceMicro, matchResult enum

## Business rules
- Open RECEIPT_QTY_MISMATCH blocks auto-approve.
- Partial receipt may yield partial_receipt_pending.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter10Input] --> b[Chapter10Process]
  b --> c[Chapter10Output]
```

## Failure modes
- Matching wrong GR to PO
- Approving exception status

## Verification procedures
- T01 T09
- invoice UI selection E2E

## Acceptance criteria
- Editable match path; payment never executed.

## Production-only dependencies
- AI Builder invoice model
- AP system handoff

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
