# Business Case — FoodOps 365

> **Document ID:** FOPS-PM-001 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective / sensitivity model. **Not verified financial results.**  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Business Context

FoodOps 365 addresses operational recording fragmentation observed during direct immersion in a European hospitality environment (`EVID-FOPS-006`). The business case evaluates whether the investment in a unified F&B recording and control platform is justified by the operational improvements it could deliver.

**Critical disclaimer:** This business case is prospective. No financial benefits have been measured, no ROI has been achieved, and no budget authority has been confirmed. All figures below are hypothetical frameworks for evaluation, not results.

---

## 2. Value Hypotheses (Unverified)

Each hypothesis below describes a potential operational improvement. None has been measured in production.

### H-BIZ-01: Faster Exception Detection and Resolution

**Hypothesis:** By surfacing receipt shortfalls, invoice mismatches, and POS mapping failures at the moment of recording rather than during delayed reconciliation, the time from discrepancy occurrence to assignment and resolution will be materially shorter.

**Measurement required:** Before/after comparison of exception detection latency and resolution cycle time.  
**Classification:** `Proposed` — requires production baseline measurement.

### H-BIZ-02: Reduced Silent Stock Drift

**Hypothesis:** Atomic receipt posting with cumulative outstanding tracking and paired stock transfers with idempotency enforcement will reduce the gap between book stock and physical stock, as measured by count-day variance.

**Measurement required:** Physical count variance analysis before and after FoodOps adoption.  
**Classification:** `Proposed` — receipt atomicity is `Tested` in reference (`EVID-FOPS-001`), but stock drift reduction requires production data.

### H-BIZ-03: Improved Breakfast Preparation Accuracy

**Hypothesis:** Dynamic breakfast forecasting from PMS cover aggregates with multi-occupancy adjustment and cancellation filtering will reduce breakfast over-preparation waste and under-preparation service friction compared to static printout-based planning.

**Measurement required:** Waste log comparison and service satisfaction assessment.  
**Classification:** `Proposed` — forecast isolation is `Tested` (`EVID-FOPS-003`), but waste reduction requires production measurement.

### H-BIZ-04: Streamlined Invoice Processing

**Hypothesis:** Three-way matching with structured exception handling and staged approval will reduce the time and effort required for supplier invoice reconciliation.

**Measurement required:** Invoice processing time and dispute resolution cycle measurement.  
**Classification:** `Proposed` — match integrity is `Tested` (`EVID-FOPS-004`), but processing time reduction requires production measurement.

---

## 3. Cost Categories

### 3.1 Investment Cost Framework

| Category | Type | Description | Illustrative Range (EUR) | Status |
|----------|------|-----------|--------------------------|--------|
| Power Platform licensing | OPEX | Per-user or per-flow licensing for Power Apps + Dataverse | 4 800 – 12 000 /year | `Pending` vendor pricing |
| Dataverse storage | OPEX | Base capacity + per-GB overage for transaction data | 480 – 2 400 /year | `Pending` data volume assessment |
| Integration development | CAPEX | PMS connector + POS webhook + optional OCR | 15 000 – 45 000 (one-time) | `Pending` vendor capability |
| Change management | CAPEX | Staff training, process documentation, champion program | 3 000 – 8 000 (one-time) | `Pending` organizational capacity |
| Ongoing maintenance | OPEX | Bug fixes, platform updates, minor enhancements | 2 400 – 6 000 /year | `Pending` operational model |
| Local reference maintenance | OPEX | Portfolio engineering time (covered by existing allocation) | 0 (absorbed) | Active |

> **WARNING:** All figures are **SYNTHETIC ILLUSTRATIONS** based on publicly available Microsoft list pricing and industry estimates. They are not vendor quotes, organizational budget allocations, or committed costs.

### 3.2 Cost Comparison Against Alternatives

| Alternative | Estimated Annual Cost | Capability Level |
|------------|----------------------|-----------------|
| A: Status quo | €0 incremental | No improvement — existing friction continues |
| B: Spreadsheet augmentation | ~€2 000 (staff time) | Partial — no integration, no audit trail |
| C: Custom development | €25 000–€80 000 (year 1) | Full — but requires dedicated development team |
| D: Microsoft Power Platform | €22 000–€67 000 (year 1) | Full — leverages existing M365 ecosystem |

See [Feasibility Study](../documents/06-feasibility-study.md) §2 for detailed alternative analysis.

---

## 4. ROI Sensitivity

### 4.1 ROI Framework

ROI is **not claimed**. The framework below defines how ROI would be calculated once production measurements are available.

```
ROI = (Measured Annual Benefit − Annual Cost) / Total Investment × 100%

Where:
  Measured Annual Benefit = Σ (H-BIZ-01 through H-BIZ-04 measured savings)
  Annual Cost = Licensing + Storage + Maintenance
  Total Investment = Integration Development + Change Management + Year 1 Annual Cost
```

### 4.2 Break-Even Sensitivity

If measured annual benefit = €0, then ROI < 0 regardless of licensing discounts. The investment is justified **only if** production measurement demonstrates material operational improvement.

If integration development costs exceed the illustrative range (vendor complications, custom connector requirements), TCO rises linearly and the break-even benefit threshold increases proportionally.

### 4.3 Decision Rule

**Do not approve scale-out or multi-property deployment without Gate 5–6 measurements.** This repository does not contain those measurements. See [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) for detailed scenario tables and formulas.

---

## 5. Strategic Value (Non-Financial)

Beyond measurable financial ROI, the FoodOps program may deliver non-financial value:

| Value | Description | Measurability |
|-------|------------|--------------|
| Operational transparency | Real-time visibility into exception status and stock movements | Observable (qualitative) |
| Audit compliance | Traceable approval workflows with accountability | Observable |
| Knowledge codification | Explicit process documentation and training materials | Observable |
| Digital maturity | Organizational capability for further digitization | Qualitative assessment |
| Staff satisfaction | Reduced repetitive manual work | Survey-based |

These non-financial values are real but difficult to quantify. They should be considered alongside financial analysis but not used to substitute for missing financial measurements.

---

## 6. Recommendation

Proceed with pilot planning (Gate 0) using the following decision framework:

1. **Before Gate 0:** Confirm management sponsorship and budget range tolerance.
2. **At Gate 1:** Complete licensing assessment with actual Microsoft pricing.
3. **At Gate 5:** Conduct measured baseline vs. pilot comparison on a single property.
4. **At Gate 6:** Evaluate ROI with actual costs and measured benefits before any scale decision.

**Do not present this business case as evidence of achieved savings.** It is an evaluation framework.

---

## 7. Limitations

- All cost and benefit figures are illustrative, not measured or committed.
- Value hypotheses are informed by operational observation but not empirically validated.
- The analysis assumes a Microsoft Power Platform target; alternative platforms may have different cost profiles.
- Non-financial benefits are qualitative assessments, not metrics.

---

*Document FOPS-PM-001. Governance: GOV-002, GOV-005, GOV-006.*
