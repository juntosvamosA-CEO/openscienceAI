# Business Case — FoodOps 365 (Illustrative)

> **Document ID:** FOPS-DOC-005-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Document class:** Prospective / sensitivity-linked. **Not verified financial results.**

---

## 1. Decision ask (portfolio vs production)

| Ask | Authority in this repo |
|-----|------------------------|
| Publish anonymized FoodOps case + synthetic reference | Portfolio owner — **yes** |
| Fund Microsoft tenant + connectors for a live property | Organizational sponsor — **Pending / not claimed** |

---

## 2. Problem and strategic fit

Observed F&B recording fragmentation creates exception lag, static breakfast planning friction, and weak ownership loops (see [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md)). FoodOps proposes a perform→record→detect→assign→resolve→learn control plane that **preserves** PMS/POS/accounting systems of record.

---

## 3. Options (summary)

Aligned with [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md): status quo · spreadsheet hardening · custom greenfield · Microsoft TARGET · synthetic reference. Preferred production path: **Microsoft TARGET** after gates; preferred research path: **synthetic reference** (delivered).

---

## 4. Value hypotheses (unverified)

| Hypothesis | Mechanism | Evidence class |
|------------|-----------|----------------|
| Faster exception closure | Ownership, due dates, evidence attachments (F11) | Proposed / partially Tested in lab |
| Reduced silent stock drift | Atomic receipts + paired transfers | Tested (invariants) in lab |
| Better breakfast prep alignment | Cover aggregates + standards (F10) | Tested synthetically; field waste % Pending |

---

## 5. Cost structure

| Category | Nature | Notes |
|----------|--------|-------|
| Licenses (Power Platform / Dataverse) | OPEX | Production-only; not incurred by local reference |
| Integration build (PMS/POS/OCR) | CAPEX-like | Pending supplier/IT validation |
| Change management / training | CAPEX-like | Required for any pilot |
| ALM / support | OPEX | Production |
| Local reference maintenance | Portfolio engineering | Exclude from hotel TCO unless funded |

Transparent math: [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md).

---

## 6. Benefits logic (non-claiming)

Benefits are modeled as \(B_{yr} = H_{exc} \cdot W \cdot R + E_{err}\). Both \(H_{exc}\) and \(E_{err}\) are **unknown** until measured. Under synthetic placeholders, conservative/base annual nets are negative; optimistic is marginally positive — a sensitivity result, not a forecast.

---

## 7. Risks to value

- Dual-entry during transition erodes adoption.  
- Connector delays inflate \(C_{int}\).  
- Confusing lab KPIs with hotel KPIs violates GOV-006.

---

## 8. Recommendation

1. Keep publishing the anonymized laboratory and professional document library.  
2. Do **not** present synthetic ROI as hotel results.  
3. Any production pilot must close measurement gates before capital language.
