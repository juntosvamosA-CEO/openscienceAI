# TCO / ROI Sensitivity (Illustrative Only)

> **Document ID:** WH-PM-TCO · **Version:** 1.1 · **Date:** 2026-12-14  
> **⚠ SYNTHETIC — EVID-WH-010:** All numeric scenarios are **synthetic**. They do **not** represent measured facility performance, approved budgets, or realized ROI.  
> **Verification:** `node scripts/verify-financial-models.mjs` (Phase 9.3)  
> **Engine alignment:** `src/features/warehouse/application/businessIntel.ts` (labor/fail gains)

---

## 1. Purpose

This model separates:

1. **Monthly gross benefit** (labor + quality levers)  
2. **Recurring operating costs (OPEX)**  
3. **One-time CAPEX**  
4. **Evaluation horizons** (1 / 12 / 36 months)  
5. **Recovered operational capacity** vs **realizable financial savings**

It identifies which levers matter. It does **not** authorize capital expenditure.

---

## 2. Transparent Formulas

### 2.1 Monthly Gross Benefit (Engine-Aligned)

Values are **minor currency units (cents)** to match `lib/currency.ts` and `businessIntel.ts`.

```
laborGain_month     = (searchTimeReductionPct / 100) × 160 × laborHourValueMinor
failGain_month      = (failedAttemptReductionPct / 100) × qualityCostAvoidedMinor
Gross_benefit_month = laborGain_month + failGain_month
```

| Variable | Description | Unit | Source |
|----------|-------------|------|--------|
| `searchTimeReductionPct` | Stow search-time reduction | % | **Synthetic** — not measured |
| `laborHourValueMinor` | Loaded labor hour value | cents/hour | **Synthetic** |
| `160` | Hours/month proxy affected by search waste | hours/month | **Hardcoded synthetic proxy** |
| `failedAttemptReductionPct` | Failed-location attempt reduction | % | **Synthetic** |
| `qualityCostAvoidedMinor` | Quality cost base avoided | cents/month | **Synthetic** |

### 2.2 Recurring Operating Cash Flow

```
OPEX_month          = monitoring + corpus_governance + runtime + support   (synthetic line items)
Net_operating_month = Gross_benefit_month − OPEX_month
```

CAPEX is **not** deducted from monthly operating cash flow.

### 2.3 Horizon ROI and Payback

```
Total_benefits(m) = Gross_benefit_month × m
Total_costs(m)    = CAPEX + (OPEX_month × m)
ROI(m)            = (Total_benefits(m) − Total_costs(m)) / Total_costs(m) × 100%

Payback_months    = CAPEX / Net_operating_month    if Net_operating_month > 0
Payback_months    = Never                          if Net_operating_month ≤ 0
```

Horizons used in this document: **m ∈ {1, 12, 36}**.

### 2.4 Capacity vs Realizable Savings

| Concept | Definition | Financial treatment |
|---------|------------|---------------------|
| **Recovered operational capacity** | Minutes/hours returned to the shift from faster search / fewer failed attempts | May be absorbed by volume, quality work, or idle time — **not automatically cash** |
| **Realizable financial savings** | Capacity that finance can convert (overtime avoided, headcount deferral, chargeback reduction) | Requires sponsor rules; default model treats gross benefit as **upper-bound illustrative cash**, not booked savings |

Always label capacity recovery separately from cash claims in sponsor discussions.

---

## 3. Scenario Parameters (Synthetic)

| Parameter | Conservative | Base | Optimistic | Unit |
|-----------|-------------|------|-----------|------|
| `searchTimeReductionPct` | 5 | 15 | 25 | % |
| `failedAttemptReductionPct` | 10 | 25 | 40 | % |
| `laborHourValueMinor` | 3 500 | 3 500 | 3 500 | cents/hour |
| `qualityCostAvoidedMinor` | 50 000 | 80 000 | 120 000 | cents/month |
| `CAPEX` (`implementationCostMinor`) | 250 000 | 250 000 | 250 000 | cents (one-time) |
| `OPEX_month` (synthetic recurring) | 8 000 | 12 000 | 15 000 | cents/month |

`OPEX_month` is a Phase 9.3 illustrative addition for cash-flow separation. It is **not** yet a slider in the W10 UI.

---

## 4. Computed Monthly Cash Flow

