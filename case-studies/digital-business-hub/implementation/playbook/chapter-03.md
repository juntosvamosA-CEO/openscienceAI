# Chapter 3 — Opportunity assignment and follow-up

**Capability:** Promote qualified leads to `Opportunities` with ownership and task SLAs.

## Prerequisites

- `Leads`, `Opportunities`, `Tasks`, `Consent records` (sales outreach purpose)
- Round-robin table: `Assignment_Rules` (`owner_email`, active flag)

## Procedure

1. Trigger: lead `status=qualified` (AppSheet or coordinator action) or manual create.
2. Block if `duplicate_of` set or consent denies sales outreach.
3. Insert `Opportunities` (`stage=discovery`); assign `owner_email` from round-robin.
4. Stamp `assigned_at`; increment round-robin pointer.
5. Create `Tasks` from stage SLA table (due dates — business days).
6. Refresh pipeline pivot range (no Looker).

## Business rules

- Assignment notifications are **transactional/service** emails — not newsletters.
- Invalid assignee email → coordinator queue task.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §3  
- [`../appsheet/security-filters.md`](../appsheet/security-filters.md) — Leads app