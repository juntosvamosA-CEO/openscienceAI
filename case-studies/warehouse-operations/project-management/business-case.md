# Business Case — Logic Without Invented ROI

> **Classification:** Prospective reasoning only. **EVID-WH-010:** No verified savings, approvals, or pilot outcomes.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Problem Economics (Qualitative)

| Factor | Mechanism | Evidence class | Evidence ID |
|--------|-----------|----------------|-------------|
| Stow search time | Extra travel + evaluation per tote when system does not direct a specific free bin | OBSERVED pattern | EVID-WH-001 |
| Failed attempts | Rework loops before confirm scan when candidates fail hard fit | TO VALIDATE measure | GAP-WH-001 |
| Unfair KPI comparison | Variance misattributed to individuals when occupancy, exception, and shift context ignored | REPORTED + design | EVID-WH-002, EVID-WH-008 |
| Control-room load | Manual synthesis of backlog, exceptions, and pacing across zones | OBSERVED | EVID-WH-001 |

**No euro/dollar figures are asserted as realized.** Problem economics describe the qualitative mechanism by which search waste creates cost — not the magnitude of that cost.

---

## 2. Value Hypothesis Chain

The business case logic follows a gated chain. Each gate must pass before the next is meaningful:

```mermaid
flowchart TD
  A[OBSERVED pick/stow asymmetry — EVID-WH-001] --> B[Hypothesis: search waste — EVID-WH-003]
  B --> C{Authorized measurement?}
  C -->|Pending| D[GAP-WH-001 — baseline SDS/FLA]
  C -->|Yes| E[Baseline measured]
  E --> F[Policy options: W03 visibility, W04 ranking]
  F --> G[W08 synthetic comparison — EVID-WH-005]
  G --> H[Illustrative sensitivity — W10, EVID-WH-010]
  H --> I[Pilot gates only — not capital approval]
```

**Key principle:** The chain stops at GAP-WH-001 until authorized measurement is obtained. Everything downstream of that gate is structural logic, not a financial forecast.

---

## 3. Solution Components (Cost Drivers — Illustrative)

| Component | Cost nature | Portfolio status | Production dependency |
|-----------|------------|-----------------|---------------------|
| Engineering / event fabric integration | Labor (significant) | Prototype built; no integration | GAP-WH-002 — WMS technical discovery |
| WMS change requests | Vendor-dependent | Not started | WMS team availability (R-06) |
| Change management | Training, SOP updates | W11 concept exists | Organizational readiness |
| Governance / legal | DPIA, works council | Not started | GAP-WH-003 — legal review |
| Infrastructure | Cloud, observability | Not scoped | Standard; not novel |
| Ongoing monitoring | Model drift, compliance | Proposed | Post-deployment |

[`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) provides **scenario sliders with transparent formulas** (§1–§2), not forecasts. The CAPEX/OPEX/TCO structure (§3) lists line items without dollar amounts.

---

## 4. Benefits (Types, Not Amounts)

| Benefit type | Description | Verification path | Module |
|--------------|-------------|-------------------|--------|
| Operational | Lower stow search waste (SDS, FLA reduction) | Time study + pilot → comparison with baseline | W03, W04, W08 |
| Quality | Fewer mis-slots and rework | Exception rate monitoring pre/post | W07 |
| Fairness | Context-adjusted productivity views | HR policy review + W06 field usability study | W06 |
| Decision speed | Control-room situational awareness | W01 usability study | W01 |
| Knowledge | Faster SOP retrieval for training | W11 user study (time-to-answer) | W11 |

**No benefit amounts are asserted.** Each benefit type requires its own measurement plan in a production context.

---

## 5. Alternatives Considered

| Option | Tradeoff | Why not selected (or selected) |
|--------|----------|-------------------------------|
| **Do nothing** | Zero cost; search asymmetry persists | Acceptable if stow search waste is immaterial — but that requires measurement (GAP-WH-001) |
| **Buy WMS module only** | Requires system access; may ignore congestion | Commits budget before understanding the problem; vendor lock-in risk |
| **Pick optimization first** | Visible KPI impact on pick | Risk optimizing non-binding constraint (TOC analysis); stow churn may inflate pick travel |
| **Portfolio approach** ✓ | Synthetic proof first, pilot second | Defers capital until baseline measured; governs AI from inception; transparent evidence chain |

The portfolio approach was selected because it aligns with the **evidence-based engineering** principle (GOV-005): defer investment decisions until evidence supports them.

---

## 6. Decision Gates (Production)

| Gate | Criterion | Current status | Owner |
|------|-----------|----------------|-------|
| DG-1 | Legal/privacy approval for any worker metrics | **Not met** — GAP-WH-003 | Legal / HR |
| DG-2 | Baseline measurement accepted by ops leadership | **Not met** — GAP-WH-001 | Ops sponsor |
| DG-3 | Shadow-mode non-inferiority on safety/exceptions | **Not met** — PG-4 | Engineering / Safety |
| DG-4 | L3 human approval workflow operational in production | **Not met** — PG-5 | Engineering / Governance |
| DG-5 | External business case with measured data | **Not met** — PG-6 | Sponsor |

No gate has been passed for production deployment.

---

## 7. Alignment With Open Science

| Principle | Implementation |
|-----------|---------------|
| Claims map to evidence.json | Every assertion linked to EVID-WH-* or GAP-WH-* |
| Synthetic results never presented as warehouse KPI deltas | Banners and disclaimers throughout |
| Limitations documented alongside findings | Results-and-limitations.md, experimental protocol §Bias |
| Reproducibility | Deterministic seed, Vitest suites, snapshot export |

**Tag:** (N) business case structure · (H) problem origin.

---

## 8. References

- [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — transparent formulas and scenario tables
- [`charter.md`](charter.md) — project charter
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT
- [`../documents/05-business-case.md`](../documents/05-business-case.md) — pointer document in library
- [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md) — feasibility study with alternatives analysis
