# Operational Discovery Methodology

**Document ID:** METH-DOC-001  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Methodology Reference:** METH-002 (Lean Gemba / Operational Immersion)  
**Status:** Active

---

## 1. Overview

This document describes the operational discovery methodology applied in the OpenscienceAI portfolio. It defines how engineering investigations begin — with direct immersion in real operational environments — and how observations are transformed into structured problem statements, root cause analyses, and engineering solutions.

This methodology is grounded in the Lean Manufacturing principle of **Gemba** (*the real place*): engineering insight begins by being present where work actually happens, not by relying solely on reports, interviews, or management summaries.

---

## 2. The Discovery Process

```
Stage 1: Operational Immersion
    → Direct participation in or observation of the operational environment.
    → Understanding the daily rhythms, handoffs, and workflows as they actually operate.

Stage 2: Direct Field Observation
    → Observing specific processes without interference.
    → Recording what is actually done versus what documented procedures prescribe.

Stage 3: Problem Identification
    → Distinguishing genuine operational problems from surface complaints.
    → Using the "5 Whys" approach to probe beyond symptoms.

Stage 4: Root Cause Investigation
    → Identifying systemic root causes, not just immediate triggers.
    → Classifying causes: Process Gap / Technology Gap / Data Gap / Skills Gap / Governance Gap.

Stage 5: Stakeholder and Management Consultation
    → Validating identified problems with operational staff and management.
    → Understanding organisational priorities, constraints, and risk tolerance.
    → Recording management interest and authorizations explicitly.

Stage 6: Requirements Definition
    → Translating validated problems into structured, scoped requirements.
    → Distinguishing: Must Have / Should Have / Could Have / Won't Have (MoSCoW).

Stage 7: Solution Research
    → Investigating available technologies, patterns, and existing solutions.
    → Documenting architecture options and their trade-offs (using ADRs where appropriate).

Stage 8: Architecture and Design
    → Designing the solution with chosen technologies and patterns.
    → Applying relevant governance and compliance requirements from the outset (Privacy by Design).

Stage 9: Implementation
    → Building the reference prototype on synthetic data.
    → Maintaining traceability from requirements through to implementation.

Stage 10: Validation
    → Testing the implementation against requirements using automated tests.
    → Documenting what was validated, with which tests, and what the results were.

Stage 11: Results and Lessons Learned
    → Recording what worked, what did not, and what would be done differently.
    → Identifying future work and open questions.
```

---

## 3. Epistemic Classification at Each Stage

Every stage of the discovery process must explicitly classify its evidence:

| Stage | Typical Evidence Classification |
|-------|--------------------------------|
| Operational Immersion | `Directly Observed` |
| Field Observation | `Directly Observed` |
| Problem Identification | `Directly Observed` or `Proposed` (if inferred) |
| Root Cause Investigation | `Directly Observed` + `Proposed` |
| Stakeholder Consultation | `Directly Observed` |
| Requirements Definition | `Proposed` |
| Solution Research | `Proposed` |
| Architecture and Design | `Proposed` |
| Implementation | `Implemented in Prototype` |
| Validation | `Tested` |
| Results | `Tested` or `Directly Observed` |

**Critical Rule (GOV-006):** Never present a stage as more certain than its evidence classification allows. Do not conflate `Proposed` with `Directly Observed`. Do not present `Implemented in Prototype` as a production deployment.

---

## 4. Application to Hospitality Operations Intelligence

### Operational Immersion

The portfolio owner was directly employed in a European hospitality operation managing hotel and serviced-apartment properties during 2026 Q3–Q4. This provided direct access to operational workflows including:

- Front desk check-in and check-out procedures.
- Nightly financial closing routines (PMS vs. POS vs. payment terminal reconciliation).
- Breakfast service planning and kitchen preparation processes.
- Late-arrival handling and night audit handoff procedures.

> **Evidence Classification:** `Directly Observed`  
> **Limitation:** No contemporaneous written field notes were retained at the time. This record is retrospectively reconstructed from memory and indirect artefacts. Single-observer limitation applies.

### Problem Identification

Three primary operational problems were identified through direct observation:

1. **Nightly Reconciliation Overhead** — Manual spreadsheet cross-referencing of PMS folios against POS checks and payment terminal slips. Time-consuming and error-prone.
2. **Breakfast Forecasting Inaccuracy** — Static reservation printouts failed to account for multi-occupancy room ratios, midday cancellations, or departure date boundaries. Caused kitchen shortages or overproduction.
3. **Late Arrival Triage Inconsistencies** — Absence of systematic urgency classification during evening-to-night audit handoff.

> **Evidence Classification:** `Directly Observed`  
> **Limitation:** No formal time-and-motion study was performed. Severity estimates are qualitative.

### Management Consultation

The FoodOps sub-initiative (breakfast forecasting focus) was presented to management, received positive interest, and entered an early implementation phase during October 2026. Multi-property rollout was discussed as a strategic objective.

> **Evidence Classification:** `Directly Observed`  
> **Important Distinction:** "Management positive interest" ≠ "formal approval" ≠ "enterprise deployment". Multi-property discussions are strategic objectives — not commitments or deployments.

### Implementation and Validation

A reference prototype was independently developed — outside any client system — running on 100% synthetic data. It implements:

- Deterministic reconciliation engine (integer-cent arithmetic).
- Breakfast demand planning engine (PRNG Seed 42 synthetic reservations).
- Late-arrival triage engine.
- Governed workflow state machine.
- KPI engine (Occupancy %, ADR, RevPAR, TrevPAR).

Validated by 37 automated Vitest unit tests (all passing as of 2026-10-29).

> **Evidence Classification:** `Tested`

---

## 5. Documentation Standards for New Case Studies

Any new case study added to the portfolio must:

1. Begin with a **Operational Context** section explaining the portfolio owner's direct involvement.
2. Include an **Epistemic Boundaries** section distinguishing: (a) professional operational initiative, (b) management consultation outcomes, (c) the independent reference prototype.
3. Populate the evidence register with classified evidence using the categories above.
4. Avoid all of the following without explicit verified evidence:
   - Invented interview quotes or approvals.
   - Numerical results without a measurement source.
   - Production deployment claims without deployment records.
   - Timeline or savings claims without verified data.

