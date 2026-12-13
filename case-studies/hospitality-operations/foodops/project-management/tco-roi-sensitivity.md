# TCO & ROI Sensitivity Model — FoodOps 365

> **Document ID:** FOPS-PM-003 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Illustrative financial model — **ALL FIGURES ARE SYNTHETIC**. No measured savings, actual vendor pricing, or organizational budget commitments.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

This document provides transparent CAPEX/OPEX/TCO formulas and three-scenario sensitivity tables for evaluating the FoodOps 365 investment. The figures are **clearly labeled as SYNTHETIC illustrative numbers** in euros, designed to demonstrate the evaluation methodology — not to present achieved results.

**Decision rule:** Do not approve scale-out without Gate 5–6 measurements. This repository does not contain those measurements.

---

## 2. Cost Categories and Formulas

### 2.1 CAPEX (One-Time Investment)

```
CAPEX_total = Integration_dev + Change_mgmt

Where:
  Integration_dev = PMS_connector + POS_connector + OCR_optional + Testing_QA
  Change_mgmt     = Training_design + Training_delivery + Process_documentation
```

### 2.2 OPEX (Annual Recurring)

```
OPEX_annual = Licensing + Storage + Maintenance

Where:
  Licensing   = Seats × Price_per_seat_annual
  Storage     = Base_capacity_cost + max(0, (Data_volume_GB - Included_GB)) × Per_GB_overage
  Maintenance = Support_hours × Blended_rate
```

### 2.3 TCO Formula

```
TCO(n years) = CAPEX_total + Σ(year=1 to n) OPEX_annual(year)

Note: OPEX may grow year-over-year due to storage growth or license price changes.
      The model below assumes flat OPEX for simplicity; adjust for known escalations.
```

### 2.4 ROI Formula

```
ROI = (Measured_annual_benefit - OPEX_annual) / TCO(1 year) × 100%

Payback_months = TCO(1 year) / (Measured_annual_benefit / 12)
```

> **CRITICAL:** `Measured_annual_benefit` is UNKNOWN. It must be established through Gate 5–6 pilot measurement. Any ROI calculation below uses SYNTHETIC ILLUSTRATIVE benefit assumptions.

---

## 3. CAPEX Scenario Tables

All figures in euros (€). **SYNTHETIC — not vendor quotes or organizational budgets.**

### 3.1 Integration Development

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| PMS connector (cover aggregates) | 18 000 | 12 000 | 6 000 | Vendor API availability: poor / standard / excellent |
| POS connector (webhooks + HMAC) | 15 000 | 10 000 | 5 000 | POS vendor cooperation and event schema maturity |
| OCR / AI Builder (optional) | 12 000 | 6 000 | 0 | Optional; manual entry fallback always available |
| Testing & QA | 8 000 | 5 000 | 3 000 | Proportional to integration complexity |
| **Integration subtotal** | **53 000** | **33 000** | **14 000** | |

### 3.2 Change Management

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Training material design | 4 000 | 2 500 | 1 500 | Complexity of training curriculum |
| Training delivery (10 staff) | 3 000 | 2 000 | 1 000 | 2–4 sessions × facilitator cost |
| Process documentation update | 1 500 | 1 000 | 500 | Operational SOP revision |
| **Change mgmt subtotal** | **8 500** | **5 500** | **3 000** | |

### 3.3 Total CAPEX

| Scenario | Integration | Change Mgmt | **Total CAPEX** |
|----------|:-----------:|:-----------:|:---------------:|
| Conservative | 53 000 | 8 500 | **61 500** |
| Base | 33 000 | 5 500 | **38 500** |
| Optimistic | 14 000 | 3 000 | **17 000** |

---

## 4. OPEX Scenario Tables (Annual)

All figures in euros per year (€/yr). **SYNTHETIC — based on published list pricing patterns.**

### 4.1 Licensing

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Power Apps per-user (10 seats) | 12 000 | 8 400 | 4 800 | €100/€70/€40 per user per month (illustrative tiers) |
| Power Automate (included or add-on) | 2 400 | 1 200 | 0 | Included in some license tiers |
| **Licensing subtotal** | **14 400** | **9 600** | **4 800** | |

### 4.2 Storage

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Dataverse base capacity | 1 200 | 960 | 480 | Included capacity varies by plan |
| Overage (transaction growth) | 1 200 | 480 | 0 | Depends on transaction volume |
| **Storage subtotal** | **2 400** | **1 440** | **480** | |

### 4.3 Maintenance

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Support & minor enhancements | 6 000 | 3 600 | 2 400 | 10–25 hours/month × blended rate |
| Platform updates & patches | 1 200 | 600 | 0 | Managed platform reduces patching |
| **Maintenance subtotal** | **7 200** | **4 200** | **2 400** | |

### 4.4 Total Annual OPEX

