# FoodOps 365 — Requirement Implementation Matrix

| Requirement | Status | Artifact |
|-------------|--------|----------|
| F01 Today / operations control | Implemented in reference | `FoodOpsWorkbench` F01 |
| F02 Master data | Implemented in reference | Domain + F02 panel |
| F03 Procurement | Implemented in reference | `create/submit/approve/send` PO |
| F04 Receiving | Implemented in reference | `postGoodsReceipt` atomic |
| F05 Stock and transfer | Implemented in reference | `transferStock` + ledger |
| F06 Physical count | Implemented in reference | count draft/offline/approve |
| F07 Waste | Implemented in reference | `postWaste` |
| F08 POS events & recipes | Implemented in reference | `applyPosSale` |
| F09 Invoice 3-way match | Implemented in reference | `threeWayMatchInvoice` |
| F10 Breakfast demand | Implemented in reference | `forecastBreakfast` + PMS adapter |
| F11 Exceptions | Implemented in reference | exception lifecycle |
| F12 Analytics | Implemented in reference | F12 panel (synthetic) |
| F13 Integration / migration UI | Implemented in reference | inbox/outbox + snapshot I/O |
| F14 Governance & audit | Implemented in reference | audit trail + role sim |
| Scenarios A–F | Tested | `scenarios.ts` + Vitest |
| T01–T12 | Tested | `acceptance.test.ts` |
| Playbook 17 chapters | Documented | `implementation/playbook/` |
| Executive 12 slides | Documented | `presentation/` |
| Evidence EVID-FOPS-* | Canonical JSON | `foodops/results/evidence.json` |
| Live Microsoft tenant | **Not in scope / Pending** | Pilot gates |
| Live PMS/POS/OCR/payment | **Not implemented** | Marked simulation |

Production readiness: **NOT CLAIMED**.
