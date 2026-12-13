# FoodOps 365 — Operational Research Report

> **Document ID:** FOPS-DOC-003 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference research documentation — not a production outcomes report.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This report synthesizes the operational research underpinning the FoodOps 365 program: the immersion process that surfaced the problem, the bottlenecks identified, the hypotheses formulated, the methodology applied to investigate them, and the results obtained from the reference prototype. It consolidates material from the research, process, and results directories into a single readable narrative.

---

## 1. Research Context and Discovery Method

### 1.1 Operational Immersion

The FoodOps initiative originated from direct operational immersion within a European hospitality organization during 2026 Q3–Q4. The portfolio owner worked within the daily operational cycle — front desk administration, evening-to-night-audit handovers, end-of-day financial closing, and morning breakfast coordination — rather than observing from an external consulting position.

This immersion followed a Lean Gemba philosophy: understanding value streams by being physically present where work happens. The observations were qualitative — no formal time-and-motion study was conducted, and no instrumented telemetry captured cycle times or error frequencies.

**Epistemic classification:** The discovery is classified as `Directly Observed` for qualitative observations and `Owner-reported` for the management-initiated interest (source: `SRC-FOPS-004`). See `EVID-FOPS-006`.

### 1.2 What Was Observed

The following operational patterns were directly witnessed:

1. **Recording fragmentation across systems.** Daily F&B work — ordering from suppliers, receiving deliveries, tracking what the POS sold, reconciling supplier invoices, planning breakfast quantities — was distributed across multiple disconnected systems. Each system maintained its own partial view of operational state.

2. **Manual handoff dependency.** Transitioning information between PMS cover aggregates, POS transaction logs, procurement records, and stock ledgers required manual extraction, reformatting, and re-entry. These handoffs introduced latency between when an operational event occurred and when its consequences were visible elsewhere.

3. **Delayed exception detection.** When a goods receipt quantity did not match a purchase order, or when a supplier invoice amount diverged from what was received, the discrepancy was not surfaced at the moment of recording. Instead, it was discovered later during reconciliation — sometimes days after the originating event.

4. **Static breakfast planning.** Morning preparation lists were generated from printouts that did not dynamically incorporate same-day cancellations, multi-occupancy adjustments, or departure-date boundaries. Front desk and kitchen teams operated on information of different freshness.

5. **Absent ownership assignment for exceptions.** When discrepancies were detected, there was no structured mechanism to assign ownership, set due dates, attach evidence, or track resolution through a defined lifecycle. Exceptions were handled through informal channels.

### 1.3 What Was Not Observed (Epistemic Boundaries)

The following are explicitly **not claimed** as observed or measured:

- Exact error rates or mismatch frequencies.
- Measured time loss per handoff or per reconciliation cycle.
- Theft, spoilage, or waste quantities attributed to system gaps.
- Formal budget authority or executive sign-off for digital transformation.
- Enterprise-wide deployment or go-live decisions.

These items remain `Pending` measurement in a production environment.

---

## 2. Problem Statement and Bottleneck Analysis

### 2.1 Core Problem

F&B operational work depends on fragmented recording across PMS aggregates, POS sales, supplier documents, and stock movements, creating manual handoffs and exception lag. The core cycle — **perform → record correctly → detect deviation → assign → resolve → learn** — is broken at the "detect deviation" and "assign" stages because information travels too slowly between disconnected systems.

### 2.2 Identified Bottlenecks

Three primary bottlenecks were identified through operational immersion:

**Bottleneck 1: Procurement-to-Receipt Information Gap**

When goods are ordered via one system and received via manual counting, there is no automated comparison between ordered and received quantities. A shortfall (e.g., 42 units received against 48 ordered) requires manual identification, manual exception creation, and manual follow-up with the supplier. The gap between receipt and exception awareness is the core bottleneck.

- **Impact hypothesis:** Delayed shortfall detection allows stock drift to accumulate. If a receiving error goes unnoticed for multiple delivery cycles, the cumulative variance between book stock and physical stock grows.
- **Classification:** `Hypothesis` — impact magnitude is not measured.

**Bottleneck 2: POS Consumption vs. Physical Stock Divergence**

When POS sells items, theoretical consumption (based on recipes) should reduce expected stock levels. But if recipe mappings are incomplete, POS items are unmapped, or cancellations are not propagated, the theoretical consumption ledger diverges from both physical stock and financial records.

