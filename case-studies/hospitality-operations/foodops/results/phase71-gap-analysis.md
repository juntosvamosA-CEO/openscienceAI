# Phase 7.1 — Requirement Gap Analysis

**Document class:** Reconciliation of Phase 7 PDF vs branch `feat/phase7-foodops365` prior to 7.1 completion.  
**Status legend:** Documented | Implemented in domain | Implemented in UI | Tested | Accepted (reference) | Pending production

Statuses are independent. Passing tests or file existence alone do not imply Accepted.

## F01–F14 modules

| ID | Original requirement (summary) | Pre-7.1 state | Outstanding for Accepted (reference) |
|----|--------------------------------|---------------|--------------------------------------|
| F01 | Prioritized shortages, deliveries, approvals, exceptions, freshness; drill-through | Domain partial; UI bullet list | Actionable queues + navigation; live freshness |
| F02 | Create/edit/deactivate products, units, suppliers, packs, prices, recipes, POS maps | Seed + milk toggle only | Governed forms, search/filter, validation |
| F03 | Draft multi-line PO, MOQ/pack/price, submit/approve/reject, simulate send | Commands exist; UI one-button | Configurable multi-product form |
| F04 | Select PO; accept/reject lines; cumulative partial; atomic post | Atomic post yes; no cumulative outstanding | Cumulative receipts; receivable UI |
| F05 | Balances, ledger, paired transfer, property scope | Transfer weak validation; UI JSON | Validated transfer form + ledger table |
| F06 | Count session, offline, conflict, manager adjust once | Domain basic; UI via scenarios | Session UI; transition/double-post guards |
| F07 | Waste with product/qty/unit/reason/evidence/cost | Domain basic; UI JSON | Full waste form |
| F08 | POS book/cancel, quarantine, recipe version, reconcile | Domain partial; UI JSON | Forms + unmapped handling |
| F09 | OCR staging, 3-way match, partial, approve (no payment) | Match basic; UI one-button | Editable staging; attachment failure (T09) |
| F10 | Versioned standards, inbound after partials, MOQ suggestions | Hard-coded coeffs; inbound incomplete | Configurable standards; outstanding inbound |
| F11 | Exception lifecycle + escalation | Ack/resolve/close; UI list | Ownership, evidence, escalate, reopen UI |
| F12 | Computed metrics; null when denominator missing | Hardcoded/placeholder metrics | analytics.ts + definitions |
| F13 | Inbox/outbox replay, quarantine, migration preview | JSON dump | Controls + migration preview |
| F14 | Simulated roles, audit, safe reset | Role switch + audit JSON | Labeled simulation + confirm reset |

## Acceptance tests T01–T12

| ID | Intent | Pre-7.1 | Gap |
|----|--------|---------|-----|
| T01 | PO 48 / accept 42; issue; no auto invoice approve | Present | Keep; extend cumulative receive |
| T02 | Idempotent replay; key+different payload reject | PO only | Apply to transfer/receipt |
| T03 | Mid-receipt failure → zero partial | Present | Keep |
| T04 | Sale + cancel net consumption | Present | Outlet/relationship validation |
| T05 | Unmapped → quarantine | Present | Keep |
| T06 | Recipe version retained | Present | Keep |
| T07 | Paired transfer + auth | Weak qty/idempotency | Harden |
| T08 | Offline count conflict | Present | Double-approve guard |
| T09 | Invalid document/attachment → exception, not processed | **Wrongly snapshot schema** | Restore document failure; snapshot separate |
| T10 | Cross-property deny | Present | Keep |
| T11 | Breakfast forecast no stock post | Present | Standards-driven |
| T12 | Notification fail after commit | Present | Keep |

## Documentation

| Artifact | Pre-7.1 | Gap |
|----------|---------|-----|
| Playbook ch. 1–17 | ~5-line scaffolds | Full substantive chapters |
| Executive slides 1–12 | ~5-line scaffolds | Full slides + diagrams |
| PM dossier | Partial short files | BPMN, FMEA, Risk, TCO/ROI, Control, Lessons, depth |
| Matrix | Single “Implemented” column | Multi-status + evidence links |

## Production (explicitly Pending)

Live Microsoft tenant, Dataverse transactions, live PMS/POS/OCR/payment, bank payment, production authZ — **Pending production** only.
