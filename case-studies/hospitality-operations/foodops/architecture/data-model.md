# Data Model — FoodOps 365 (Reference)

> **Document ID:** FOPS-DOC-ARCH-003 · **Version:** 1.1 · **Date:** 2026-12-13  
> **Dictionary:** [`../data/data-dictionary.md`](../data/data-dictionary.md)

---

## Core aggregates (conceptual)

| Aggregate | Responsibility |
|-----------|----------------|
| Product / Recipe / POS mapping | Master data governance (F02) |
| PurchaseOrder / GoodsReceipt | Cumulative receiving, open balance |
| StockLedger / Transfer / Count | Paired movements; adjustment audit |
| WasteEvent | Cost attribution + evidence |
| PosConsumptionEvent | Recipe-versioned theoretical use |
| SupplierInvoice | Three-way match simulation |
| BreakfastPlan | Cover aggregates + standards |
| ExceptionCase | Ownership, due dates, escalation |
| IntegrationMessage | Inbox/outbox, replay |

Money fields use **integer cents** in domain logic. Snapshot persistence is single-writer localStorage in the reference UI — not a multi-user transactional store.

## Non-claims

Schemas here are laboratory contracts. Production Dataverse tables and connector payloads remain Pending design confirmation with IT.
