# TCO / ROI Sensitivity (Illustrative Only)

> **⚠ SYNTHETIC — EVID-WH-010:** All numeric scenarios are **synthetic** for sensitivity analysis. They do **not** represent measured facility performance, approved budgets, or realized ROI. Implemented in W10 BI / Sensitivity module.

---

## 1. Sensitivity Engine — Transparent Formulas

The economic sensitivity model is implemented in `src/features/warehouse/application/businessIntel.ts`. The formulas below match the source code exactly.

### 1.1 Net Benefit Calculation

```
laborGain = (searchTimeReductionPct / 100) × 160 × laborHourValueMinor
failGain  = (failedAttemptReductionPct / 100) × qualityCostAvoidedMinor
net       = laborGain + failGain − implementationCostMinor
```

| Variable | Description | Unit | Source |
|----------|-----------|------|--------|
| `searchTimeReductionPct` | Percentage reduction in stow search time | % | **Synthetic assumption** — not measured |
| `laborHourValueMinor` | Value of one labor hour in minor currency units (cents) | minor units | **Synthetic assumption** |
| `160` | Synthetic proxy for monthly labor hours affected | hours/month | **Hardcoded synthetic proxy** — not a measured staffing figure |
| `failedAttemptReductionPct` | Percentage reduction in failed location attempts | % | **Synthetic assumption** — not measured |
| `qualityCostAvoidedMinor` | Monthly quality cost avoided by reducing failed attempts | minor units | **Synthetic assumption** |
| `implementationCostMinor` | One-time implementation cost | minor units | **Synthetic assumption** |

### 1.2 Payback Period (Structural Only)

Payback is meaningful only as `implementationCostMinor / monthly_net_benefit` where `monthly_net_benefit = laborGain + failGain`. **This calculation is not performed in the prototype** because it would imply a forecast. The sensitivity model instead reports `net` as a single-period structural indicator.

> **Decision use:** Identify **which levers matter** (e.g., search time reduction % vs stow volume per shift), not to approve capital. Payback analysis requires field-validated inputs from GAP-WH-001.

---

## 2. Scenario Parameters

### 2.1 Default Scenarios (from `defaultSensitivityScenarios()`)

> **⚠ SYNTHETIC:** Every value below is a laboratory parameter. Do not interpret as a facility measurement or financial forecast.

| Parameter | Conservative | Base | Optimistic | Unit |
|-----------|-------------|------|-----------|------|
| `searchTimeReductionPct` | 5 | 15 | 25 | % |
| `failedAttemptReductionPct` | 10 | 25 | 40 | % |
| `laborHourValueMinor` | 3 500 | 3 500 | 3 500 | cents/hour |
| `qualityCostAvoidedMinor` | 50 000 | 80 000 | 120 000 | cents/month |
| `implementationCostMinor` | 250 000 | 250 000 | 250 000 | cents (one-time) |

### 2.2 Computed Outputs

Applying the formulas from §1.1:

| Scenario | laborGain | failGain | net | Notes |
|----------|----------|---------|-----|-------|
| **Conservative** | (5/100) × 160 × 3 500 = **28 000** | (10/100) × 50 000 = **5 000** | 28 000 + 5 000 − 250 000 = **−217 000** | ⚠ SYNTHETIC — requires validated baseline; negative net reflects high implementation cost relative to conservative gains |
| **Base** | (15/100) × 160 × 3 500 = **84 000** | (25/100) × 80 000 = **20 000** | 84 000 + 20 000 − 250 000 = **−146 000** | ⚠ SYNTHETIC — aligns with illustrative pilot gates; not measured |
| **Optimistic** | (25/100) × 160 × 3 500 = **140 000** | (40/100) × 120 000 = **48 000** | 140 000 + 48 000 − 250 000 = **−62 000** | ⚠ SYNTHETIC — upper bound for sensitivity; do not present as forecast |

> **Interpretation:** All three scenarios show negative single-period net because the one-time implementation cost exceeds one month's benefit. This is structurally expected — the sensitivity model is designed to show **per-period benefit magnitude relative to upfront cost**, not multi-period payback. A multi-period payback calculation requires (a) validated monthly benefit from field data and (b) OPEX estimates not yet scoped.

### 2.3 Sensitivity Ranking

Holding other parameters constant and varying one at a time:

| Lever | 1-unit change impact | Relative sensitivity |
|-------|---------------------|---------------------|
| `searchTimeReductionPct` (+1 pp) | +5 600 minor units/month | **Highest** — labor hour volume drives this |
| `failedAttemptReductionPct` (+1 pp) | +500 to +1 200 (depends on `qualityCostAvoidedMinor`) | Medium |
| `laborHourValueMinor` (+100) | +160 × (pct/100) × 100 | Medium — scales with reduction % |
| `qualityCostAvoidedMinor` (+10 000) | +(pct/100) × 10 000 | Lower — capped by reduction % |
| `implementationCostMinor` (+10 000) | −10 000 | Direct — one-time shift |

**Key insight:** Search time reduction percentage is the most sensitive lever. This aligns with the case study's focus on stow search waste as the primary intervention target.

---

## 3. CAPEX / OPEX / TCO Structure (Illustrative)

> **⚠ SYNTHETIC:** No dollar/euro amounts are estimated. This section provides **line-item structure** for a future production business case.

### 3.1 CAPEX (One-Time)

| Line item | Included in prototype? | Production cost nature | Estimation status |
|-----------|----------------------|----------------------|-------------------|
| Software engineering — domain core + integration | Prototype built (no cost tracking) | Labor hours × rate | Not estimated |
| WMS event bridge development | Not started | Vendor-dependent; may require change requests | Pending GAP-WH-002 |
| Handheld UX changes | Not started | UX design + development labor | Pending |
| Infrastructure provisioning | Not scoped | Standard cloud; not novel | Not estimated |
| Training material development | W11 concept exists | Content creation labor | Not estimated |
| Legal / DPIA / governance setup | Not started | Professional services | Pending GAP-WH-003 |

### 3.2 OPEX (Recurring)

| Line item | Included in prototype? | Production cost nature | Estimation status |
|-----------|----------------------|----------------------|-------------------|
| Model monitoring & drift detection | Proposed | Ongoing labor + tooling | Not estimated |
| Knowledge corpus governance (W11) | Proposed | Content management | Not estimated |
| Infrastructure runtime | Not scoped | Cloud compute + storage | Not estimated |
| Governance audits / compliance | Proposed | Periodic review labor | Not estimated |
| Support & incident response | Not scoped | Ops team allocation | Not estimated |

### 3.3 TCO Formula (Production — Structural Only)

```
TCO = CAPEX + (OPEX_annual × years) + decommission_cost
```

Where:
- **CAPEX** = sum of one-time line items above
- **OPEX_annual** = sum of recurring line items annualized
- **years** = evaluation horizon (typically 3–5 for enterprise systems)
- **decommission_cost** = data migration, contract exit (not scoped)

This formula cannot be populated without production cost estimates.

---

## 4. Workbench Parameters (W10 Sliders)

| Parameter | Role in model | Source |
|-----------|--------------|--------|
| `shiftsPerDay` | Capacity scaling | User input (illustrative) |
| `stowsPerShift` | Volume driver | Synthetic default |
| `secondsSavedPerStow` | Benefit lever | **Assumption** — not measured |
| `implementationCost` | TCO numerator | **Assumption** |
| `annualOpex` | Maintenance | **Assumption** |

The workbench computes payback **only** as `f(inputs)` with banners marking illustrative mode.

---

## 5. Limitations

1. **No measured inputs:** Every scenario parameter is synthetic. Field-validated SDS/FLA distributions (GAP-WH-001) are prerequisites for any credible economic analysis.
2. **Single-period model:** The formula computes one-month benefit minus one-time cost. Multi-period NPV/IRR requires OPEX estimates and discount rate — not scoped.
3. **No indirect benefits:** Fairness improvements (W06), decision-speed gains (W01), and training acceleration (W11) are not monetized.
4. **No risk adjustment:** Probability-weighted outcomes or Monte Carlo simulation not included.
5. **160 hours/month proxy:** This is a synthetic constant, not a measured staffing parameter.
6. **Minor currency units:** All values are in cents (minor units) to avoid floating-point rounding per `lib/currency.ts` conventions.

---

## 6. Decision Use

| Use case | Appropriate? |
|----------|-------------|
| Rank which levers matter most | ✅ Yes — sensitivity ranking in §2.3 |
| Compare scenarios structurally | ✅ Yes — scenario tables in §2.2 |
| Approve capital expenditure | ❌ No — requires field-validated inputs |
| Predict financial outcomes | ❌ No — synthetic parameters only |
| Present to investors/board | ❌ No — EVID-WH-010 applies |

**Tag:** (N) analytical · (M) standard business case hygiene.

---

## 7. References

- [`business-case.md`](business-case.md) — qualitative business case logic
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT (EVID-WH-010)
- `src/features/warehouse/application/businessIntel.ts` — source code for formulas
- [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md) — economic feasibility lens
- [`../documents/12-tco-roi-sensitivity.md`](../documents/12-tco-roi-sensitivity.md) — pointer document
