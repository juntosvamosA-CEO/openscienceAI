# FoodOps 365 — Multi-Status Implementation Matrix (Phase 7.2)

Statuses are independent. A form or command alone does **not** equal Accepted.

| Requirement | Documented | Domain | UI | Tested | Accepted (reference) | Pending production | Evidence |
|-------------|------------|--------|----|--------|----------------------|--------------------|----------|
| F01 Ops Center | Yes | Yes | Queues + nav | SMOKE01 | Yes | Tenant | ModulePanels F01 |
| F02 Master data | Yes ch.5/playbook | upsert* cmds | Tabs: products/suppliers/prices/recipes/POS | WF / unit | Yes | Tenant | F02 tabs + commands |
| F03 Procurement | Yes ch.9 | Multi-line + supplier | Draft lines + supplier select | **WF01** | Yes | Live send | createPurchaseOrder |
| F04 Receiving | Yes ch.9 | Cumulative outstanding | Select PO + accept/reject | **WF01** | Yes | Live ASN | postGoodsReceipt |
| F05 Stock/transfer | Yes ch.11 | Paired + idempotent | Transfer form + ledger | **WF02** | Yes | Scanners | transferStock |
| F06 Counts | Yes ch.11 | Sync/offline/once | Location + product multi-select | **WF03** | Yes | Offline device | count commands |
| F07 Waste | Yes ch.11 | Cost/evidence | Full form | **WF04** | Yes | Policy | postWaste |
| F08 POS/recipes | Yes ch.7 | Cancel/quarantine | Sale/cancel forms | **WF05** | Yes | Webhooks | applyPosSale |
| F09 Invoices | Yes ch.10 | Select PO/GR + edit lines | Editable match UI | **WF06** | Yes | AP/OCR | threeWayMatchInvoice |
| F10 Breakfast | Yes ch.8/12 | Standards + service date | Configurable standards | **WF07** | Yes | PMS API | forecastBreakfast |
| F11 Exceptions | Yes ch.13 | Owner/evidence/lifecycle | Assign + resolve + evidence | **WF08** | Yes | Teams cards | assignExceptionOwner |
| F12 Analytics | Yes ch.14 | Honest availability | Formulas + n/a | **WF11** + unit | Yes | Power BI | analytics.ts |
| F13 Integration | Yes ch.16 | Replay/reconcile | Inbox controls | T09/T12 | Yes | Bus | reconcileIntegrationEvent |
| F14 Governance | Yes ch.15 | Audit + sim roles | Banners + audit | SMOKE | Yes | Entra | F14 panel |
| T01–T12 | Yes | — | — | Vitest | Yes | — | acceptance.test.ts |
| Persistence | Yes | hydrate/validate | Save/reload/import | **WF09/WF10** | Yes | Dataverse | localStore |
| Playbook 1–17 | Unique chapters | — | — | Review + PDF | Yes (docs) | — | exports/*.pdf |
| Slides 1–12 | Unique diagrams | — | — | Review + PDF | Yes (docs) | — | exports/*.pdf |
| PM dossier | Yes + PDF | — | — | Review | Yes (docs) | — | exports/*.pdf |
| Live Microsoft / PMS / POS / payment | Mapped | No | Simulated | No as live | **No** | **Pending** | microsoft-mapping.md |

### E2E case inventory (distinct cases ≠ viewport runs)

| Case ID | Title | Desktop | Mobile viewport |
|---------|-------|---------|-----------------|
| SMOKE01 | Module nav + analytics n/a | pass | pass |
| WF01 | Multi-line PO + partial receive | pass | pass |
| WF02 | Inventory transfer | pass | pass |
| WF03 | Count + adjustment | pass | pass |
| WF04 | Waste | pass | pass |
| WF05 | POS sale/cancel | pass | pass |
| WF06 | Invoice match | pass | pass |
| WF07 | Breakfast standards/plan | pass | pass |
| WF08 | Exception resolve/close | pass | pass |
| WF09 | Snapshot reload | pass | pass |
| WF10 | Invalid snapshot reject | pass | pass |
| WF11 | Breakfast cost unavailable | pass | pass |

**Distinct cases: 12. Viewport executions: 24 (12 × desktop + mobile).**

Production readiness: **NOT CLAIMED**.
