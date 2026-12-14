# Phase 9.2 — References & Source-Provenance Audit

**Document ID:** GOV-AUDIT-0092-PROV  
**Version:** 1.0  
**Date:** 2026-12-13  
**Change reference:** GOV-CHG-017  
**Purpose:** Trace professional documents to recoverable sources inside this repository; distinguish historical research from retrospective portfolio analysis; list remaining evidence gaps.

---

## 1. Provenance classes

| Class | Definition |
|-------|------------|
| **H — Historical** | Derived from contemporaneous immersion, proposal, or planning materials (sanitized) |
| **R — Retrospective** | Written later for portfolio publication; methodology-aligned but not a contemporaneous artifact |
| **S — Synthetic** | Generated for laboratory fixtures, sensitivity models, or illustrative scenarios |
| **P — Prototype-verified** | Asserted only as behavior of the local reference implementation under tests |

---

## 2. FoodOps / Hospitality

| Source ID / artifact | Class | Location / note | Used by |
|----------------------|-------|-----------------|---------|
| SRC-FOPS-001…004 (cited) | H (sanitized) | Referenced in FoodOps README; **original proprietary files are not committed** | Research reconstruction |
| Parent hospitality README immersion narrative | H/R | `case-studies/hospitality-operations/README.md` | Executive summary, research report |
| `research/problem-formulation.md` | R | Parent hospitality | Broader architecture framing |
| FoodOps playbook chapters | R/P | `foodops/implementation/playbook/` | Implementation + PDF playbook |
| Evidence JSON | Mixed | `foodops/results/evidence.json`, `hospitality-operations/results/evidence.json` | All claim status |
| Microsoft mapping | R (TARGET) | `foodops/implementation/microsoft-mapping.md` | Feasibility / blueprint — not deployed |
| Domain engines | P | `src/features/hospitality/` | Validation report |

**Confidentiality:** No real hotel names, guest PII, or vendor endpoints in committed tree (spot-check during Phase 9.2).

---

## 3. Warehouse Operations

| Source ID / artifact | Class | Location / note | Used by |
|----------------------|-------|-----------------|---------|
| SRC-WH-FIELD-001 derivative | H (sanitized) | Cited in `research/operational-discovery.md` | Research report, blueprint |
| `research/field-blueprint.md` | H/R | 18-section sanitized blueprint | Architecture + PDF blueprint |
| Observation agenda / DMAIC / hypotheses | H/R/N | `research/` | Research + validation framing |
| `businessIntel.ts` sensitivity formulas | S/P | `src/features/warehouse/application/businessIntel.ts` | Financial analysis documentation |
| Evidence JSON | Mixed | `results/evidence.json` | Claim SSOT |
| W01–W12 playbook | R/P | `implementation/playbook/` | Implementation |

**Confidentiality:** Facility, employer, and vendor identifiers withheld; synthetic layout does not reproduce a real warehouse.

---

## 4. Enterprise Operations

| Source ID / artifact | Class | Location / note | Used by |
|----------------------|-------|-----------------|---------|
| July 2026 strategic proposal (reconstructed) | H/R | `research/strategic-blueprint.md` | Blueprint, exec summary |
| `historical-design-choices.md` | R | Explicit historical vs portfolio separation | Research report |
| Google product names | TARGET only | `architecture/google-reference.md` | Feasibility — **not contracted/deployed here** |
| Phase 9 / 9.1 acceptance | P | `results/phase91-acceptance.md` | Validation report |
| Evidence JSON | Mixed | `results/evidence.json` | Claim SSOT (EVID-EO-010 blocks invented ROI) |

**Confidentiality:** Aurora / Borealis synthetic tenants only; no real BPO client names.

---

## 5. Portfolio-level registers

| Artifact | Role |
|----------|------|
| [`docs/governance/methodology-register.md`](../governance/methodology-register.md) | Portfolio methodologies METH-001… |
| [`docs/governance/portfolio-evidence.json`](../governance/portfolio-evidence.json) | Portfolio-level evidence IDs (if present) |
| [`docs/methodology/nasa-open-science-framework.md`](../methodology/nasa-open-science-framework.md) | Lifecycle alignment |
| Per-case `documents/14-references-methodology-register.md` | Case-local register (Phase 9.2) |

---

## 6. Remaining evidence gaps (empirical — not documentation gaps)

These remain **Pending** by design; documentation must not close them fictitiously:

| Gap | Case | Notes |
|-----|------|-------|
| Formal time-and-motion / error-rate logs | FoodOps / Hospitality | Qualitative Directly Observed only |
| Live PMS/POS/OCR/payment connectors + tenant UAT | FoodOps | Production gates Pending |
| Authorized scanner logs / search-time distributions | Warehouse | Systems of record not accessed |
| Production DPIA / worker-data processing | Warehouse | GAP-WH-003 |
| Measured labor seconds saved / ROI | Warehouse | EVID-WH-010 |
| Live CRM/ITSM connectors | Enterprise | TARGET integrations only |
| Baseline AHT/CSAT instrumentation | Enterprise | GAP-EO-001 |
| Sponsor-signed charter / budget authority | All | No forged approvals |
| Corporate strategy approval (July 2026 proposal) | Enterprise | Explicitly not claimed |

---

## 7. Audit conclusion

Recoverable in-repo materials are sufficient to support a **GitHub-first professional narrative** when thin stubs are expanded and missing feasibility / consolidated reports are added. Historical originals that remain outside the repository are correctly represented as **sanitized citations**, not as uploaded confidential corpora.
