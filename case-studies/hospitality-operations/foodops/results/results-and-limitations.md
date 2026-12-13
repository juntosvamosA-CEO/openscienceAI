# Results and Limitations — FoodOps 365 (Phase 7.1)

## Reference results (verified locally)

- Domain invariants for transfer, cumulative receiving, counts, POS, invoices, breakfast standards.
- Acceptance T01–T12 with T09 restored to document/attachment failure.
- 74 Vitest tests green (10 files) including evidence schema.
- Playwright E2E: 4/4 passed (desktop + mobile viewport) for form-driven PO→receive→exception.
- F01–F14 operable via forms/tables; analytics returns `n/a` when denominators missing.

## Explicit limitations

- Browser role simulation ≠ production authorization.
- localStorage single-writer snapshot ≠ Dataverse transactions.
- Synthetic adapters ≠ live PMS/POS/OCR/payment.
- No measured hotel ROI, SLA, or go-live approval in this repository.
- PDF export of executive deck is optional/manual — Markdown slides are the navigable artifact.

## Production-only remaining work

Tenant provisioning, ALM, real connectors, security reviews, UAT on property data, Gate 6 go/no-go — **Pending**.
