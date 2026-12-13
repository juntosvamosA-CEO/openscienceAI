# Operational Discovery — Warehouse Operations

**Document class:** Sanitized field reconstruction (SRC-WH-FIELD-001 derivative).  
**Immersion window:** August 2026 operational immersion, **anonymized facility**.  
**Methodology tags:** (H) historically applied during immersion/discovery · (M) methodology-aligned practice · (N) newly proposed analytical work

---

## 1. Discovery intent

Translate firsthand floor and control-room observation in a **highly automated European e-commerce fulfillment environment** into testable engineering hypotheses—without claiming access to internal WMS/WES/WCS schemas, contractual KPIs, or management approvals.

| Objective | Success signal (portfolio) | Status |
|-----------|---------------------------|--------|
| Reconstruct stow vs pick decision asymmetry | Documented OBSERVED claims EVID-WH-001 | Documented |
| Frame fairness of trainer-reported productivity targets | REPORTED context EVID-WH-002; W06 prototype | Partial |
| Prioritize storage-availability intelligence over premature pick optimization | Field blueprint §6–§7 | Documented |
| Build synthetic laboratory for policy comparison | W08 arms A–D Tested | Implemented |

---

## 2. Operating context (public pattern only)

| Dimension | OBSERVED / REPORTED | TO VALIDATE |
|-----------|---------------------|-------------|
| Facility archetype | High-automation e-commerce FC with multi-level storage, mechanized transport, handheld task UIs | Exact vendor stack, zone topology |
| Automation scope | Material handling and task presentation automated; some human search/decision steps remain | Which steps are policy vs software constraint |
| Portfolio access | Walk-through, trainer dialogue, control-room tour (qualitative) | Authorized time studies, scanner logs |
| Systems of record | **Not accessed** in this study | Event schemas, slotting rules in production |

**(H)** Gemba-style floor walks on inbound/stow and outbound/pick paths.  
**(M)** Observation notes structured by task kind, exception path, and decision owner (human vs system).  
**(N)** Synthetic digital twin (`src/features/warehouse`) for counterfactual policy tests.

---

## 3. Evidence model

| Class | Meaning | Example in this case study |
|-------|---------|------------------------------|
| **OBSERVED** | Directly seen during immersion | Pick: scanner points to next bin; stow: operator searches feasible locations |
| **REPORTED** | Credible third-party statement, not independently measured | trainer-reported pick/stow productivity targets described as difficult for many operators |
| **TO VALIDATE** | Hypothesis or design requiring authorized data | Production search-time distribution by zone/tenure |

Claims in [`../results/evidence.json`](../results/evidence.json) map to portfolio categories (Directly Observed, User-Reported, Inferred, Proposed, Tested, etc.).

---

## 4. Field view — core loops

### 4.1 Stow (human search loop) — OBSERVED

1. Receive tote/container at stow station with item identity known to system.  
2. System may indicate target zone or aisle; **specific free location often not predetermined**.  
3. Operator walks aisle structure, evaluates fit (dimensions, restrictions, partial occupancy).  
4. Failed attempts (blocked slot, poor fit, congestion) extend cycle time.  
5. Confirmation scan commits occupancy.

**Friction hypothesis (N):** Search waste scales with occupancy volatility, SKU profile breadth, and visibility latency—not operator intent alone.

### 4.2 Pick (scanner-guided loop) — OBSERVED

1. Work queue assigns pick tour.  
2. Handheld directs **next location and quantity** sequentially.  
3. Exceptions branch to problem-solving or control-room coordination.

**Asymmetry (INFERRED → EVID-WH-003):** Picking decision path is more system-led; stow retains a human search-and-feasibility burden.

### 4.3 Exception paths — OBSERVED (qualitative)

| Path | Typical trigger | Decision owner |
|------|-----------------|----------------|
| Short pick / mismatch | Inventory disagreement | Problem solver + control room |
| Location blocked | Maintenance, safety | Supervisor reroute |
| Stow reject | Hard fit failure | Operator search alternate |
| Equipment delay | Transport backlog | Control room pacing |

**(M)** SIPOC and BPMN in [`../processes/`](../processes/).

---

## 5. Productivity and fairness — REPORTED

Trainers **reported** approximate pick and stow productivity targets, with emphasis that:

- Many operators struggle to sustain these rates across a full shift.  
- Favorable conditions (SKU mix, congestion, equipment availability) materially affect outcomes.

| Interpretation | Classification |
|----------------|----------------|
| Targets exist and are communicated | REPORTED |
| Targets are invalid for all contexts | **Not claimed** — requires measurement |
| Targets should be context-adjusted before individual comparisons | (N) W06 design principle EVID-WH-008 |

---

## 6. Control-room and intelligence gap — OBSERVED + (N)

Control room staff synthesize backlog, exceptions, and pacing across zones. **OBSERVED:** human judgment central; consolidated “storage availability intelligence” not surfaced as a first-class control-room product in the immersion window.

**(N)** W01 Control Room as **first AI interface**—decision support and navigation, not unsupervised execution (see [`../architecture/overview.md`](../architecture/overview.md)).

---

## 7. GenAI positioning — (N)

Generative AI is treated as **interface and explanation layer** (SOP retrieval, narrative summaries, recommendation rationale)—**not** the primary mixed-integer optimizer for slotting. Hard constraints remain deterministic (W04, domain `constraints.ts`).

---

## 8. Boundaries (what this discovery does **not** establish)

- Measured search times, failed-attempt rates, or pick-path inefficiency in production.  
- Formal management approval of any pilot or budget.  
- Financial ROI, payback, or realized savings (EVID-WH-010).  
- Legal basis for processing individual worker performance data (GAP-WH-003).

---

## 9. Traceability

| Artifact | Role |
|----------|------|
| [`field-blueprint.md`](field-blueprint.md) | Full 18-section navigable blueprint |
| [`hypotheses.md`](hypotheses.md) | Testable statements linked to modules |
| [`observation-agenda.md`](observation-agenda.md) | Next authorized field measurements |
| `src/features/warehouse/` | Synthetic validation environment |