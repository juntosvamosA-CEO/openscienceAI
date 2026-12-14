# Chapter 5 — Production and delivery updates

**Capability:** Shop-floor and logistics status via AppSheet with state machine validation.

## Prerequisites

- AppSheet apps: **Helix Production**, **Helix Fulfillment** ([`../../architecture/sites-and-appsheet.md`](../../architecture/sites-and-appsheet.md))
- `Production status`, `Fulfillment` tabs with `record_version`

## Procedure

1. Users in `hub-ops` edit allowed transitions only (AppSheet actions or allowed values).
2. Optional lightweight Script `onEdit` validator for illegal state jumps (e.g. `shipped` → `queued`).
3. Stamp `updated_at` and `updated_by` on success.
4. Stale `record_version` → show conflict message; user refreshes.
5. Optional Chat webhook stub — **Pending** Client Helix enablement.

## Business rules

- Cancelled orders cannot move to in-production without admin exception.
- Financial columns on `Orders` read-only in AppSheet.

## Manual fallback

End-of-day batch update by production lead — discouraged; log reason in `Tasks`.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §5  
- [`../appsheet/security-filters.md`](../appsheet/security-filters.md)