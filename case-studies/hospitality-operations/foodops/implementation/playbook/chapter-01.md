# Chapter 1: Fundamental decisions & ownership

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Establish ownership boundaries between FoodOps, PMS, POS and accounting systems of record for an anonymized hospitality property.

## Requirements
- FoodOps owns F&B master data, procurement, inventory ledger, theoretical consumption, breakfast suggestions, supplier invoice staging.
- PMS remains authoritative for reservations and cover aggregates.
- POS remains authoritative for sold items; FoodOps maps recipes only.
- Accounting remains authoritative for payment; FoodOps never executes bank payment.

## Dependencies
- Property identity PROP-EU-001 (synthetic)
- Role simulation enum in reference app
- Proposed Microsoft Entra/Dataverse security (Pending production)

## Detailed implementation procedure
1. Document system-of-record matrix for each entity class.
2. Register export/license gates before any tenant copy of proprietary schema.
3. Implement command-level role checks (not UI hiding alone).
4. Publish simulation banners on every workbench surface.

## Data contracts
- Entity ownership table: Product/Supplier/PO/GR/InvoiceMatch → FoodOps; Reservation → PMS; SaleEvent → POS; GL payment → Accounting.
- Correlation ID required on every inventory movement.

## Business rules
- No silent overwrite of POS or PMS source totals.
- Deactivate master data rather than hard-delete when history exists.
- Cross-property access denied in simulation.

## Workflow diagram
```mermaid
flowchart LR
  pms[PMS] --> covers[CoverAggregates]
  pos[POS] --> sales[SaleEvents]
  food[FoodOps] --> ledger[InventoryLedger]
  acct[Accounting] --> pay[Payments]
```

## Failure modes
- Misassigned ownership → duplicate postings across systems.
- Missing license gate → blocked ALM promotion (production).

## Verification procedures
- Review ownership matrix in architecture/overview.md.
- T10 cross-property denial.

## Acceptance criteria
- Ownership matrix published and reviewed.
- Reference role checks enforced on commands.

## Production-only dependencies
- Entra ID app registration
- Dataverse security roles
- DLP / export approval

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
