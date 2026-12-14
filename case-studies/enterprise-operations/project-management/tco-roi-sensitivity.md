# TCO / ROI Sensitivity Analysis (Illustrative Only)

> **Document ID:** EO-PM-TCO · **Version:** 1.1 · **Date:** 2026-12-14  
> **Constraint (EVID-EO-010):** No measured commercial outcomes. Figures below are **synthetic, reproducible illustrations** for methodology demonstration.  
> **Verification:** `node scripts/verify-financial-models.mjs` (Phase 9.3)

---

## 1. Purpose

Transparent pilot-cost formulas with:

- Clear definition of interaction volume (**per agent-hour**, not a second agent multiplier).  
- Agent population `N` counted **once**.  
- BigQuery costs split into **ingestion**, **storage**, and **query processing**.  
- Fixed vs variable platform costs.  
- Three synthetic scenario bands with reproducible totals.

**Does not:** assert achieved ROI, AHT reduction, CSAT deltas, or negotiated Google pricing.

---

## 2. Input Variables

| Variable | Symbol | Definition | Anti-double-count rule |
|----------|--------|------------|------------------------|
| Pilot agent count | `N` | Distinct agents in cohort | Enter once — never multiply again outside the interaction formula |
| Working days / week | `D` | Active days | — |
| Pilot weeks | `W` | Duration | — |
| Hours / agent / day | `H` | Productive hours | — |
| **Interactions per agent-hour** | `I` | Volume **rate**, not aggregate | Aggregate interactions are derived — do not also supply a total interaction count |
| Loaded agent hour cost | `C_h` | Benefit-side only | Not used in pilot platform cost |
| CCAI per-minute | `R_ccai` | Synthetic rate | — |
| Gemini per-token | `R_gem` | Synthetic rate | — |
| Tokens / suggestion | `T_s` | Synthetic | — |
| Suggestions / interaction | `S` | Synthetic | — |
| Apigee per-call | `R_api` | Synthetic | — |
| Integration calls / interaction | `IC` | Read+write | — |
| Event payload bytes | `E_b` | Average event size | — |
| BQ ingest €/GB | `R_bq_ingest` | Ingestion | Distinct from storage/query |
| BQ storage €/GB-month | `R_bq_storage` | Retention storage | Distinct from ingest/query |
| BQ query €/TB scanned | `R_bq_query` | Query processing | Distinct from ingest/storage |
| Retention months | `M_ret` | Storage duration | — |
| Query TB / pilot | `Q_tb` | Analytics scans | Sponsor/lab estimate |
| Cloud Run €/request | `R_cr` | Gateway requests | — |
| Platform fixed (pilot) | `C_fix` | Org, build, corpus, identity | — |
| Labor overhead | `L_oh` | Engineering hours × rate | — |

---

## 3. Cost Formulas

### 3.1 Interaction Volume (Single Path)

```
Total_interactions = N × D × W × H × I
```

`I` is **per agent-hour**. Do **not** compute `N × I_aggregate` or otherwise re-apply `N`.

### 3.2 Variable Platform Costs

```
CCAI_cost     = Total_interactions × AHT_minutes × R_ccai
Gemini_cost   = Total_interactions × S × T_s × R_gem
Apigee_cost   = Total_interactions × IC × R_api
CloudRun_cost = Total_interactions × (1 + IC) × R_cr
```

### 3.3 BigQuery — Three Distinct Components

```
Bytes           = Total_interactions × E_b
GB              = Bytes / 1e9

BQ_ingestion    = GB × R_bq_ingest
BQ_storage      = GB × R_bq_storage × M_ret
BQ_query        = Q_tb × R_bq_query
BigQuery_cost   = BQ_ingestion + BQ_storage + BQ_query
```

### 3.4 Totals

```
Variable_cost    = CCAI + Gemini + Apigee + BigQuery + CloudRun
Fixed_cost       = C_fix + L_oh
Total_pilot_cost = Variable_cost + Fixed_cost
Unit_cost        = Total_pilot_cost / Total_interactions
```

### 3.5 Benefit / ROI Structure (Unmeasured)

```
Annual_benefit_estimate = (Δ_AHT / 3600) × C_h × N × annual_agent_hours
                        + Δ_rework × rework_cost × annual_cases
                        + (governance value — qualitative)

ROI = (Annual_benefit_estimate − Annual_platform_cost) / Annual_platform_cost × 100%
```