- **Impact hypothesis:** Unmapped or incorrectly mapped POS items create a "silent" consumption that is invisible to stock control — items leave the shelf but no recipe-based deduction occurs.
- **Classification:** `Hypothesis` — no production measurement of unmapped-item frequency.

**Bottleneck 3: Breakfast Demand Forecasting Lag**

Breakfast preparation quantities are determined using cover counts derived from PMS reservation data. If those counts use stale data (not reflecting same-day cancellations, early departures, or multi-occupancy corrections), the kitchen prepares for incorrect volumes.

- **Impact hypothesis:** Over-preparation creates food waste; under-preparation creates service friction and rushed re-orders.
- **Classification:** `Directly Observed` (qualitative — the static-list problem was witnessed) + `Hypothesis` (quantitative waste impact not measured).

---

## 3. Research Questions and Hypotheses

The operational observations led to the following structured research questions:

### RQ-1: Can atomic domain commands eliminate partial ledger corruption?

**Hypothesis H1:** If goods-receipt posting is implemented as an atomic operation that either succeeds completely or rolls back to zero, then partial ledger corruption from mid-receipt failures is eliminated.

**Status:** `Tested` in reference prototype. `EVID-FOPS-001` demonstrates that injecting a failure after partial line processing results in zero committed inventory changes — the rollback is complete.

### RQ-2: Can POS cancellation reverse theoretical consumption without rewriting history?

**Hypothesis H2:** If POS cancellation is linked to the original sale via `cancelledBySaleId` while preserving the original recipe version, then consumption reversal is auditable and non-destructive.

**Status:** `Tested` in reference prototype. `EVID-FOPS-002` confirms reversal preserves the original sale's recipe version ID.

### RQ-3: Can breakfast forecast suggestions avoid posting physical stock movements?

**Hypothesis H3:** If breakfast forecasting is implemented as a read-only suggestion engine that computes theoretical demand from PMS aggregates without writing to the inventory ledger, then forecast errors cannot corrupt stock balances.

**Status:** `Tested` in reference prototype. `EVID-FOPS-003` confirms `forecastBreakfast` does not post inventory movements.

### RQ-4: Can three-way matching prevent premature invoice approval?

**Hypothesis H4:** If invoice approval requires all three documents (PO, goods receipt, invoice) to match within tolerance, and unresolved receipt exceptions block the approval path, then invoices with outstanding discrepancies cannot be prematurely paid.

**Status:** `Tested` in reference prototype. `EVID-FOPS-004` confirms that finance approval cannot auto-approve when receipt exceptions remain open.

### RQ-5: Can outbox-pattern notification failures be isolated from domain state?

**Hypothesis H5:** If notifications are dispatched via an outbox pattern where the domain command commits before notification dispatch, then notification failures affect only delivery state without corrupting inventory or financial balances.

**Status:** `Tested` in reference prototype. `EVID-FOPS-005` confirms outbox isolation.

### RQ-6: Will the unified recording model reduce operational friction in production?

**Hypothesis H6:** If all fourteen modules operate on a shared state model with real-time exception surfacing, then the detect-and-assign cycle time for operational discrepancies will be materially reduced.

**Status:** `Proposed` — this hypothesis requires production deployment and measurement against a measured baseline. The reference prototype demonstrates the technical feasibility of the shared-state model but cannot measure organizational adoption or time savings. See [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) for illustrative sensitivity analysis.

---

## 4. Methodology

### 4.1 Methodology Selection Rationale

The following methodologies were applied where their use can be demonstrated:

| Methodology | Application | Justification | Artifact |
|-------------|------------|---------------|----------|
| Lean Gemba / Operational Immersion | Discovery phase — physical presence in operational environment | Surfaced handoff defects invisible in architecture diagrams | [`../research/operational-discovery.md`](../research/operational-discovery.md) |
| DMAIC (prospective) | Structuring the reference program phases | Provides Define→Measure→Analyze→Improve→Control discipline for iterative improvement | [`../research/dmaic-plan.md`](../research/dmaic-plan.md) |
| SIPOC | Boundary definition for the F&B recording process | Identifies suppliers, inputs, process steps, outputs, and customers at appropriate granularity | [`../processes/sipoc.md`](../processes/sipoc.md) |
| BPMN (Mermaid) | Process flow modeling for procurement and exception cycles | Visualizes sequential and conditional logic in operational workflows | [`../processes/bpmn.md`](../processes/bpmn.md) |
| FMEA (prospective) | Failure mode identification for domain commands | Prioritizes mitigation investment by severity and detection capability | [`../project-management/fmea.md`](../project-management/fmea.md) |
| NASA Open Science 101 | Evidence taxonomy and reproducibility framework | Separates observed facts, hypotheses, and test results with FAIR data principles | [`14-references-methodology-register.md`](14-references-methodology-register.md) |
| ADR (Architecture Decision Records) | Technical decision documentation | Preserves rationale, alternatives, and trade-offs for key architectural choices | ADR-0001 through ADR-0008 |