| Scenario | Licensing | Storage | Maintenance | **Total OPEX** |
|----------|:---------:|:-------:|:-----------:|:--------------:|
| Conservative | 14 400 | 2 400 | 7 200 | **24 000** |
| Base | 9 600 | 1 440 | 4 200 | **15 240** |
| Optimistic | 4 800 | 480 | 2 400 | **7 680** |

---

## 5. TCO Projections

### 5.1 Year 1 TCO (CAPEX + first year OPEX)

| Scenario | CAPEX | OPEX Y1 | **TCO Year 1** |
|----------|:-----:|:-------:|:--------------:|
| Conservative | 61 500 | 24 000 | **85 500** |
| Base | 38 500 | 15 240 | **53 740** |
| Optimistic | 17 000 | 7 680 | **24 680** |

### 5.2 3-Year TCO

| Scenario | CAPEX | OPEX × 3 | **TCO 3-Year** |
|----------|:-----:|:--------:|:--------------:|
| Conservative | 61 500 | 72 000 | **133 500** |
| Base | 38 500 | 45 720 | **84 220** |
| Optimistic | 17 000 | 23 040 | **40 040** |

### 5.3 5-Year TCO

| Scenario | CAPEX | OPEX × 5 | **TCO 5-Year** |
|----------|:-----:|:--------:|:--------------:|
| Conservative | 61 500 | 120 000 | **181 500** |
| Base | 38 500 | 76 200 | **114 700** |
| Optimistic | 17 000 | 38 400 | **55 400** |

---

## 6. ROI Sensitivity (Illustrative)

### 6.1 Break-Even Annual Benefit Required

For ROI ≥ 0% (break-even), the measured annual benefit must exceed annual OPEX after CAPEX is recovered:

| Scenario | Year 1 TCO | Required Annual Benefit (Year 1 break-even) |
|----------|:----------:|:-------------------------------------------:|
| Conservative | 85 500 | ≥ €85 500 |
| Base | 53 740 | ≥ €53 740 |
| Optimistic | 24 680 | ≥ €24 680 |

For ongoing break-even (year 2+), benefit must exceed annual OPEX only:

| Scenario | Annual OPEX | Required Ongoing Benefit |
|----------|:----------:|:----------------------:|
| Conservative | 24 000 | ≥ €24 000 |
| Base | 15 240 | ≥ €15 240 |
| Optimistic | 7 680 | ≥ €7 680 |

### 6.2 Illustrative ROI Scenarios

**WARNING: The benefit figures below are SYNTHETIC ILLUSTRATIONS — not measured outcomes.**

| Annual Benefit (SYNTHETIC) | Base TCO Y1 | ROI Year 1 | Payback (months) |
|:--------------------------:|:-----------:|:----------:|:-----------------:|
| €0 (no benefit measured) | 53 740 | −100% | Never |
| €15 000 | 53 740 | −72% | 43 |
| €30 000 | 53 740 | −44% | 21 |
| €54 000 (≈ break-even Y1) | 53 740 | ≈ 0% | 12 |
| €80 000 | 53 740 | +49% | 8 |

### 6.3 Sensitivity Observations

1. **If measured benefit = €0**, ROI is negative in all scenarios. The investment is not justified.
2. **If integration costs double** (vendor complications), base CAPEX rises to ~€71 500 and Year 1 TCO to ~€86 740. Break-even benefit requirement increases proportionally.
3. **If licensing is reduced** (organizational existing entitlements), optimistic OPEX may apply, lowering the break-even threshold.
4. **If benefit exceeds €80 000/year** (multiple properties or high-value exceptions), payback accelerates below 8 months in the base scenario.

---

## 7. Decision Framework

| Decision Point | Gate | Condition | Action |
|---------------|------|-----------|--------|
| Proceed to pilot? | 0 | Management confirms sponsorship + budget range tolerance | Authorize Gate 1 infrastructure |
| Commit integration spend? | 1 | Licensing assessment completed with actual pricing | Authorize connector development |
| Continue pilot? | 3 | At least 2 integrations functional + no critical blockers | Continue to measurement phase |
| Scale decision? | 5–6 | Measured annual benefit > annual OPEX | Authorize multi-property planning |
| Abort? | Any | Measured benefit << OPEX or critical adoption failure | Document lessons; preserve reference for future evaluation |

---

## 8. Limitations

- **All figures are synthetic illustrations.** No vendor quotes, organizational budgets, or measured outcomes are included.
- **Benefit assumptions are hypothetical.** Actual benefit depends entirely on production measurement.
- **OPEX assumed flat.** Real costs may escalate with storage growth, license price changes, or scope expansion.
- **Single-property model.** Multi-property TCO requires separate analysis (shared infrastructure may reduce per-property cost).
- **EUR denomination.** Actual organizational currency and accounting conventions may differ.
- **No discount rate applied.** A formal NPV analysis would require an organizational discount rate.

---

*Document FOPS-PM-003. Governance: GOV-002, GOV-005, GOV-006. Never present these figures as achieved results.*