| Scenario | laborGain | failGain | Gross / month | OPEX / month | Net operating / month |
|----------|----------:|---------:|--------------:|-------------:|----------------------:|
| Conservative | 28 000 | 5 000 | **33 000** | 8 000 | **25 000** |
| Base | 84 000 | 20 000 | **104 000** | 12 000 | **92 000** |
| Optimistic | 140 000 | 48 000 | **188 000** | 15 000 | **173 000** |

Structural note: subtracting CAPEX from a **single** month (legacy `net = gross − CAPEX`) produces a large negative figure and confuses operating cash with investment. That single-period residual is **not** used for payback or horizon ROI.

---

## 5. Horizon Tables (Verified)

CAPEX = 250 000 cents for all scenarios.

### 5.1 Conservative

| Horizon | Total Benefits | Total Costs | ROI(m) | Payback |
|--------:|---------------:|------------:|-------:|---------|
| 1 month | 33 000 | 258 000 | −87% | 10.0 months |
| 12 months | 396 000 | 346 000 | **+14%** | 10.0 months |
| 36 months | 1 188 000 | 538 000 | **+121%** | 10.0 months |

### 5.2 Base

| Horizon | Total Benefits | Total Costs | ROI(m) | Payback |
|--------:|---------------:|------------:|-------:|---------|
| 1 month | 104 000 | 262 000 | −60% | 2.7 months |
| 12 months | 1 248 000 | 394 000 | **+217%** | 2.7 months |
| 36 months | 3 744 000 | 682 000 | **+449%** | 2.7 months |

### 5.3 Optimistic

| Horizon | Total Benefits | Total Costs | ROI(m) | Payback |
|--------:|---------------:|------------:|-------:|---------|
| 1 month | 188 000 | 265 000 | −29% | 1.4 months |
| 12 months | 2 256 000 | 430 000 | **+425%** | 1.4 months |
| 36 months | 6 768 000 | 790 000 | **+757%** | 1.4 months |

> Laboratory CAPEX (≈ €2 500) is intentionally small to match the W10 engine default. **Do not** present these ROI percentages as facility forecasts. Replace CAPEX/OPEX with sponsor estimates before any investment memo.

---

## 6. CAPEX / OPEX Line-Item Structure (Production — Unpriced)

### 6.1 CAPEX

| Line item | Prototype? | Estimation status |
|-----------|------------|-------------------|
| Domain core + integration engineering | Built (no cost tracking) | Not estimated |
| WMS event bridge | Not started | Pending GAP-WH-002 |
| Handheld UX | Not started | Pending |
| Training materials (W11) | Concept | Not estimated |
| DPIA / governance setup | Not started | Pending GAP-WH-003 |

### 6.2 OPEX

| Line item | Prototype? | Estimation status |
|-----------|------------|-------------------|
| Model monitoring & drift | Proposed | Not estimated |
| Knowledge corpus governance | Proposed | Not estimated |
| Runtime infrastructure | Not scoped | Not estimated |
| Support / incident response | Not scoped | Not estimated |

---

## 7. Sensitivity Ranking

| Lever | 1-unit impact on Gross / month | Rank |
|-------|--------------------------------|------|
| `searchTimeReductionPct` (+1 pp) | +5 600 cents | Highest |
| `failedAttemptReductionPct` (+1 pp) | +500…+1 200 | Medium |
| `laborHourValueMinor` (+100) | scales with reduction % | Medium |
| `OPEX_month` (+1 000) | −1 000 net operating | Direct |
| `CAPEX` (+10 000) | payback stretch only | Direct |

---

## 8. Limitations

1. Every scenario parameter is synthetic (GAP-WH-001).  
2. Gross benefit ≠ booked savings without finance conversion rules.  
3. No NPV / discount rate.  
4. `160` hours/month is a proxy, not measured staffing.  
5. W10 UI still exposes the structural engine without the Phase 9.3 OPEX field.  
6. Re-run `node scripts/verify-financial-models.mjs` after numeric edits.

---

## 9. Decision Use

| Use case | Appropriate? |
|----------|-------------|
| Rank levers / compare horizons structurally | ✅ |
| Approve capital | ❌ |
| Present as measured ROI | ❌ — EVID-WH-010 |

---

## References

- [`business-case.md`](business-case.md)  
- [`../results/evidence.json`](../results/evidence.json) — EVID-WH-010  
- `src/features/warehouse/application/businessIntel.ts`  
- [`../documents/12-tco-roi-sensitivity.md`](../documents/12-tco-roi-sensitivity.md)
