# Project Charter — FoodOps 365

> **Document ID:** FOPS-PM-002 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective plan + retrospective reconstruction of October 2026 initiative framing.  
> **Approvals:** Pending — no forged signatures. Organizational approval requires separate authority.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Problem Statement

Food and beverage operational work within the observed hospitality environment depends on fragmented recording across PMS reservation aggregates, POS sales transactions, supplier documents, and stock movement logs. This fragmentation creates manual handoffs between systems and delays exception detection — the gap between when a discrepancy occurs and when it is identified, assigned, and resolved.

**Evidence basis:** `EVID-FOPS-006` — operational immersion origin (Directly Observed, qualitative).  
**What is not claimed:** Exact error rates, measured time loss, financial impact of discrepancies, or formal management diagnosis.

---

## 2. Business Objective

Enable the operational cycle: **Perform → Record correctly → Detect deviation → Assign ownership → Resolve → Learn** — while preserving PMS, POS, and accounting systems as authoritative systems of record.

The objective is to reduce the time and friction in the "Detect → Assign → Resolve" segment of this cycle by providing structured, integrated recording with real-time exception surfacing.

---

## 3. Scope

### 3.1 In Scope

| Area | Modules | Description |
|------|---------|-------------|
| F&B master data governance | F02 | Products, units, suppliers, prices, recipes, POS mappings |
| Procurement cycle | F03, F04 | Multi-line PO → cumulative goods receipt → exception on shortfall |
| Inventory management | F05, F06, F07 | Stock transfer (paired, idempotent), physical count (session, once-approve), waste recording |
| POS integration | F08 | Sale/cancel events → recipe-versioned theoretical consumption |
| Invoice matching | F09 | Three-way match (PO × GR × invoice) → staged approval |
| Breakfast forecasting | F10 | PMS cover aggregate → versioned standards → preparation suggestions |
| Exception management | F11 | Structured lifecycle: open → acknowledged → in_progress → resolved → closed |
| Analytics | F12 | Formula-based metrics with honest availability |
| Integration operations | F13 | Inbox/outbox, replay, quarantine, migration |
| Governance simulation | F14 | Audit trail, simulated role-based access |
| Operations control | F01 | Prioritized queues: shortcuts, deliveries, approvals, exceptions |

### 3.2 Out of Scope

- Guest invoice requests, billing, folio management.
- Parking, housekeeping, maintenance operations.
- Live bank payment or accounts-payable payment execution.
- Live Microsoft 365 / Dataverse tenant deployment.
- Real PMS, POS, OCR, or payment gateway integrations.
- Production security (Entra ID, Dataverse security roles, network isolation).
- Measured operational benefits or financial savings.
- Multi-property deployment or scale-out decisions.

---

## 4. Constraints and Assumptions

### 4.1 Constraints

| Constraint | Impact |
|-----------|--------|
| Synthetic data only in public/private portfolio repository | No production data can be committed |
| No organizational budget authority | Reference prototype only; production requires separate approval |
| Anonymization requirement | No real client names, addresses, or proprietary details |
| Portfolio governance (GOV-001–011) | All changes must follow established governance rules |

### 4.2 Assumptions

| Assumption | Risk if Invalid |
|-----------|----------------|
| Microsoft Power Platform is the proposed target platform | Alternative platform evaluation required |
| PMS and POS vendors provide API or webhook access | Manual data entry fallback needed |
| Organizational IT can provision Dataverse tenant | Infrastructure blocker |
| Staff can adopt Power Apps canvas applications | Training investment needed |
| Reference prototype localStorage is single-writer | Not a production limitation (Dataverse provides multi-user) |

---

## 5. Success Criteria

### 5.1 Reference Acceptance (Achieved)

| Criterion | Status |
|-----------|--------|
| F03–F12 form-driven Playwright coverage; F01/F02/F13/F14 workbench presence | Achieved (qualified) — `EVID-FOPS-009` |
| Acceptance tests T01–T12 green | Achieved — Vitest CI |
| Invariant suite green | Achieved — `EVID-FOPS-007` |
| Playwright E2E passing (desktop + mobile) | Achieved — 24/24 executions |
| Scenarios A–F reproducible | Achieved — deterministic PRNG |
| Evidence register claims correctly classified | Achieved — schema-validated |
| Production gates explicitly marked Pending | Achieved — documented |

### 5.2 Pilot Acceptance (Prospective — Pending)

| Criterion | Measurement |
|-----------|------------|
| Single property operational ≥ 4 weeks | Calendar verification |
| At least F03, F04, F10 active | Module usage logs |
| Measured exception detection improvement | Before/after time comparison |
| User satisfaction ≥ 3.5/5.0 on structured survey | Survey instrument |
| No critical blocking exceptions | Exception register review |

### 5.3 Scale Acceptance (Prospective — Pending)

| Criterion | Measurement |
|-----------|------------|
| Pilot ROI positive or non-financial value confirmed | Financial analysis |
| Multi-property architecture validated | Technical review |
| IT security review passed | Security assessment |
| Executive go/no-go approved | Management decision record |

---

## 6. Authority and Governance

**Reference prototype:** Portfolio owner authorizes reference implementation, documentation, and evidence classification within the OpenscienceAI repository.

**Production deployment:** Requires separate organizational authority:
- Budget approval from organizational leadership.
- IT infrastructure approval for Microsoft tenant provisioning.
- Data protection approval (DPIA if required).
- Operational approval from F&B and finance leadership.

No production authority is claimed or simulated in this repository.

---

## 7. Stakeholder Summary

Detailed register and RACI: [`stakeholders-raci.md`](stakeholders-raci.md)

| Stakeholder Group | Interest | Reference Role |
|-------------------|---------|---------------|
| F&B Leadership | Operational control, cost visibility | Consulted (pilot sponsor Pending) |
| Procurement | Order accuracy, supplier management | Consulted |
| Finance / AP | Invoice accuracy, approval controls | Consulted |
| Front Office / Breakfast | Cover accuracy, preparation planning | Consulted |
| IT / Platform | Integration, security, infrastructure | Informed (production blocker owner Pending) |
| Portfolio Engineering | Reference fidelity, evidence integrity | Accountable / Responsible |

---

## 8. Key Deliverables

| Deliverable | Location | Status |
|------------|----------|--------|
| Project charter | This document | Completed |
| Operational research report | [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md) | Completed |
| Architecture blueprint | [`../architecture/`](../architecture/) | Completed |
| Implementation playbook (17 chapters) | [`../implementation/playbook/`](../implementation/playbook/) | Completed |
| Reference workbench (F01–F14) | `src/features/hospitality/foodops/` | Completed + Tested |
| Validation results | [`../documents/13-validation-experimental-results.md`](../documents/13-validation-experimental-results.md) | Completed |
| Evidence register | [`../results/evidence.json`](../results/evidence.json) | Maintained |

---

*Document FOPS-PM-002. Governance: GOV-001, GOV-003, GOV-007, GOV-011.*
