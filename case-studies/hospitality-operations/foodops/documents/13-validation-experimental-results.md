# Validation & Experimental Results Report — FoodOps 365

> **Document ID:** FOPS-DOC-013 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Laboratory results — not property UAT outcomes  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive summary

The FoodOps reference laboratory validates deterministic F&B domain behavior on synthetic data (`SEED = 42`). Results below are **prototype-verified**. Field measurement, live connectors, and sponsor go/no-go remain **Pending**.

---

## 1. What was tested

| Area | Artifact | Status |
|------|----------|--------|
| Domain invariants (transfer, receiving, counts, POS, invoices, breakfast standards) | Vitest hospitality/foodops suites | Tested |
| Acceptance T01–T12 | Validation / results matrices | Tested in lab |
| Form-driven E2E (PO→receive→exception) | Playwright | Tested |
| Analytics honesty (`n/a` when denominators missing) | Domain + UI | Tested |
| Evidence schema | Evidence validation tests | Tested |

Sources: [`../validation/`](../validation/) · [`../results/`](../results/) · [`../results/results-and-limitations.md`](../results/results-and-limitations.md)

---

## 2. What was not tested

- Live PMS/POS/OCR/payment connectors  
- Entra / Dataverse production AuthZ  
- Multi-writer transactional store under hotel load  
- Measured exception-hour or waste reduction on property  
- Formal DPIA sign-off for a tenant

---

## 3. Experimental protocol posture

Pilot gates and UAT packs define **how** a future property pilot would be judged ([`../validation/pilot-gates.md`](../validation/pilot-gates.md), [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)). Those gates are **not** marked complete for production.

---

## 4. Limitations

Browser role simulation ≠ production authorization. localStorage snapshots ≠ Dataverse transactions. Synthetic adapters ≠ live systems. Do not cite lab pass rates as hotel ROI.

## Revision history

| Ver | Date | Notes |
|-----|------|-------|
| 1.0 | 2026-12-13 | Phase 9.2 consolidated validation report |
