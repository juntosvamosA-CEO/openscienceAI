# TCO & ROI Sensitivity Model — FoodOps 365

> **Document ID:** FOPS-PM-003 | **Version:** 1.1 | **Date:** 2026-12-14  
> **Classification:** Illustrative financial model — **ALL FIGURES ARE SYNTHETIC**. No measured savings, actual vendor pricing, or organizational budget commitments.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)  
> **Verification:** `node scripts/verify-financial-models.mjs` (Phase 9.3)

---

## 1. Purpose

This document provides transparent CAPEX/OPEX/TCO formulas and three-scenario sensitivity tables for evaluating the FoodOps 365 investment. Figures are **SYNTHETIC illustrative euros** that demonstrate methodology — not achieved results.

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
TCO(n years) = CAPEX_total + (OPEX_annual × n)
```

OPEX is assumed flat across years unless a known escalation is introduced.

### 2.4 ROI Formula (Same Evaluation Horizon)

Benefits and costs are evaluated over the **same** horizon `n` years:

```
Total_benefits(n) = Annual_gross_benefit × n
Total_costs(n)    = CAPEX_total + (OPEX_annual × n)
ROI(n)            = (Total_benefits(n) − Total_costs(n)) / Total_costs(n) × 100%
```

### 2.5 Simple Payback (Initial Investment vs Recurring Net Cash)

```
Net_annual_cash   = Annual_gross_benefit − OPEX_annual
Payback_months    = CAPEX_total / (Net_annual_cash / 12)   if Net_annual_cash > 0
Payback_months    = Never (no finite payback)              if Net_annual_cash ≤ 0
```

Payback uses **initial CAPEX only** (not Year-1 TCO) and **recurring net** cash after OPEX. When recurring net benefit is zero or negative, report **Never** — do not divide by a non-positive cash flow.

> **CRITICAL:** `Annual_gross_benefit` is UNKNOWN. Gate 5–6 measurement is required. Scenario tables below use SYNTHETIC ILLUSTRATIVE benefits only.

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

### 6.1 Break-Even Conditions

**Year-1 ROI ≥ 0%** requires `Annual_gross_benefit ≥ TCO(1)`:

| Scenario | Year 1 TCO | Required Annual Gross Benefit |
|----------|:----------:|:-----------------------------:|
| Conservative | 85 500 | ≥ €85 500 |
| Base | 53 740 | ≥ €53 740 |
| Optimistic | 24 680 | ≥ €24 680 |

**Finite payback** requires `Annual_gross_benefit > OPEX_annual` (positive recurring net cash):

| Scenario | Annual OPEX | Minimum Gross Benefit for Finite Payback |
|----------|:----------:|:----------------------------------------:|
| Conservative | 24 000 | > €24 000 |
| Base | 15 240 | > €15 240 |
| Optimistic | 7 680 | > €7 680 |

### 6.2 Base Scenario — Recalculated Year-1 Table

**WARNING: Benefit figures are SYNTHETIC ILLUSTRATIONS — not measured outcomes.**

Constants: CAPEX = €38 500 · OPEX = €15 240 · TCO(1) = €53 740.

| Annual Gross Benefit (SYNTHETIC) | Total Costs Y1 | ROI(1) | Net Annual Cash | Payback (months) |
|:--------------------------------:|:--------------:|:------:|:---------------:|:----------------:|
| €0 | 53 740 | **−100%** | −15 240 | **Never** |
| €15 000 | 53 740 | **−72%** | −240 | **Never** |
| €30 000 | 53 740 | **−44%** | 14 760 | **31** |
| €54 000 | 53 740 | **+0%** | 38 760 | **12** |
| €80 000 | 53 740 | **+49%** | 64 760 | **7** |

Notes:

- ROI(1) = `(Benefit − 53 740) / 53 740`.
- Payback = `38 500 / (Net_annual / 12)` when Net_annual > 0; otherwise **Never**.
- Prior revision incorrectly implied a finite payback at €15 000 despite negative net cash — corrected in Phase 9.3.

### 6.3 Multi-Horizon ROI at €80 000 Synthetic Annual Benefit (Base Costs)

| Horizon | Total Benefits | Total Costs | ROI(n) |
|:-------:|:--------------:|:-----------:|:------:|
| 1 year | 80 000 | 53 740 | **+49%** |
| 3 years | 240 000 | 84 220 | **+185%** |
| 5 years | 400 000 | 114 700 | **+249%** |

### 6.4 Sensitivity Observations

1. **If measured benefit = €0**, ROI is −100% at Year 1 and payback is Never.
2. **If benefit ≤ OPEX**, payback is Never even if Year-1 ROI appears less negative than −100%.
3. **If integration costs double**, base CAPEX rises to ~€71 500 and TCO(1) to ~€86 740; break-even benefit rises accordingly.
4. **Same-horizon discipline** prevents mixing one-year benefits with multi-year costs (or the reverse).

---

## 7. Decision Framework

| Decision Point | Gate | Condition | Action |
|---------------|------|-----------|--------|
| Proceed to pilot? | 0 | Sponsorship + budget range tolerance | Authorize Gate 1 infrastructure |
| Commit integration spend? | 1 | Licensing assessment with actual pricing | Authorize connector development |
| Continue pilot? | 3 | ≥2 integrations functional + no critical blockers | Continue to measurement |
| Scale decision? | 5–6 | Measured net annual cash > 0 and ROI(n) acceptable to sponsor | Authorize multi-property planning |
| Abort? | Any | Measured benefit ≪ OPEX or critical adoption failure | Document lessons; preserve reference |

---

## 8. Limitations

- **All figures are synthetic illustrations.** No vendor quotes, organizational budgets, or measured outcomes.
- **Benefit assumptions are hypothetical.** Production measurement is mandatory.
- **OPEX assumed flat.** Real costs may escalate.
- **Single-property model.** Multi-property TCO needs separate analysis.
- **No discount rate / NPV.** Organizational WACC would be required for discounted cash flow.
- **Verification:** run `node scripts/verify-financial-models.mjs` after edits.

---

*Document FOPS-PM-003 v1.1. Governance: GOV-002, GOV-005, GOV-006. Never present these figures as achieved results.*