### 4.2 Methodology Limitations

- **DMAIC:** Applied prospectively to structure the reference program, not as a completed Six Sigma certification project. No formal tollgate reviews with organizational sponsors occurred.
- **FMEA:** Severity and detection ratings are expert estimates within the reference context, not production-calibrated.
- **Lean Gemba:** Qualitative only — no instrumented measurements accompanied the field observations.

---

## 5. Key Findings from Reference Prototype

### 5.1 Domain Invariant Verification

Phase 7.1 hardened the domain model with boundary guards verified by automated tests (`EVID-FOPS-007`):

- **Transfer idempotency:** Duplicate transfer attempts with the same key are rejected.
- **Cumulative goods-receipt outstanding:** Each receipt line validates against the PO line's remaining undelivered quantity; over-receiving beyond authorized amounts is blocked.
- **Count double-post prevention:** A submitted count session cannot be approved twice.
- **Versioned breakfast standards:** Standard quantities are version-controlled per service date; inbound outstanding quantities are tracked after partial deliveries.
- **Null analytics:** When denominators are unavailable (e.g., served covers are unknown), analytics functions return "unavailable" rather than computing misleading ratios (`EVID-FOPS-010`).

### 5.2 End-to-End Workflow Validation

Twelve distinct test cases covering the complete operational cycle were executed via Playwright across desktop and mobile viewports (`EVID-FOPS-009`):

- Procurement → partial receiving → exception creation (WF01)
- Stock transfer with paired movements (WF02)
- Physical count → manager approval → stock adjustment (WF03)
- Waste recording with cost (WF04)
- POS sale and cancellation with consumption reversal (WF05)
- Invoice three-way match → finance approval (WF06)
- Breakfast planning with configurable standards (WF07)
- Exception lifecycle from open through resolution (WF08)
- Persistence: snapshot save, reload, and invalid import rejection (WF09, WF10)
- Analytics: breakfast cost metric correctly shows unavailable (WF11)

All 24 executions (12 × 2 viewports) passed. See [`../validation/e2e-results.md`](../validation/e2e-results.md).

### 5.3 What Remains Untested

The reference prototype validates technical correctness of domain logic and UI operability. It does **not** validate:

- Organizational adoption (user acceptance in production).
- Performance under production data volumes.
- Integration reliability with live PMS/POS/OCR systems.
- Measured financial or operational benefits.

These remain `Pending` and are gated behind pilot deployment (Gates 5–6 in [`../validation/pilot-gates.md`](../validation/pilot-gates.md)).

---

## 6. Conclusions

1. **The operational problem is real and directly observed.** Recording fragmentation, manual handoffs, and delayed exception detection were witnessed during operational immersion, not inferred from theory.

2. **The proposed solution architecture is technically feasible.** Fourteen modules have been implemented, tested, and validated in a reference prototype with deterministic synthetic data.

3. **Production benefit is a hypothesis, not a result.** No measured savings, error reductions, or time improvements are claimed. The transition from "technically feasible" to "operationally beneficial" requires production deployment, baseline measurement, and controlled before/after comparison.

4. **The methodology is transparent.** Each claim is classified, each test is reproducible, and each limitation is documented. This report does not conflate prototype validation with production success.

---

## 7. Limitations of This Report

- Based on qualitative field observation without instrumented measurement.
- Hypotheses about production impact are informed by domain knowledge but not empirically validated.
- The reference prototype's synthetic data may not capture all edge cases present in production volumes.
- Methodology application is prospective and self-assessed, not externally audited.

---

*Document FOPS-DOC-003. Governance: GOV-002, GOV-004, GOV-005, GOV-006, GOV-011.*
