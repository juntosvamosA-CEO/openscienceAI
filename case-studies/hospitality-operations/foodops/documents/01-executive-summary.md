# FoodOps 365 — Executive Summary

> **Document ID:** FOPS-DOC-001 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference program documentation — not a production deployment record.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. The Problem

Food and beverage operations in a European hospitality environment were observed to suffer from systematic recording fragmentation. Daily operational tasks — procurement, goods receiving, stock movements, POS consumption tracking, breakfast planning, supplier invoice matching, and exception resolution — were distributed across disconnected systems with manual handoffs between them.

**What was directly observed** (`EVID-FOPS-006`): Front-office and kitchen coordination relied on static printouts that did not dynamically reflect cancellations, multi-occupancy adjustments, or same-day changes. Cross-system report handling required manual extraction and reconciliation. Mismatch detection lagged behind the operational events that caused discrepancies.

**What is not claimed:** Exact error rates, measured time loss, theft or waste quantities, formal budget authority, or enterprise go-live decisions are not established in this repository. The operational discovery is qualitative and owner-reported.

---

## 2. Operational Immersion

The initiative originated from firsthand operational immersion during employment within the hospitality organization (2026 Q3–Q4). Rather than designing from theoretical assumptions, the portfolio owner experienced daily handoffs across front desk, evening-to-night-audit shifts, end-of-day financial closing, and morning breakfast service planning.

Management independently raised F&B / breakfast planning friction as a practical operational pain point, which catalysed the FoodOps sub-initiative. The discovery process followed an operational immersion methodology:

```
Operational Immersion → Direct Field Observation → Problem Identification
→ Root Cause Investigation → Stakeholder Consultation → Requirements Definition
→ Solution Research → Architecture & Design → Implementation → Validation
```

Key management requirements that emerged:
1. **Domain preservation** — existing PMS, POS, and payment terminals remain systems of record.
2. **Deterministic accuracy** — financial totals and meal counts must be exact, never approximated by generative AI.
3. **Privacy compliance** — GDPR Article 25 / Bundesmeldegesetz minimization by design.
4. **Auditability** — explicit human sign-off with traceable audit history.
5. **Incremental adoption** — targeted operational wins without monolithic replacement.

---

## 3. Objectives

The FoodOps 365 program aims to unify fourteen operational modules (F01–F14) into a coherent F&B recording and control platform:

| Module | Capability |
|--------|-----------|
| F01 | Operations control center — prioritized queues |
| F02 | Master data governance (products, suppliers, recipes, POS mappings) |
| F03–F04 | Procurement cycle: multi-line PO → cumulative goods receipt |
| F05–F06 | Stock movements: paired transfers, physical counts with adjustment |
| F07 | Waste recording with cost attribution and evidence |
| F08 | POS event integration: sale/cancel with recipe-versioned consumption |
| F09 | Supplier invoice capture and three-way match |
| F10 | Breakfast demand forecasting from PMS cover aggregates |
| F11 | Exception lifecycle: ownership, escalation, resolution |
| F12 | Analytics with honest availability (n/a when denominators missing) |
| F13 | Integration inbox/outbox, replay, migration |
| F14 | Governance simulation: audit trail, role-based access |

The proposed production target is a Microsoft 365 / Power Platform deployment (Dataverse, Power Apps, Power Automate). That deployment remains **Pending** — no tenant has been provisioned.

---

## 4. Architecture at a Glance

The solution follows a strict six-layer architecture preserving systems-of-record authority:

```
Layer 6  Optional governed AI assistance (read-only, human-in-the-loop)
Layer 5  Business intelligence (KPIs with explicit formulas)
Layer 4  Workflow automation (deterministic rules, integer-cent arithmetic)
Layer 3  Governed data (unified contracts, lineage, GDPR minimization)
Layer 2  Integration (REST webhooks, HMAC verification, idempotency keys)
Layer 1  Systems of record (PMS, POS, card terminals — untouched)
```

