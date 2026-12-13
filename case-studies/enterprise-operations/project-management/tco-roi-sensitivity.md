# TCO / ROI Sensitivity Analysis (Illustrative Only)

> **Document ID:** EO-PM-TCO · **Version:** 1.0 · **Date:** 2026-12-13  
> **Constraint (EVID-EO-010):** No baseline dollars, outcome percentages, or achieved benefits are asserted. All models below are **structural frameworks** for workshop and planning use.

---

## 1. Purpose

This document provides **transparent formulas and scenario bands** for total cost of ownership (TCO) and return-on-investment (ROI) sensitivity analysis. It enables a future pilot sponsor to:

- Understand cost driver structure before committing budget.
- Run sensitivity analysis with sponsor-supplied parameters.
- Identify which variables dominate cost and benefit uncertainty.

**It does not:** Assert dollar amounts, payback periods, satisfaction improvements, or "already deployed" savings.

---

## 2. Input Variables (Sponsor-Supplied)

| Variable | Symbol | Description | Source | Pilot Design Range |
|----------|--------|-------------|--------|-------------------|
| Loaded agent hour cost | `C_h` | Fully-loaded labor cost per agent-hour | Sponsor HR/Finance | Sponsor-supplied |
| Pilot agent count | `N` | Number of agents in pilot cohort | Pilot charter | 20–50 (EVID-EO-006) |
| Pilot weeks | `W` | Duration of active pilot | Pilot charter | 6–8 (EVID-EO-006) |
| Working days per week | `D` | Days with agent activity | Calendar | 5 (typical) |
| Hours per agent per day | `H` | Productive hours | Workforce model | Sponsor-supplied |
| Interactions per agent-hour | `I` | Average interaction volume | ACD telemetry | Sponsor-supplied |
| CCAI per-minute rate | `R_ccai` | CCAI Platform pricing | Google pricing | Published / negotiated |
| Gemini per-token rate | `R_gem` | Gemini model tier pricing | Google pricing | Model-tier dependent |
| Tokens per suggestion | `T_s` | Average input+output tokens per grounded suggestion | Model profiling | Estimate: 200–1000 |
| Suggestions per interaction | `S` | Average suggestions surfaced | Assist design | Estimate: 2–5 |
| Apigee per-call rate | `R_api` | API transaction pricing | Google pricing | Published / negotiated |
| Integration calls per interaction | `IC` | Read + write API calls | Integration design | 1–3 (pilot = 1 read + 0–1 write) |
| BigQuery per-TB scanned | `R_bq` | On-demand query pricing | Google pricing | Published |
| Event payload size (bytes) | `E_b` | Average operational event size | Schema design | Estimate: 500–2000 |
| Cloud Run per-request rate | `R_cr` | Gateway + ADK request pricing | Google pricing | Published |
| Platform fixed cost (pilot) | `C_fix` | Apigee org + integration build + corpus migration + identity setup | Engineering estimate | Sponsor-supplied |

---

## 3. TCO Formulas (Structural)

### 3.1 Total Pilot Variable Cost

```
Total_interactions = N × D × W × H × I

CCAI_cost     = Total_interactions × AHT_minutes × R_ccai
Gemini_cost   = Total_interactions × S × T_s × R_gem
Apigee_cost   = Total_interactions × IC × R_api
BigQuery_cost = (Total_interactions × E_b / 1e12) × R_bq
CloudRun_cost = Total_interactions × (1 + IC) × R_cr

Variable_cost = CCAI_cost + Gemini_cost + Apigee_cost + BigQuery_cost + CloudRun_cost
```

### 3.2 Total Pilot Cost

```
Total_pilot_cost = Variable_cost + C_fix + Labor_overhead

Where Labor_overhead = engineering_hours × engineering_rate (sponsor-supplied)
```

### 3.3 Per-Interaction Unit Cost

```
Unit_cost = Total_pilot_cost / Total_interactions
```

### 3.4 Per-Tenant Allocation (Multi-Client)

```
Tenant_cost = Variable_cost × (tenant_interactions / Total_interactions)
            + C_fix × tenant_allocation_weight
```

Allocation weight is negotiated per client contract (not defined in portfolio).

---

## 4. ROI Framework (Benefit Side — Not Measured)

### 4.1 Benefit Hypothesis Variables

| Variable | Symbol | Description | Measurement Requirement |
|----------|--------|-------------|------------------------|
| AHT reduction (seconds) | `Δ_AHT` | Handle time savings from unified context | GAP-EO-001: time-motion study |
| Rework reduction rate | `Δ_rework` | Fewer re-opened cases from L3 validation | Before/after field completeness audit |
| Policy error reduction | `Δ_policy` | Fewer QA-flagged policy mis-citations | QA rubric comparison |
| Training velocity | `Δ_train` | Faster agent onboarding with assist | Onboarding cohort comparison |

### 4.2 ROI Formula Structure (Illustrative)

```
Annual_benefit_estimate = 
  (Δ_AHT / 3600) × C_h × agents × annual_interactions
  + Δ_rework × rework_cost_per_case × annual_cases
  + (qualitative governance value — not monetized)

ROI = (Annual_benefit_estimate - Annual_platform_cost) / Annual_platform_cost × 100%
```

