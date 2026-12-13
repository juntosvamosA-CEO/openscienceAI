# Project Charter — FoodOps 365

> **Document ID:** FOPS-DOC-004-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Document class:** Prospective plan + retrospective reconstruction of October 2026 initiative framing  
> **Approvals:** Pending — no forged signatures  
> **PM plan:** [`../documents/09-project-management-plan.md`](../documents/09-project-management-plan.md)

---

## 1. Problem statement

F&B operational work depends on fragmented recording across PMS aggregates, POS sales, supplier documents, and stock movements, creating manual handoffs and exception lag.

## 2. Business objective

Perform → record correctly → detect deviation → assign → resolve → learn, while preserving PMS/POS/accounting authority.

## 3. Scope

### In
F&B master data, procurement, receiving, inventory ledger, waste, counts, POS theoretical consumption, breakfast replenishment suggestions, supplier invoice matching (simulated), exceptions, analytics, governance simulation (F01–F14).

### Out
Guest invoice requests, parking, housekeeping, live bank payment, live Microsoft tenant deployment, real commercial integrations.

## 4. Deliverables

| Deliverable | Location |
|-------------|----------|
| Professional document library (01–14) | [`../documents/`](../documents/) |
| Implementation playbook | [`../implementation/playbook/`](../implementation/playbook/) |
| Synthetic reference workbench | `src/features/hospitality/` |
| Evidence register | [`../results/evidence.json`](../results/evidence.json) |

## 5. Constraints & assumptions

- Synthetic data only in this repository.  
- Microsoft stack is proposed TARGET mapping (Pending production).  
- Reference app uses React + localStorage snapshot persistence (single-writer limitation).  
- No measured hotel ROI is claimed.

## 6. Success criteria

### Reference acceptance (lab)
All F01–F14 modules operable via forms; scenarios A–F reproducible; acceptance tests + invariants green; claims correctly classified.

### Production acceptance
Gate 3–6 items in [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md) — **Pending**.

## 7. Authority

Portfolio owner authorizes the reference implementation and publication. Hotel tenant deployment requires separate organizational authority (**not claimed here**).

## 8. Stakeholders / RACI

See [`stakeholders-raci.md`](stakeholders-raci.md).