The local reference prototype implements Layers 3–6 in React/TypeScript with synthetic adapters replacing Layer 1–2 production connectors. Domain commands enforce atomicity, idempotency, and boundary guards that are verified by automated tests (`EVID-FOPS-001` through `EVID-FOPS-010`).

Full architecture: [`../architecture/overview.md`](../architecture/overview.md) | C4 context: [`../architecture/c4-context.md`](../architecture/c4-context.md) | Data model: [`../architecture/data-model.md`](../architecture/data-model.md)

---

## 5. Prototype Status

### What Has Been Built and Tested

- **14 operational modules** (F01–F14) implemented as form/table interfaces in a browser-based workbench.
- **12 acceptance test cases** (T01–T12) exercised via Vitest, covering atomic receipt posting, POS cancellation reversal, three-way match guards, breakfast forecast isolation, outbox failure recovery, and more.
- **Domain invariant suite** verifying transfer idempotency, cumulative outstanding tracking, count double-post prevention, versioned breakfast standards, and null analytics safety.
- **24 Playwright E2E executions** (12 cases × desktop + mobile viewport) — all passing (`EVID-FOPS-009`).
- **Sanitized PDF exports** of executive presentation, technical playbook, and project management dossier (`EVID-FOPS-011`).

### What Has Not Been Built

- No Microsoft 365 / Dataverse tenant provisioned.
- No live PMS, POS, OCR, or payment integrations connected.
- No production authorization (Entra ID / Dataverse security roles).
- No measured operational benefits, savings, or SLA attainment.

---

## 6. Limitations

1. **Synthetic data only** — all fixtures use deterministic PRNG (Seed = 42); no production data has been processed.
2. **Simulated security** — role switching in the workbench is a UI convenience, not a security boundary.
3. **No production telemetry** — time savings, error reduction, and financial impact are hypotheses, not measurements.
4. **Qualitative baseline** — operational observations were not accompanied by a formal time-and-motion study.
5. **Single-writer persistence** — localStorage snapshot store does not replicate Dataverse transaction semantics.

---

## 7. Reading Paths

| Audience | Recommended path |
|----------|-----------------|
| **Executive / sponsor** | This summary → [Feasibility study](06-feasibility-study.md) → [Business case](../project-management/business-case.md) → [Financial analysis](../project-management/tco-roi-sensitivity.md) |
| **Engineering / architect** | [Architecture blueprint](07-architecture-blueprint.md) → [Data model](../architecture/data-model.md) → [Implementation playbook](../implementation/playbook/) → [Validation results](13-validation-experimental-results.md) |
| **Researcher / reviewer** | [Operational research report](03-operational-research-report.md) → [Process dossier](10-process-engineering-dossier.md) → [Evidence register](../results/evidence.json) → [References](14-references-methodology-register.md) |
| **Project manager** | [Project management plan](09-project-management-plan.md) → [Charter](../project-management/charter.md) → [Risk assessment](11-risk-security-compliance-assessment.md) → [WBS](../project-management/wbs-roadmap.md) |

---

## 8. Key Evidence References

| Evidence ID | Classification | Summary |
|-------------|---------------|---------|
| `EVID-FOPS-001` | Tested | Atomic goods-receipt posting with rollback on failure |
| `EVID-FOPS-004` | Tested | Three-way match blocks auto-approval of unresolved exceptions |
| `EVID-FOPS-006` | Directly Observed | Operational immersion origin; no production deployment claimed |
| `EVID-FOPS-007` | Tested | Phase 7.1 domain invariant hardening |
| `EVID-FOPS-009` | Tested | Playwright WF01–WF11 (F03–F12); F01/F02/F13/F14 not full E2E |
| `EVID-FOPS-010` | Tested | Analytics correctly returns unavailable when denominators missing |
| `EVID-FOPS-012` | User-Reported | Stakeholder interest (Oct 2026); no budget/go-live claimed |

Full evidence register: [`../results/evidence.json`](../results/evidence.json)

---

*Document FOPS-DOC-001. Governance: GOV-001, GOV-006, GOV-011. This summary does not replace the evidence register as the source of truth for claim classifications.*
