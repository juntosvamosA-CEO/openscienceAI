# Requirements Traceability Matrix — FoodOps 365

> **Document ID:** FOPS-PM-009 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference traceability — statuses are independent per dimension.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

This Requirements Traceability Matrix (RTM) tracks each FoodOps requirement from its source through domain implementation, UI delivery, test verification, reference acceptance, and production readiness. Statuses are **independent** — a module having a UI implementation does not imply it is Accepted; a test passing does not imply production readiness.

Full multi-status matrix with E2E case inventory: [`../results/implementation-matrix.md`](../results/implementation-matrix.md)

---

## 2. Module Requirements Traceability

| Req ID | Source | Module | Documented | Domain | UI | Tested | Accepted (Ref) | Production | Key Evidence |
|--------|--------|--------|:----------:|:------:|:--:|:------:|:--------------:|:----------:|-------------|
| RQ-F01 | Phase 7 §7 | F01 Operations Center | Yes | Yes | Queues + nav | SMOKE01 | Yes | `Pending` | Module panels |
| RQ-F02 | Phase 7 §7 | F02 Master Data | Yes (ch.5) | upsert commands | Tabs: products/suppliers/prices/recipes/POS | WF/unit | Yes | `Pending` | F02 tabs |
| RQ-F03 | Phase 7 §7 | F03 Procurement | Yes (ch.9) | Multi-line PO + supplier | Draft lines + supplier select | **WF01** | Yes | `Pending` | createPurchaseOrder |
| RQ-F04 | Phase 7 §7 | F04 Receiving | Yes (ch.9) | Cumulative outstanding | Select PO + accept/reject | **WF01** | Yes | `Pending` | `EVID-FOPS-001` |
| RQ-F05 | Phase 7 §7 | F05 Stock/Transfer | Yes (ch.11) | Paired + idempotent | Transfer form + ledger | **WF02** | Yes | `Pending` | `EVID-FOPS-007` |
| RQ-F06 | Phase 7 §7 | F06 Physical Count | Yes (ch.11) | Sync/offline/once | Location + product select | **WF03** | Yes | `Pending` | `EVID-FOPS-007` |
| RQ-F07 | Phase 7 §7 | F07 Waste | Yes (ch.11) | Cost/evidence | Full form | **WF04** | Yes | `Pending` | postWaste |
| RQ-F08 | Phase 7 §7 | F08 POS/Recipes | Yes (ch.7) | Cancel/quarantine | Sale/cancel forms | **WF05** | Yes | `Pending` | `EVID-FOPS-002` |
| RQ-F09 | Phase 7 §7 | F09 Invoices | Yes (ch.10) | Select PO/GR + edit lines | Editable match UI | **WF06** | Yes | `Pending` | `EVID-FOPS-004` |
| RQ-F10 | Phase 7 §7 | F10 Breakfast | Yes (ch.8/12) | Standards + service date | Configurable standards | **WF07** | Yes | `Pending` | `EVID-FOPS-003` |
| RQ-F11 | Phase 7 §7 | F11 Exceptions | Yes (ch.13) | Owner/evidence/lifecycle | Assign + resolve + evidence | **WF08** | Yes | `Pending` | Exception FSM |
| RQ-F12 | Phase 7 §7 | F12 Analytics | Yes (ch.14) | Honest availability | Formulas + n/a | **WF11** + unit | Yes | `Pending` | `EVID-FOPS-010` |
| RQ-F13 | Phase 7 §7 | F13 Integration | Yes (ch.16) | Replay/reconcile | Inbox controls | T09/T12 | Yes | `Pending` | `EVID-FOPS-005`, `EVID-FOPS-008` |
| RQ-F14 | Phase 7 §7 | F14 Governance | Yes (ch.15) | Audit + sim roles | Banners + audit | SMOKE | Yes | `Pending` | Audit trail |

---

## 3. Acceptance Test Traceability

| Test ID | Requirement | Hypothesis | Domain Command(s) | E2E Coverage | Evidence |
|---------|------------|-----------|-------------------|:------------:|----------|
| T01 | RQ-F03, RQ-F04, RQ-F09 | H4 (three-way match) | createPO, postGoodsReceipt, threeWayMatch, approveInvoice | WF01, WF06 | `EVID-FOPS-004` |
| T02 | RQ-F05 | Idempotency | transferStock (replay) | — | `EVID-FOPS-007` |
| T03 | RQ-F04 | H1 (atomic receipt) | postGoodsReceipt (failure injection) | — | `EVID-FOPS-001` |
| T04 | RQ-F08 | H2 (cancel reversal) | applyPosSale (cancel) | WF05 | `EVID-FOPS-002` |
| T05 | RQ-F08 | Quarantine | applyPosSale (unmapped) | — | FM-09 |
| T06 | RQ-F08 | H2 (version retention) | applyPosSale (cancel + version check) | — | `EVID-FOPS-002` |
| T07 | RQ-F05 | Transfer guards | transferStock (qty + auth) | WF02 | `EVID-FOPS-007` |
| T08 | RQ-F06 | Count integrity | createCount, submitCount, approveCount | WF03 | `EVID-FOPS-007` |
| T09 | RQ-F13 | Document quarantine | ingestSupplierDocument | — | `EVID-FOPS-008` |
| T10 | RQ-F14 | Tenant isolation | cross-property operation | — | Domain guard |
| T11 | RQ-F10 | H3 (read-only forecast) | forecastBreakfast | WF07 | `EVID-FOPS-003` |
| T12 | RQ-F13 | H5 (outbox isolation) | domain action + notification failure | — | `EVID-FOPS-005` |

---

## 4. Cross-Cutting Requirements

| Requirement | Mechanism | Test | Status |
|-------------|----------|------|--------|
| Integer-cent arithmetic | `src/lib/currency.ts` (ADR-0001) | `EVID-HOSP-002` | Tested |
| Deterministic synthetic data | PRNG Seed = 42 (ADR-0002) | `EVID-HOSP-005` | Tested |
| Zero PII in fixtures | Anonymization + privacy audit | `EVID-HOSP-009` | Tested |
| Human-in-the-loop for financial actions | ADR-0003 | Approval simulation | Tested (reference) |
| Evidence classification accuracy | JSON schema + CI validation | Schema enforcement | Tested |

---

## 5. Traceability Gap: Reference → Production

| Requirement Area | Reference Coverage | Production Gap |
|-----------------|:------------------:|---------------|
| Functional modules F01–F14 | Full (domain + UI + E2E) | Power Apps canvas app development required |
| Domain invariants | Full (Vitest + Playwright) | Re-verification on Dataverse + Power Automate |
| Authentication / authorization | Simulated only | Entra ID + Dataverse roles — full implementation |
| Live integrations (PMS/POS/OCR) | Synthetic adapters | Vendor connector development — `Pending` |
| Performance / scale | Not tested | Load testing with production-volume data |
| Data migration | Not applicable | Master data migration plan |

---

## 6. Limitations

- Statuses are assessed independently per dimension; "Implemented in UI" does not imply "Tested" or "Accepted."
- Production column is uniformly `Pending` — no production deployment has occurred.
- Traceability to original requirements uses Phase 7 section references; a formal requirements management tool is not in use.
- E2E coverage column indicates Playwright test case coverage, not exhaustive path coverage.

---

*Document FOPS-PM-009. Governance: GOV-003, GOV-010.*
