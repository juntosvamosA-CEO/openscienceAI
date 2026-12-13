# TCO / ROI Sensitivity (Illustrative Only)

**Disclaimer:** All numeric scenarios are **synthetic** for sensitivity analysis. They do **not** represent measured facility performance, approved budgets, or realized ROI (EVID-WH-010). Implemented in W10 BI / Sensitivity module.

---

## Parameters (workspace sliders)

| Parameter | Role in model | Source |
|-----------|---------------|--------|
| `shiftsPerDay` | Capacity scaling | User input (illustrative) |
| `stowsPerShift` | Volume driver | Synthetic default |
| `secondsSavedPerStow` | Benefit lever | **Assumption** — not measured |
| `implementationCost` | TCO numerator | **Assumption** |
| `annualOpex` | Maintenance | **Assumption** |

---

## Scenario table (example structure)

| Scenario | secondsSavedPerStow | implementationCost | Narrative |
|----------|---------------------|--------------------|-----------|
| Conservative | 2 | High | Barely covers training |
| Base | 5 | Medium | Illustrative break-even discussion |
| Aggressive | 12 | Medium | **Not predicted** — shows upside sensitivity |

The workbench computes payback **only** as `f(inputs)` with banners marking illustrative mode.

---

## TCO components checklist (production estimating)

| Line item | Included in prototype? |
|-----------|-------------------------|
| Software engineering | No dollar estimate |
| WMS change requests | Pending discovery |
| Handheld UX changes | Pending |
| Training hours | Qualitative W11 |
| Governance / legal | GAP-WH-003 |
| Ongoing model monitoring | Proposed |

---

## Decision use

Use sensitivity to **rank which levers matter** (e.g., seconds per stow vs stow volume), not to approve capital.

**Tag:** (N) analytical · (M) standard business case hygiene.

Related: [`business-case.md`](business-case.md).