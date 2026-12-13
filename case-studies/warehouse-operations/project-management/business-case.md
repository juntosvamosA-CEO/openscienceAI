# Business Case — Logic Without Invented ROI

**Classification:** Prospective reasoning only. **EVID-WH-010:** No verified savings, approvals, or pilot outcomes.

---

## 1. Problem economics (qualitative)

| Factor | Mechanism | Evidence class |
|--------|-----------|----------------|
| Stow search time | Extra travel + evaluation per tote | OBSERVED pattern |
| Failed attempts | Rework loops before confirm scan | TO VALIDATE measure |
| Unfair KPI comparison | Misattributed variance to individuals | REPORTED + design |
| Control-room load | Manual synthesis of exceptions | OBSERVED |

No euro/dollar figures are asserted as realized.

---

## 2. Value hypothesis chain

```mermaid
flowchart TD
  A[OBSERVED pick/stow asymmetry] --> B[Hypothesis: search waste]
  B --> C{Authorized measurement?}
  C -->|Pending| D[GAP-WH-001]
  C -->|Yes| E[Baseline SDS / FLA]
  E --> F[Policy options W03/W04]
  F --> G[W08 synthetic compare]
  G --> H[Illustrative sensitivity W10]
  H --> I[Pilot gates only]
```

---

## 3. Solution components (cost drivers — illustrative)

| Component | Cost nature | Portfolio status |
|-----------|-------------|------------------|
| Engineering / integration | Labor, event fabric | Not estimated |
| Change management | Training, SOP updates | W11 concept |
| Governance / legal | DPIA, works council | GAP-WH-003 |
| Infrastructure | Cloud, observability | Not scoped |

[`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) provides **scenario sliders**, not forecasts.

---

## 4. Benefits (types, not amounts)

| Benefit type | Description | Verification path |
|--------------|-------------|-------------------|
| Operational | Lower search waste | Time study + pilot |
| Quality | Fewer mis-slots | Exception rates |
| Fairness | Context-adjusted views | HR policy + W06 |
| Decision speed | Control-room snapshot | W01 usability study |

---

## 5. Alternatives considered

| Option | Tradeoff |
|--------|----------|
| Do nothing | Zero cost; search asymmetry persists |
| Buy WMS module only | Requires system access; may ignore congestion |
| Pick optimization first | Risk optimizing non-binding constraint |
| **Portfolio approach** | Synthetic proof first, pilot second |

---

## 6. Decision gates (production)

1. Legal/privacy approval for any worker metrics.  
2. Baseline measurement accepted by ops leadership (**not claimed done**).  
3. Shadow-mode non-inferiority on safety/exceptions.  
4. L3 human approval workflow operational.

---

## 7. Alignment with open science

Claims map to evidence.json; synthetic results never presented as warehouse KPI deltas in marketing copy.

**Tag:** (N) business case structure · (H) problem origin.