`Δ_AHT`, `Δ_rework` are **undefined** here (GAP-EO-001). No ROI % is claimed as measured.

---

## 4. Synthetic Rate Card (Illustrative EUR)

| Rate | Symbol | Synthetic value | Notes |
|------|--------|----------------:|-------|
| CCAI €/min | `R_ccai` | 0.012 | Not a quotation |
| Gemini €/token | `R_gem` | 0.000002 | Flash-like illustrative |
| Apigee €/call | `R_api` | 0.0004 | — |
| Cloud Run €/req | `R_cr` | 0.00008 | — |
| BQ ingest €/GB | `R_bq_ingest` | 0.05 | — |
| BQ storage €/GB-mo | `R_bq_storage` | 0.02 | — |
| BQ query €/TB | `R_bq_query` | 6.25 | — |
| AHT minutes | — | 8 | Assist context assumption |
| `D`, `H`, `I` | — | 5, 6, **4 / agent-hour** | `I` definition locked |
| Retention months | `M_ret` | 3 | — |

---

## 5. Scenario Bands — Reproducible Totals

| Scenario | N | W | S | IC | C_fix | L_oh | Q_tb |
|----------|--:|--:|--:|---:|------:|-----:|-----:|
| Conservative | 20 | 6 | 2 | 1 | 18 000 | 12 000 | 0.05 |
| Baseline | 35 | 7 | 3 | 2 | 28 000 | 18 000 | 0.05 |
| Extended | 50 | 8 | 5 | 3 | 40 000 | 25 000 | 0.12 |

### 5.1 Verified Cost Table (EUR, rounded)

| Component | Conservative | Baseline | Extended |
|-----------|-------------:|---------:|---------:|
| Total interactions | 14 400 | 29 400 | 48 000 |
| CCAI | 1 382 | 2 822 | 4 608 |
| Gemini | 29 | 88 | 240 |
| Apigee | 6 | 24 | 58 |
| BQ ingestion | ≈0.00 | ≈0.00 | ≈0.00 |
| BQ storage | ≈0.00 | ≈0.00 | ≈0.00 |
| BQ query | 0.31 | 0.31 | 0.75 |
| **BigQuery total** | **0.31** | **0.32** | **0.76** |
| Cloud Run | 2 | 7 | 15 |
| **Variable subtotal** | **1 420** | **2 941** | **4 922** |
| Fixed (C_fix + L_oh) | 30 000 | 46 000 | 65 000 |
| **Total pilot cost** | **31 420** | **48 941** | **69 922** |
| Unit cost (€ / interaction) | 2.18 | 1.66 | 1.46 |

Interpretation: at these synthetic rates, **fixed integration/labor dominates** pilot TCO; BigQuery storage/ingest are negligible vs query and vs CCAI minutes. Replacing the rate card with sponsor quotes will change absolute euros without changing formula structure.

---

## 6. Sensitivity Dimensions

| If increased… | TCO direction | Notes |
|---------------|---------------|-------|
| `N` | ↑ ~linear | Counted once via `Total_interactions` |
| `I` (per agent-hour) | ↑ ~linear | Do not also inflate aggregate volume |
| Gemini tier / `T_s` / `S` | ↑ | Highest variable leverage after CCAI |
| `Q_tb` | ↑ | Query processing — not storage |
| `M_ret` | ↑ slight | Storage component only |
| `C_fix` | ↑ step | Fixed platform |

---

## 7. Forbidden Outputs

| Forbidden | Why |
|-----------|-----|
| Measured "% AHT reduction" | GAP-EO-001 open |
| "Already saving $X" | No production deployment |
| Double-counted `N × aggregate_interactions` | Invalid volume |
| Collapsing BQ into one unexplained line | Hides ingest/storage/query drivers |

---

## 8. How to Use

1. Keep `I` as **per agent-hour**.  
2. Plug sponsor rates into §3; re-run `node scripts/verify-financial-models.mjs` after changing published synthetic constants.  
3. Close GAP-EO-001 before any benefit-side numeric claim.  
4. Treat §5 totals as methodology demos, not budgets.

---

## References

- [`business-case.md`](business-case.md)  
- [`finops-model.md`](finops-model.md)  
- [`../results/evidence.json`](../results/evidence.json) — EVID-EO-010  
- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §21, §24
