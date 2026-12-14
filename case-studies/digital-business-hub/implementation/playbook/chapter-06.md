# Chapter 6 — Post-purchase communication

**Capability:** Separate **transactional** order/shipment messages from **marketing** outreach.

## Prerequisites

- Store plugin sends order confirmations (SoR)
- Hub `Email_Log` tab; `Consent records` for marketing purposes
- Template classification table (`Template_Catalog`: transactional | ops | marketing)

## Procedure

1. Trigger: order import sees `payment_status=paid` or production `ready`.
2. **Transactional:** rely on store — hub does not duplicate receipt unless ops template approved.
3. **Ops transactional** (delay notice): Script may send only if template row says `ops` and order id present.
4. **Marketing:** require `Consent records` purpose `marketing_email` = granted — otherwise **stop**.
5. Log each hub-sent message in `Email_Log` (type, order id, timestamp).
6. Batch sends respect `MailApp` quotas.

## Business rules

- No bulk promotional MailApp from Script.
- Withdrawing marketing consent does not block store shipment emails.

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §6