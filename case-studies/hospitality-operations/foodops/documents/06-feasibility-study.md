# FoodOps 365 — Feasibility Study

> **Document ID:** FOPS-DOC-006 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective analysis — not a post-implementation review. All cost figures are **SYNTHETIC / ILLUSTRATIVE** unless noted otherwise.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This feasibility study evaluates the technical, economic, and operational viability of deploying the FoodOps 365 program as a production system within a European hospitality organization. It compares four alternatives — status quo, spreadsheet augmentation, custom development, and the proposed Microsoft Power Platform target — across five dimensions: functional fit, integration complexity, organizational readiness, licensing cost, and risk. The study concludes that the proposed solution is technically feasible (demonstrated by the reference prototype) but that economic and operational feasibility depend on production measurements that are explicitly `Pending`.

---

## 1. Feasibility Dimensions

### 1.1 Technical Feasibility

**Assessment: Demonstrated in reference prototype.**

The reference prototype has verified that the core domain logic — atomic transactions, idempotent commands, three-way matching, exception lifecycle management, and analytics with honest availability — can be implemented as a coherent system. Evidence:

- `EVID-FOPS-001` through `EVID-FOPS-005`: Domain command correctness verified by automated tests.
- `EVID-FOPS-007`: Invariant hardening across all 14 modules.
- `EVID-FOPS-009`: End-to-end workflow validation across 12 scenarios.

**Key technical dependencies for production:**

| Dependency | Status | Risk |
|-----------|--------|------|
| Microsoft 365 / Dataverse tenant | Not provisioned | Requires organizational IT and licensing approval |
| Entra ID integration for role-based access | Not configured | Security boundary — simulated in reference only |
| PMS cover aggregate API or webhook | Not connected | Vendor-dependent; API availability varies by PMS vendor |
| POS event webhook with HMAC signing | Not connected | Vendor-dependent; latency and reliability unknown |
| AI Builder / OCR for invoice extraction | Not tested | Optional; manual entry fallback available |
| Power Automate cloud flow licensing | Not procured | Per-user or per-flow licensing model affects TCO |

**Technical conclusion:** The domain model is proven viable. Production deployment depends on infrastructure provisioning and vendor integration availability — both are organizational decisions outside the reference scope.

### 1.2 Economic Feasibility

**Assessment: Illustrative — no verified cost or benefit data.**

Economic feasibility requires comparing the total cost of ownership (TCO) against measurable operational benefits. Neither side of this equation has been measured in production. The analysis below uses **SYNTHETIC illustrative figures** to demonstrate the sensitivity model structure. See [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) for detailed formulas and scenario tables.

**Cost categories (illustrative):**

| Category | CAPEX / OPEX | Illustrative annual range (EUR) | Status |
|----------|-------------|--------------------------------|--------|
| Power Platform licensing (10 seats) | OPEX | 4 800 – 12 000 | `Pending` — depends on license tier |
| Dataverse storage (1 GB base + growth) | OPEX | 480 – 2 400 | `Pending` — depends on data volume |
| Integration development (PMS/POS/OCR) | CAPEX | 15 000 – 45 000 (one-time) | `Pending` — vendor dependency |
| Change management and training | CAPEX | 3 000 – 8 000 (one-time) | `Pending` — organizational capacity |
| Ongoing maintenance and support | OPEX | 2 400 – 6 000 | `Pending` — operational model |

> **WARNING:** These figures are synthetic illustrations based on publicly available Microsoft list pricing and industry estimates. They do not represent quotes, commitments, or organizational budget allocations. Actual costs require vendor engagement and organizational procurement.

**Benefit hypotheses (not measured):**

| Benefit | Measurement required | Status |
|---------|---------------------|--------|
| Reduced exception detection time | Before/after time study | `Pending` |
| Reduced stock drift from recording errors | Physical count variance analysis | `Pending` |
| Reduced breakfast over-preparation waste | Waste log comparison | `Pending` |
| Reduced invoice processing time | Accounts payable cycle measurement | `Pending` |

**Economic conclusion:** Economic feasibility cannot be determined without production baseline measurements and actual vendor pricing. The sensitivity model in [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) provides the framework for evaluation once data becomes available.

### 1.3 Operational Feasibility

**Assessment: Conditionally feasible — depends on organizational readiness.**

Operational feasibility evaluates whether the organization can adopt and sustain the solution. Key factors:

| Factor | Assessment | Evidence |
|--------|-----------|----------|
| **Process familiarity** | The proposed workflows mirror existing operational processes (order, receive, check, resolve) | SIPOC and BPMN models in [`10-process-engineering-dossier.md`](10-process-engineering-dossier.md) |
| **User capability** | Staff already use PMS and POS daily; Power Apps canvas apps offer a familiar form-based interaction model | `Hypothesis` — no user testing conducted |
| **Management sponsorship** | Positive initial interest reported (Oct 2026) | `EVID-FOPS-006` — owner-reported; no formal approval |
| **IT capacity** | Microsoft 365 stack alignment with potential existing organizational licensing | `Pending` — IT infrastructure assessment required |
| **Change resistance** | Any new system introduces adoption friction | Standard risk — mitigated by incremental rollout strategy |

**Operational conclusion:** The solution is designed for incremental adoption (module-by-module rollout rather than big-bang deployment). Operational feasibility depends on sustained management sponsorship and IT infrastructure readiness, neither of which is confirmed.

---

## 2. Alternative Analysis

Four alternatives were evaluated:

### Alternative A: Status Quo (Do Nothing)

| Dimension | Assessment |
|-----------|-----------|
| Cost | Zero incremental investment |
| Functional fit | Does not address identified bottlenecks |
| Integration | No change |
| Risk | Operational friction continues; stock drift undetected; exception lag persists |
| Recommendation | Baseline comparator only |

### Alternative B: Spreadsheet Augmentation

Enhance existing manual processes with structured spreadsheets (e.g., Excel/Google Sheets) for procurement tracking, receipt logging, and breakfast planning.

| Dimension | Assessment |
|-----------|-----------|
| Cost | Low (staff time only) |
| Functional fit | Partial — improves recording structure but no real-time exception detection, no system integration, no audit trail |
| Integration | Manual — no automated PMS/POS feeds |
| Risk | Versioning conflicts, formula errors, no atomicity guarantees, no mobile access |
| Recommendation | Low-cost interim measure; does not address systemic fragmentation |

### Alternative C: Custom Development (Non-Microsoft)

Build a bespoke F&B operations platform using open-source or cloud-native technologies (e.g., Node.js + PostgreSQL + custom mobile app).

| Dimension | Assessment |
|-----------|-----------|
| Cost | Higher CAPEX (full development); variable OPEX (hosting, maintenance) |
| Functional fit | Maximum flexibility — can implement exact domain model |
| Integration | Custom connectors required for each vendor system |
| Risk | Higher initial investment; ongoing maintenance burden; requires dedicated development team |
| Recommendation | Viable for organizations with strong internal engineering capability; higher risk for hospitality operators without permanent IT staff |

### Alternative D: Microsoft Power Platform (Proposed Target)

Deploy on Dataverse + Power Apps + Power Automate within the organization's Microsoft 365 environment.

| Dimension | Assessment |
|-----------|-----------|
| Cost | Medium — licensing per-user/per-flow; reduced development via low-code platform |
| Functional fit | Good — Dataverse provides transactional store, Power Apps provides form-based UI, Power Automate provides workflow orchestration |
| Integration | Microsoft-native connectors for many PMS/POS vendors; custom connectors where needed |
| Risk | Platform dependency; licensing cost sensitivity; Dataverse storage limits |
| Recommendation | **Proposed target** — balances capability, maintainability, and organizational alignment |

### Alternative Comparison Matrix

| Criterion | A: Status Quo | B: Spreadsheet | C: Custom Dev | D: Power Platform |
|-----------|:---:|:---:|:---:|:---:|
| Addresses recording fragmentation | No | Partial | Yes | Yes |
| Real-time exception detection | No | No | Yes | Yes |
| PMS/POS integration | No | No | Custom | Connectors |
| Audit trail | No | Manual | Custom | Built-in |
| Mobile access | No | Limited | Custom | Native |
| Initial investment | None | Low | High | Medium |
| Ongoing cost | None | Low | Medium-High | Medium |
| IT dependency | None | Low | High | Medium |
| **Recommended for pilot** | — | — | — | **Yes** |

---

## 3. Integration Complexity Assessment

### 3.1 PMS Integration (Cover Aggregates for Breakfast Planning)

- **Data required:** Reservation counts by occupancy type, stay dates, cancellation status.
- **Integration pattern:** Scheduled pull or webhook push of daily cover aggregates.
- **Complexity:** Medium — depends on PMS vendor API availability and data granularity.
- **Fallback:** Manual cover entry if automated feed is unavailable.

