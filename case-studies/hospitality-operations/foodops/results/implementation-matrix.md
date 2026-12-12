# FoodOps 365 — Multi-Status Implementation Matrix (Phase 7.1)

Statuses are independent. Do not equate them.

| Requirement | Documented | Domain | UI | Tested | Accepted (reference) | Pending production | Evidence |
|-------------|------------|--------|----|--------|----------------------|--------------------|----------|
| F01 Ops Center | Yes | Yes | Yes | E2E nav | Yes | Yes (tenant) | workbench F01 |
| F02 Master data | Yes | Yes | Yes | unit/UI | Yes | Yes | upsertProduct |
| F03 Procurement | Yes | Yes | Yes | T01/T02/E2E | Yes | Yes | commands + F03 |
| F04 Receiving | Yes | Yes | Yes | T01/T03/cumul/E2E | Yes | Yes | postGoodsReceipt |
| F05 Stock/transfer | Yes | Yes | Yes | T07/invariants | Yes | Yes | transferStock |
| F06 Counts | Yes | Yes | Yes | T08/invariants | Yes | Yes | count commands |
| F07 Waste | Yes | Yes | Yes | scenario D | Yes | Yes | postWaste |
| F08 POS/recipes | Yes | Yes | Yes | T04–T06 | Yes | Yes | applyPosSale |
| F09 Invoices | Yes | Yes | Yes | T01/T09 | Yes | Yes | match + ingest |
| F10 Breakfast | Yes | Yes | Yes | T11/standards | Yes | Yes | forecastBreakfast |
| F11 Exceptions | Yes | Yes | Yes | E2E/UI | Yes | Yes | exception cmds |
| F12 Analytics | Yes | Yes | Yes | analytics null test | Yes | Yes | analytics.ts |
| F13 Integration | Yes | Yes | Yes | T12 | Yes | Yes | inbox/outbox |
| F14 Governance | Yes | Yes | Yes | role sim | Yes | Yes | audit + banners |
| Scenarios A–F | Yes | Yes | Runner | Vitest | Yes | — | scenarios.ts |
| T01–T12 | Yes | — | — | Vitest | Yes* | — | acceptance.test.ts |
| Playbook 1–17 | Yes | — | — | review | Yes (docs) | — | playbook/ |
| Slides 1–12 | Yes | — | — | review | Yes (docs) | — | presentation/ |
| Live Microsoft tenant | Yes (mapped) | No | No | No | No | **Pending** | microsoft-mapping.md |
| Live PMS/POS/OCR/payment | Yes | Simulated | Simulated | Simulated | No as live | **Pending** | adapters |

\* T09 restored to document/attachment failure; snapshot schema is a separate test.

Production readiness: **NOT CLAIMED**.
