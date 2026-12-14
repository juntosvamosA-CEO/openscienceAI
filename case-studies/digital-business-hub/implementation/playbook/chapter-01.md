# Chapter 1 — Lead capture and qualification

**Capability:** Inbound lead intake via Google Forms (or future webhook) into governed `Contacts` and `Leads`.

## Prerequisites

- Master workbook tabs: `Contacts`, `Leads`, `Tasks`, `Import logs` per [`../../architecture/data-model.md`](../../architecture/data-model.md)
- Form linked to response sheet or direct `onFormSubmit` target
- Workspace group `hub-sales` for alert recipients

## Procedure

1. Create Form fields: email, phone, product interest, budget band, timeline, honeypot (hidden).
2. Bind `onFormSubmit` Script: reject empty email/phone; fail honeypot silently.
3. Normalize email (`email_normalized`); compute `dedup_hash`.
4. Upsert `Contacts`; insert `Leads` with `status=new`.
5. Compute `qualification_score` from rubric table tab (no LLM).
6. Create optional `Tasks` (“First touch”) per SLA table.
7. `MailApp` alert to on-duty coordinator (rotate via `Duty_Roster` tab).
8. Append `Import logs` row `success` or route to `Leads_Staging` on failure.

## Business rules

- Design target alert &lt; 2 minutes — **measure in pilot only** (EVID-HUB-002).
- Do not send promotional content from this handler.

## Verification (pilot)

- T-HUB-01, T-HUB-02 in [`../../documents/13-validation-experimental-results.md`](../../documents/13-validation-experimental-results.md)

## References

- [`../../architecture/workflows.md`](../../architecture/workflows.md) §1  
- GDOC-002 triggers ([`../../documents/14-references-methodology-register.md`](../../documents/14-references-methodology-register.md))