### 3.2 POS Integration (Sales and Cancellation Events)

- **Data required:** Sale line items, timestamps, cancellation links, outlet identifiers.
- **Integration pattern:** Near-real-time webhook with HMAC signing for integrity.
- **Complexity:** Medium-High — requires POS vendor cooperation and event schema agreement.
- **Fallback:** End-of-day batch import from POS export files.

### 3.3 Supplier Document / Invoice Capture

- **Data required:** Invoice header (supplier, date, amount), line items, document image.
- **Integration pattern:** Manual upload with optional OCR pre-processing (AI Builder).
- **Complexity:** Low (manual) to Medium (OCR); OCR accuracy requires validation.
- **Fallback:** Manual line entry — always available.

### 3.4 Accounting / AP Handoff

- **Data required:** Approved invoice records for payment processing.
- **Integration pattern:** Export or API push to accounting system.
- **Complexity:** Medium — depends on accounting system API availability.
- **Note:** FoodOps explicitly does **not** execute bank payments. The handoff is a staged approval record.

---

## 4. Organizational Readiness

| Readiness Factor | Current State | Required State | Gap |
|-----------------|---------------|----------------|-----|
| Microsoft 365 licensing | `Pending` assessment | Power Platform tier with Dataverse | Unknown |
| IT administration capacity | `Pending` assessment | Dataverse provisioning + Entra configuration | Unknown |
| PMS vendor API access | `Pending` assessment | Documented API or webhook availability | Vendor-dependent |
| POS vendor API access | `Pending` assessment | Webhook or batch export capability | Vendor-dependent |
| Staff digital literacy | Assumed baseline (PMS/POS users) | Power Apps form interaction | Low gap (hypothesis) |
| Change management capacity | `Pending` assessment | Training delivery + process documentation | Unknown |

---

## 5. Risk Summary

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Integration vendor dependency | High | High | Design fallback manual-entry paths for every integration |
| Licensing cost exceeds benefit | Medium | High | Conduct pilot measurement before committing to scale |
| Organizational adoption resistance | Medium | Medium | Incremental module rollout; champion-based training |
| Dataverse performance at scale | Low | Medium | Prototype demonstrates logic; production load testing required |
| Scope creep beyond F&B | Medium | Medium | Explicit scope boundaries in charter |

Detail: [`11-risk-security-compliance-assessment.md`](11-risk-security-compliance-assessment.md)

---

## 6. Go / No-Go Criteria

The following criteria should be satisfied before proceeding from feasibility to pilot deployment:

| # | Criterion | Evidence required | Current status |
|---|-----------|------------------|----------------|
| 1 | Management sponsorship confirmed in writing | Formal project approval document | `Pending` |
| 2 | Microsoft 365 licensing assessment completed | IT infrastructure report | `Pending` |
| 3 | At least one PMS/POS integration path identified | Vendor API documentation | `Pending` |
| 4 | Pilot property selected with baseline metrics defined | Operational baseline report | `Pending` |
| 5 | Budget allocation for 6-month pilot (illustrative: EUR 25 000 – 65 000) | Organizational budget approval | `Pending` |
| 6 | Pilot success criteria agreed (measurable KPIs) | Signed acceptance criteria | `Pending` |

> **Note:** The illustrative budget range in criterion 5 is a **SYNTHETIC estimate** based on the cost categories above. It is not a quote or organizational commitment.

---

## 7. Feasibility Verdict

| Dimension | Verdict | Confidence |
|-----------|---------|-----------|
| Technical | **Feasible** — demonstrated by reference prototype | High (tested) |
| Economic | **Conditionally feasible** — depends on measured benefits vs. actual costs | Low (no production data) |
| Operational | **Conditionally feasible** — depends on organizational readiness | Low (Pending assessment) |

**Recommendation:** Proceed to pilot planning (Gate 0–1) with the understanding that economic and operational feasibility require validation through a measured single-property deployment before any scale decision.

---

## 8. Limitations

- All cost figures are synthetic illustrations, not vendor quotes or organizational budgets.
- Organizational readiness factors are assessed as `Pending` — no internal IT or licensing audit has been conducted.
- Alternative analysis is based on publicly available platform capabilities, not formal vendor evaluations.
- Integration complexity ratings are estimates based on industry patterns, not specific vendor assessments.

---

*Document FOPS-DOC-006. Governance: GOV-002, GOV-004, GOV-005, GOV-006.*