> **EVID-EO-010 applies:** `Δ_AHT`, `Δ_rework`, and `Δ_policy` are **undefined** in this portfolio. The formula shows **structure**, not results. No ROI percentage is computed or claimed.

---

## 5. Sensitivity Dimensions

### 5.1 Cost Sensitivity

| If Increased… | TCO Direction | Magnitude | Dominant Component |
|---------------|---------------|-----------|-------------------|
| Agent population (N) | ↑ | ~Linear | CCAI minutes, Gemini tokens |
| Interaction volume (I) | ↑ | ~Linear | All variable components |
| Gemini model tier (flash→pro) | ↑ | Variable (2–10×) | Gemini tokens |
| Suggestion density (S) | ↑ | ~Linear | Gemini tokens |
| Token size per suggestion (T_s) | ↑ | ~Linear | Gemini tokens |
| Integration calls (IC) | ↑ | ~Linear | Apigee, Cloud Run |
| Log retention period | ↑ | Moderate | BigQuery storage |
| Approval steps | ↑ | Slight | Cloud Run (gateway) |
| Client count (tenants) | ↑ | ~Linear (variable) + step (fixed) | Integration build per client |

### 5.2 Benefit Sensitivity

| If Increased… | Benefit Direction | Uncertainty |
|---------------|-------------------|-------------|
| AHT reduction (Δ_AHT) | ↑ | High — requires H-EO-01 validation |
| Rework reduction (Δ_rework) | ↑ | Medium — requires H-EO-03 validation |
| Agent population (N) | ↑ benefit | Only valid after Marco 6 proof |
| Queue count | ↑ benefit | Only valid after multi-queue evaluation |

### 5.3 Break-Even Sensitivity (Structural Only)

```
Break-even condition: Annual_benefit_estimate ≥ Annual_platform_cost

Required Δ_AHT for break-even (illustrative structure):
  Δ_AHT_min = Annual_platform_cost / (C_h / 3600 × agents × annual_interactions)
```

> This formula shows **what must be true** for cost recovery, not **what is true**. Sponsor supplies all numeric inputs.

---

## 6. Scenario Bands (Synthetic — Not Forecasts)

| Scenario | N | W | Autonomy | Integrations | Description |
|----------|---|---|----------|-------------|-------------|
| **Conservative** | 20 | 6 | L1–L2 only | 1 read | Minimal platform; no mutations; lowest variable cost |
| **Baseline** | 35 | 7 | L1–L3 | 1 read + 1 write | Moderate Gemini; gateway compute for L3 validation |
| **Extended** | 50 | 8 | L1–L4 | 1 read + 1 write + approval | Full autonomy ladder; approval processing; expanded logging |

**Cost comparison structure:**

| Component | Conservative | Baseline | Extended |
|-----------|:-----------:|:--------:|:--------:|
| CCAI minutes | Low | Medium | High |
| Gemini tokens | Low | Medium | High |
| Gateway compute | Minimal | Moderate | High |
| Apigee calls | Low | Medium | Medium–High |
| BigQuery storage | Low | Low–Medium | Medium |
| Fixed (integration) | Low | Medium | Medium |

> **No dollar totals.** Bands show structural relationships, not committed budgets.

---

## 7. Key Sensitivities for Decision-Making

### 7.1 Highest-Impact Variables

1. **Gemini model tier selection** — Flash vs Pro can vary cost by 2–10× for similar suggestion volume. This is the highest-leverage cost optimization decision.
2. **Agent population** — Linear cost scaling means pilot-to-scale cost projection is straightforward, but benefit scaling requires evaluation proof (Marco 6).
3. **Suggestion density** — More suggestions per interaction increases value potential but also Gemini token cost. Optimization requires pilot data on acceptance rates.

### 7.2 Lowest-Impact Variables

1. **BigQuery storage** — Event payloads are small; storage cost is minor relative to compute.
2. **Cloud Run cold-start** — Scale-to-zero minimizes idle cost during pilot.

---

## 8. Forbidden Outputs in OpenscienceAI

The following are **explicitly prohibited** in this portfolio:

| Forbidden | Why |
|-----------|-----|
| Net present value with fabricated inputs | No sponsor-supplied baseline exists |
| "% AHT reduction" charts | GAP-EO-001 not closed |
| CSAT delta claims | No survey data |
| "Payback in N months" statements | No production cost/benefit data |
| "Already saving $X per agent" | No production deployment |
| Specific dollar amounts for TCO | No negotiated pricing or FTE costs |

---

## 9. How to Use This Document

1. **Sponsor supplies** all variables marked "Sponsor-supplied" in §2.
2. **Plug into formulas** in §3 (cost) and §4 (benefit framework).
3. **Run scenarios** using bands in §6 as starting templates.
4. **Identify critical sensitivities** using §5 to focus measurement effort.
5. **Close GAP-EO-001** before computing any benefit numbers.
6. **Define success thresholds** at Marco 0, not post-hoc.

---

## References

- [`business-case.md`](business-case.md) — business case logic
- [`finops-model.md`](finops-model.md) — cost allocation dimensions
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT (EVID-EO-010)
- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §21, §24
