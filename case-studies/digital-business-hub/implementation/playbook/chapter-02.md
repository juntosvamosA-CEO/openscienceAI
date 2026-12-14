# Chapter 2 — Duplicate contact resolution

**Capability:** Detect and resolve duplicate `Contacts` without silent data loss.

## Prerequisites

- Columns: `dedup_hash`, `store_customer_id`, `email_normalized`
- Tab `Reconciliation exceptions` with type `duplicate_contact`

## Procedure

1. Nightly time-driven job (Europe/Berlin — confirm with Client Helix).
2. Chunk processing (500 rows) with checkpoint in `Script Properties`.
3. Match rules: exact `dedup_hash`; optional fuzzy name+email → **exception only**.
4. **Auto-merge** permitted only when `store_customer_id` matches exactly on both rows.
5. On merge: retain survivor `record_id`; log notes in exception or `Merge_Audit` tab.
6. On ambiguous match: create `Reconciliation exceptions` (`severity=medium`).
7. Write `Import logs` summary counts.

## Manual fallback

Sales lead resolves via AppSheet **Helix Exceptions** app; follow SOP on Sites.

## Verification (pilot)

- Spot-check survivor rows; zero unauthorized merges without store id match.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §2