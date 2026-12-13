# Architecture Overview — FoodOps Reference vs Proposed Microsoft Target

> **Document ID:** FOPS-DOC-ARCH-001 · **Version:** 1.1 · **Date:** 2026-12-13  
> **Related:** [`../documents/07-architecture-blueprint.md`](../documents/07-architecture-blueprint.md) · ADR-0008

---

## 1. Purpose

FoodOps is an F&B **control and recording plane** that preserves PMS, POS, and accounting systems of record. This overview contrasts the **local synthetic reference** with the **proposed Microsoft Power Platform TARGET** (not deployed here).

---

## 2. Concern matrix

| Concern | Proposed enterprise (TARGET) | Local reference |
|---------|------------------------------|-----------------|
| Transaction store | Dataverse | Versioned JSON snapshot / in-memory state |
| Apps | Canvas + model-driven | React `FoodOpsWorkbench` |
| Automation | Power Automate flows FL-01–10 | Domain orchestration + outbox |
| PMS/POS | Authorized connectors | Synthetic adapters |
| AuthZ | Entra / Dataverse roles | Simulated role switch (**not** security-grade) |
| Audit | Dataverse auditing + retention | Domain events + snapshot export |
| Analytics | Power BI / Dataverse views | Deterministic aggregates; `n/a` if denominators missing |

---

## 3. System boundary

```
[PMS SoR]──read aggregates──▶[FoodOps control plane]◀──POS events──[POS SoR]
                                      │
                          exceptions / ownership / audit
                                      │
                              [AP / suppliers] (invoice match)
```

Write-back to SoR is **explicit, gated, and Pending** for production connectors.

---

## 4. Module surface (F01–F14)

Control center, master data, procurement, receiving, inventory, waste, POS consumption, invoices, breakfast, exceptions, analytics, integration inbox/outbox, governance simulation — see [`../data/module-manifest.json`](../data/module-manifest.json).

---

## 5. Non-claims

No live Microsoft tenant, no production AuthZ equivalence, no measured hotel deployment outcomes.
