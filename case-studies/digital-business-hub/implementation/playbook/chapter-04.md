# Chapter 4 — Order ingestion

**Capability:** Import store orders into `Orders` and `Order items`; seed production queue.

## Prerequisites

- Store export path: REST pull **or** CSV drop folder (WooCommerce REST **possible** — confirm plugin)
- Checkpoint keys in `Import logs` / `Script Properties`
- Never delete orders on failed run

## Procedure

1. Hourly trigger + optional Drive `onChange` for CSV.
2. Fetch changes since checkpoint (`store_order_id`, `modified_at`).
3. Validate schema version row in `Import_Config`.
4. Upsert header to `Orders`; lines to `Order items`.
5. Link `contact_id` via `store_customer_id` when present.
6. Initialize `Production status=queued` for new paid orders.
7. Log `success`, `partial`, or `failed` with row counts.
8. REST pagination: respect 6-minute limit; resume next run.

## Business rules

- **Do not** overwrite `paid_total_cents` from marketing imports.
- Partial file → `partial` status; finance notified.

## Manual fallback

Finance drops CSV; ops compares counts to store admin.

## References

- [`../../architecture/integrations.md`](../../architecture/integrations.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §4  
- GDOC-009 WooCommerce REST (template only)