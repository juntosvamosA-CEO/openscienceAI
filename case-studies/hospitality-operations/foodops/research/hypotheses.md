# Research Questions & Hypotheses — FoodOps 365

> **Document ID:** FOPS-RES-002 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Research hypotheses — classified by verification status.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Hypothesis Framework

Each hypothesis below follows the structure: **observation → research question → testable hypothesis → verification status**. Hypotheses are classified using the portfolio evidence taxonomy: `Directly Observed`, `Tested`, `Proposed`, or `Pending`.

---

## H1 — Atomic Goods-Receipt Posting

**Observation:** Delivery receipt recording across disconnected systems creates a window where partial writes can leave the stock ledger in an inconsistent state.

**Research question (RQ-1):** Can atomic domain commands eliminate partial ledger corruption under injected mid-receipt failure?

**Hypothesis:** If goods-receipt posting is implemented as an all-or-nothing atomic operation, then injecting a failure after partial line processing results in zero committed inventory changes — no phantom stock is created.

**Test:** Vitest T03 — `postGoodsReceipt` with `failAfterLineIndex` injection. Asserts that inventory balances return to pre-receipt state after failure.

**Status:** `Tested` — `EVID-FOPS-001`. The reference prototype demonstrates complete rollback on failure. Production equivalence requires Dataverse `ExecuteTransaction` (Pending).

---

## H2 — Non-Destructive POS Cancellation

**Observation:** POS cancellation handling was not observed as systematically linked to recipe-based consumption reversal. If cancellations are not propagated, theoretical consumption diverges from actual.

**Research question (RQ-2):** Can POS sale cancellation reverse theoretical ingredient consumption while preserving the original sale's recipe version for auditability?

**Hypothesis:** If cancellation is implemented as a linked reversal (via `cancelledBySaleId`) that preserves the original recipe version ID, then consumption is reversed without rewriting the original transaction's history.

**Test:** Vitest T04/T06 — `applyPosSale` with cancel linkage and recipe version retention assertion.

**Status:** `Tested` — `EVID-FOPS-002`. The reference prototype preserves the original recipe version ID on cancellation. The original sale record remains unmodified.

---

## H3 — Read-Only Breakfast Forecast

**Observation:** Breakfast preparation relied on static printouts that did not dynamically incorporate same-day changes. Any automated forecast must avoid unintended side effects on physical stock.

**Research question (RQ-3):** Can breakfast replenishment forecasting from PMS cover aggregates produce preparation suggestions without posting physical inventory movements?

**Hypothesis:** If `forecastBreakfast` is implemented as a pure read-only computation that takes PMS aggregate inputs and versioned breakfast standards and returns suggestion quantities, then forecast errors cannot corrupt stock balances.

**Test:** Vitest T11 — `forecastBreakfast` with synthetic PMS adapter. Asserts that no inventory movement records are created.

**Status:** `Tested` — `EVID-FOPS-003`. The forecast function returns suggestions only. No procurement orders, stock movements, or consumption entries are posted.

---

## H4 — Three-Way Match Invoice Guard

**Observation:** Invoice discrepancies were discovered during accounts-payable processing, not at the time of receipt. Premature approval of disputed invoices could lead to incorrect payments.

**Research question (RQ-4):** Can three-way matching (PO × goods receipt × invoice) prevent finance approval when receipt exceptions remain unresolved?

**Hypothesis:** If invoice approval requires all three documents to match within tolerance and unresolved receipt shortfall exceptions block the approval path, then invoices with outstanding discrepancies cannot be prematurely sent for payment.

**Test:** Vitest T01 — PO with 48 units, receipt of 42, shortfall exception opened, `approveInvoiceSimulated` blocked.

**Status:** `Tested` — `EVID-FOPS-004`. Finance approval is guarded by exception resolution status. No bank payment is ever executed by FoodOps.

---

## H5 — Outbox Notification Isolation

**Observation:** In integrated systems, notification failures (e.g., email alerts, Teams messages) can potentially interfere with domain state if tightly coupled.

**Research question (RQ-5):** Can outbox-pattern notification dispatch be isolated from domain state so that notification failure does not corrupt inventory or financial balances?

**Hypothesis:** If domain commands commit their state changes before notification dispatch (outbox pattern), and notification failure triggers retry on notification state only, then domain balances remain intact regardless of notification outcome.

**Test:** Vitest T12 — domain action commits, notification dispatch fails, inventory balances verified unchanged.

**Status:** `Tested` — `EVID-FOPS-005`. Retry after notification failure affects only the outbox delivery state.

---

## H6 — Production Operational Benefit

**Observation:** The operational bottlenecks identified through immersion are qualitative. Quantitative benefit requires production measurement.

**Research question (RQ-6):** Will the unified recording model, when deployed in production with live integrations, reduce the detect-and-assign cycle time for operational discrepancies and produce measurable time, accuracy, or cost savings?

**Hypothesis:** If all fourteen modules operate on a shared state model with real-time exception surfacing and structured ownership, then the time from discrepancy occurrence to assignment and resolution will be materially shorter than the current informal process.

**Test:** Not testable in reference prototype — requires production deployment, baseline measurement, and controlled before/after comparison.

**Status:** `Proposed` — this is the ultimate value hypothesis of the FoodOps program. The reference prototype demonstrates technical feasibility (H1–H5) but cannot measure organizational adoption or operational benefit. See `EVID-HOSP-004` and [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md).

---

## Summary Table

| ID | Research Question | Status | Evidence |
|----|------------------|--------|----------|
| H1 | Atomic receipt posting eliminates partial corruption | `Tested` | `EVID-FOPS-001` |
| H2 | POS cancel reverses consumption non-destructively | `Tested` | `EVID-FOPS-002` |
| H3 | Breakfast forecast is read-only (no stock side effects) | `Tested` | `EVID-FOPS-003` |
| H4 | Three-way match blocks premature invoice approval | `Tested` | `EVID-FOPS-004` |
| H5 | Outbox failure does not corrupt domain state | `Tested` | `EVID-FOPS-005` |
| H6 | Production deployment yields measurable benefit | `Proposed` | `EVID-HOSP-004` |

---

*Document FOPS-RES-002. Governance: GOV-005, GOV-006.*
