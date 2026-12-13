# Warehouse Operations — Applied Research & Project Management Dossier



---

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


---

# Project Charter — AI-Augmented Warehouse Operations

| Field | Value |
|-------|--------|
| Project name | AI-Augmented Warehouse Operations (portfolio reference) |
| Type | Independent field-based engineering concept |
| Sponsor (portfolio) | OpenscienceAI portfolio owner |
| Facility context | Highly automated European e-commerce fulfillment environment (anonymized) |
| Immersion anchor | August 2026 operational immersion |
| Production sponsor | **Not established** in this repository |

---

## Problem statement

High automation does not eliminate human decision load. **OBSERVED** asymmetry: picking is scanner-guided; stow requires search for feasible storage. **REPORTED** productivity targets (exact rates withheld from public derivatives) may ignore occupancy and exception context.

---

## Objectives

| # | Objective | Success criteria (portfolio) |
|---|-----------|------------------------------|
| O1 | Document sanitized field blueprint | 18-section blueprint + evidence register |
| O2 | Implement testable synthetic laboratory | W01–W12 + Vitest/E2E green |
| O3 | Demonstrate constrained slotting & simulation | EVID-WH-004, EVID-WH-005 |
| O4 | Govern autonomy & worker analytics | L3 cap, W06 disclaimers |
| O5 | Prepare pilot **design** (not execution) | Pilot gates documented |

**Out of scope:** Live WMS integration, measured ROI claims, management sign-off.

---

## Methodology classification

| Activity | Tag |
|----------|-----|
| August 2026 gemba and trainer dialogue | (H) |
| DMAIC, SIPOC, BPMN, FMEA framing | (M) |
| Synthetic twin, W08 experiments, W10 scenarios | (N) |

---

## Deliverables

| Deliverable | Location | Status |
|-------------|----------|--------|
| Field blueprint | research/field-blueprint.md | Done |
| Architecture & autonomy | architecture/ | Done |
| Playbook W01–W12 | implementation/playbook/ | Done |
| Validation package | validation/ | Done |
| Workbench prototype | src/features/warehouse | Implemented |

---

## Assumptions & constraints

- Synthetic data only in public demo.  
- No vendor or client identifiers in docs.  
- Evidence accuracy per AGENTS.md classifications.

---

## Authority

Portfolio owner approves publication. Production deployment authority **Pending** external sponsor.

---

## References

- [`wbs-roadmap.md`](wbs-roadmap.md)  
- [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../results/evidence.json`](../results/evidence.json)


---

# Control Plan — PDCA & Operational Controls

**Tag:** (M) PDCA / control plan practice · (N) applied to synthetic prototype with production hooks documented.

---

## Plan

| Control objective | Metric | Target (portfolio) |
|-------------------|--------|---------------------|
| Domain correctness | Vitest warehouse suite | 100% pass in CI |
| Evidence honesty | Register classification audit | No inflated claims |
| Autonomy boundary | L4/L5 actions rejected | Tested |
| UX transparency | Simulation banners | Visible on workbench |
| Worker fairness | W06 disclaimer present | Unit tested |

---

## Do

| Activity | Frequency | Owner |
|----------|-----------|-------|
| Run `npm test -- tests/features/warehouse` | Per PR | Engineering |
| E2E warehouse workflows | Per PR / nightly | CI |
| Evidence.json review on claim changes | Per edit | Portfolio |
| FMEA spot check on autonomy change | Ad hoc | Governance |

---

## Check

| Checkpoint | Method |
|------------|--------|
| Acceptance matrix | [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md) |
| Implementation matrix | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) |
| Pilot gate readiness | [`../validation/pilot-gates.md`](../validation/pilot-gates.md) |

---

## Act

| Signal | Action |
|--------|--------|
| CI failure | Block merge; root-cause in PR |
| New OBSERVED field note | Propose evidence record; do not auto-publish as Tested |
| Pilot sponsor engaged | Activate Phase 7 WBS; legal review |

---

## Statistical controls (production — Pending)

| Metric | Chart type | Trigger |
|--------|------------|---------|
| SDS | X-bar by zone | > control limit → slotting review |
| FLA | p-chart | Spike → occupancy audit |
| Exception MTTR | Run chart | Trend → training |

Not active without authorized data.

---

## Document control

| Version | Change | GOV |
|---------|--------|-----|
| 1.0 | Initial warehouse control plan | GOV-001 doc trace |

CHANGELOG.md at repo root for portfolio-wide changes.


---

# FMEA — Storage Decision & Governance

**Scope:** Stow location selection, slotting recommendations, autonomy gates, productivity views.  
**Tag:** (M) FMEA methodology · (N) applied to proposed AI-augmented flows.

Scale: Severity (S) 1–10, Occurrence (O) 1–10, Detection (D) 1–10, RPN = S×O×D (illustrative, not calibrated).

| ID | Failure mode | Effect | S | Cause | O | Controls | D | RPN | Action |
|----|--------------|--------|---|-------|---|----------|---|-----|--------|
| F-01 | Recommend infeasible location | Mis-slot, pick failure | 8 | Volume-only heuristic | 4 | Hard constraints W04 | 2 | 64 | Keep constraint tests in CI |
| F-02 | Auto-apply without approval | Wrong inventory placement | 9 | L4 enabled | 2 | L3 cap W12 | 1 | 18 | Block L4/L5 |
| F-03 | PLC / equipment write-back | Safety incident | 10 | Rogue integration | 1 | No connectors | 1 | 10 | Architecture review |
| F-04 | Individual performance ranking | HR harm, grievance | 8 | Raw KPI dashboard | 5 | W06 disclaimer, no leaderboard | 3 | 120 | DPIA before production |
| F-05 | Stale occupancy data | Bad rank list | 6 | Event lag | 5 | W03 timestamps, TO VALIDATE sync | 4 | 120 | Pilot shadow mode |
| F-06 | GenAI hallucinated SOP | Unsafe procedure | 7 | External LLM | 3 | W11 local corpus only | 2 | 42 | Corpus approval workflow |
| F-07 | Congestion ignored | Aisle gridlock | 6 | Rank without congestion | 4 | congestionScore in rank | 3 | 72 | W08 arm D validation |
| F-08 | Exception not audited | Repeat incidents | 5 | Missing log | 4 | W07 history | 2 | 40 | E2E exception test |
| F-09 | False pick inefficiency claim | Wrong investment | 4 | Premature optimize | 3 | W05 framing | 2 | 24 | Diagnose gates §7 |
| F-10 | Re-identification in docs | Privacy harm | 7 | Naming facility | 2 | Anonymization policy | 2 | 28 | Editorial review |

---

## Review cadence

| Event | Action |
|-------|--------|
| New autonomy level proposed | Re-score F-02, F-03 |
| Production pilot charter | Re-score F-04, F-05 |
| Corpus update | Re-score F-06 |

Link: [`risk-register.md`](risk-register.md) · [`../governance/responsible-ai.md`](../governance/responsible-ai.md).


---

# Requirements Traceability Matrix

**Req IDs** are portfolio-level; verification type: Doc, Domain, UI, Auto, Prod.

| Req ID | Requirement | Source | WBS | Module | Verification | Status |
|--------|-------------|--------|-----|--------|--------------|--------|
| WH-R-001 | Document stow/pick asymmetry (sanitized) | Field immersion | 0.2 | — | Doc + EVID-WH-001 | Met |
| WH-R-002 | No live WMS connector in public demo | Charter | 1.x | — | Code review | Met |
| WH-R-003 | Hard-constraint slotting before score | Blueprint §6 | 2.2 | W04 | Auto Vitest | Met |
| WH-R-004 | Inventory conservation on mutations | Domain | 1.2 | domain | Auto | Met |
| WH-R-005 | Zone storage summaries | Blueprint §6 | 2.1 | W03 | UI + Auto | Met |
| WH-R-006 | Control room null-safe KPIs | Blueprint §8 | 3.1 | W01 | Auto acceptance | Met |
| WH-R-007 | Exception audit trail | FMEA F-08 | 3.2 | W07 | Auto | Met |
| WH-R-008 | Productivity context adjustment | Blueprint §5 | 4.1 | W06 | Auto disclaimer | Met |
| WH-R-009 | Picking diagnose-not-optimize copy | Blueprint §7 | 4.2 | W05 | Auto acceptance | Met |
| WH-R-010 | Simulation arms A–D deterministic | Blueprint §11 | 5.1 | W08 | Auto | Met |
| WH-R-011 | Forecast exposes assumptions | — | 5.2 | W09 | Auto | Met |
| WH-R-012 | Sensitivity labeled illustrative | EVID-WH-010 | 5.3 | W10 | Auto | Met |
| WH-R-013 | Knowledge from approved docs only | Governance | 6.1 | W11 | Auto | Met |
| WH-R-014 | Autonomy capped at L3 | Blueprint §9 | 6.2 | W12 | Auto | Met |
| WH-R-015 | E2E workbench navigation | Charter O2 | 6.3 | UI | E2E | Met |
| WH-R-016 | Authorized production baseline | GAP-WH-001 | 7.1 | — | Prod | Pending |
| WH-R-017 | DPIA for worker metrics | GAP-WH-003 | 7.x | — | Prod | Pending |
| WH-R-018 | Shadow-mode pilot | Pilot gates | 7.2 | — | Prod | Pending |

---

## Test mapping

| Auto artifact | Covers |
|---------------|--------|
| tests/features/warehouse/invariants.test.ts | WH-R-003, 004, 010, 013, 014 |
| tests/features/warehouse/acceptance.test.ts | WH-R-006–012 |
| e2e/warehouse-workflows.spec.ts | WH-R-015 |

Full plan: [`../validation/test-plan.md`](../validation/test-plan.md).


---

# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner | Tag |
|----|------|------------|--------|------------|-------|-----|
| R-01 | Evidence over-claim (prototype as production) | Med | High | acceptance-matrix, EVID-WH-010 | Portfolio | M |
| R-02 | Re-identification via doc combinations | Low | High | Anonymization notice, no site names | Portfolio | M |
| R-03 | Worker analytics without DPIA | Med | High | GAP-WH-003, block production W06 IDs | Legal/HR | M |
| R-04 | Integration touches safety systems | Low | Critical | No PLC path, L5 blocked | Engineering | N |
| R-05 | Pilot denied — no baseline data | Med | Med | Observation agenda O-1 | Sponsor | H |
| R-06 | WMS team unavailable for GAP-WH-002 | Med | Med | Synthetic pick diagnostics only | IT | N |
| R-07 | Target culture ignores context | Med | Med | W06 education materials | IE/HR | H |
| R-08 | Simulation miscalibrated | Med | Low | Label synthetic; recalibrate after field | IE | N |
| R-09 | Scope creep into pick optimizers | Med | Med | Blueprint §7 gates | Portfolio | M |
| R-10 | Open-source credential leak | Low | High | No secrets in repo; CI scans | Engineering | M |

---

## Risk response matrix

| Strategy | Risks |
|----------|-------|
| Avoid | R-04 (no industrial control) |
| Mitigate | R-01, R-03, R-07 |
| Transfer | R-05 (sponsor authorization) |
| Accept | R-08 (until calibration data) |

Review: monthly in active pilot; quarterly in portfolio-only mode.


---

# Stakeholders & RACI

**Note:** Roles are **generic** for a fulfillment center. No employer/client names.

| Stakeholder | Interest | Comm. frequency |
|-------------|----------|-----------------|
| Floor operators (stow/pick) | Clear tasks, fair metrics | Per shift (production) |
| Team leaders | Throughput, exceptions | Daily |
| Problem solvers | Short picks, inventory fixes | Exception-driven |
| Control room | Zone health, pacing | Continuous |
| Industrial engineering | Methods, standards | Weekly |
| IT / WMS team | Integration, data | Sprint-based |
| Legal / HR / privacy | Worker data, DPIA | Gate-based |
| Portfolio owner | Evidence accuracy, publication | Ad hoc |

---

## RACI — portfolio reference prototype

| Activity | Ops Mgmt | IE | IT | Control room | Portfolio | Legal/HR |
|----------|----------|----|----|--------------|-------------|----------|
| Field blueprint (sanitized) | C | C | I | C | **R/A** | I |
| Synthetic W01–W12 build | I | C | C | I | **R/A** | I |
| Evidence register | I | I | I | I | **R/A** | C |
| Pilot design doc | A | R | C | C | C | C |
| Authorized production pilot | **A** | R | R | C | I | **A** |
| Worker productivity analytics | I | C | R | I | C | **A** |
| Autonomy above L3 | **A** | C | R | C | C | **A** |

R = Responsible · A = Accountable · C = Consulted · I = Informed

---

## RACI — illustrative production capabilities

| Capability | Operator | Team lead | Control room | WMS IT | Governance |
|------------|----------|-----------|--------------|--------|------------|
| L1 suggestions | I | I | C | R | I |
| L2 ranked list | C | C | R | R | I |
| L3 approved slot commit | C | A | R | R | C |
| L4 auto-slot | I | I | C | R | **A** (blocked in reference) |

**Tag:** (M) stakeholder analysis standard · (H) roles inferred from immersion.


---

# TCO / ROI Sensitivity (Illustrative Only)

> **WH-DOC-012-SRC** · Version 1.1 · 2026-12-13  
> **⚠ SYNTHETIC** — does **not** represent measured facility performance, approved budgets, or realized ROI (EVID-WH-010)  
> **Implementation:** W10 module · `src/features/warehouse/application/businessIntel.ts`

---

## 1. Purpose

Document the **exact** sensitivity math used in the reference laboratory so reviewers can audit economics without running the UI — and so spreadsheet recreations match the code.

---

## 2. Code-aligned formulas (integer minor units / cents)

From `runEconomicSensitivity`:

\[
laborGain = \frac{searchTimeReductionPct}{100} \times 160 \times laborHourValueMinor
\]

\[
failGain = \frac{failedAttemptReductionPct}{100} \times qualityCostAvoidedMinor
\]

\[
estimatedNetBenefitMinor = \mathrm{round}(laborGain + failGain - implementationCostMinor)
\]

| Symbol | Meaning | Notes |
|--------|---------|-------|
| `searchTimeReductionPct` | Assumed % reduction in search-related labor | **Assumption** — not measured |
| `160` | Synthetic hours/month proxy | Hard-coded laboratory constant |
| `laborHourValueMinor` | Loaded labor value in minor currency units | **Assumption** |
| `failedAttemptReductionPct` | Assumed % reduction in failed stow attempts | **Assumption** |
| `qualityCostAvoidedMinor` | Assumed quality/rework cost pool avoided | **Assumption** |
| `implementationCostMinor` | One-time implementation cost | **Assumption** (CAPEX-like) |

**OPEX:** Not separately parameterized in the lab function; treat ongoing monitoring/training as qualitative TCO checklist below. Any production model must add annual OPEX explicitly.

**Payback (derived, not in code):** if monthly net \(> 0\),

\[
Payback_{months} \approx \frac{implementationCostMinor}{laborGain + failGain}
\]

(Only valid when the denominator uses the same period as the 160-hour monthly proxy.)

---

## 3. Default synthetic scenarios (`defaultSensitivityScenarios`)

| Scenario | searchTimeReductionPct | failedAttemptReductionPct | laborHourValueMinor | qualityCostAvoidedMinor | implementationCostMinor |
|----------|-----------------------:|--------------------------:|--------------------:|------------------------:|------------------------:|
| Conservative | 5 | 10 | 3 500 | 50 000 | 250 000 |
| Base | 15 | 25 | 3 500 | 80 000 | 250 000 |
| Optimistic | 25 | 40 | 3 500 | 120 000 | 250 000 |

### Worked net benefits (same formulas)

| Scenario | laborGain | failGain | net (estimatedNetBenefitMinor) |
|----------|----------:|---------:|-------------------------------:|
| Conservative | 28 000 | 5 000 | **−217 000** |
| Base | 84 000 | 20 000 | **−146 000** |
| Optimistic | 140 000 | 48 000 | **−62 000** |

Under default synthetic inputs, **all three nets are negative** relative to a 250 000 implementation cost in a single monthly-equivalent window. That is intentional: the lab shows that large CAPEX needs either (a) sustained multi-month benefits, (b) lower implementation cost, or (c) measured levers larger than these placeholders — none of which are claimed as facility truth.

---

## 4. TCO checklist (production estimating)

| Line item | In prototype? | Notes |
|-----------|---------------|-------|
| Software engineering | No € quote | Lab only |
| WMS change requests | Pending discovery | Often dominant |
| Handheld UX changes | Pending | Vendor CR |
| Training hours | Qualitative W11 | |
| Governance / legal / DPIA | GAP-WH-003 | |
| Ongoing model monitoring | Proposed | Add to OPEX |

**CAPEX sketch (illustrative categories only):** implementation engineering + WMS CR + training design.  
**OPEX sketch:** licenses (if any), monitoring, periodic recalibration, support.

---

## 5. Decision use

Use sensitivity to **rank levers** (search-time % vs failed-attempt % vs implementation cost), not to approve capital. Replace every assumption with authorized measurements before sponsor ROI language.

**Related:** [`business-case.md`](business-case.md) · [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md) · W10 playbook chapter.



---

# WBS & Implementation Roadmap (Phases 0–7)

| Phase | WBS ID | Work package | Tag | Module | Status |
|-------|--------|--------------|-----|--------|--------|
| **0** | 0.1 | Charter, anonymization, evidence taxonomy | H+M | — | Done |
| | 0.2 | Field blueprint 18 sections | H | — | Done |
| | 0.3 | Observation agenda | N | — | Done |
| **1** | 1.1 | Domain types, geometry, constraints | N | W02 | Done |
| | 1.2 | Inventory conservation invariants | N | domain | Tested |
| | 1.3 | Seeded synthetic facility | N | W02 | Done |
| **2** | 2.1 | Zone occupancy summaries | N | W03 | Done |
| | 2.2 | Constrained slotting rank | N | W04 | Tested |
| | 2.3 | Storage maturity L0–L4 doc | N | §6 blueprint | Done |
| **3** | 3.1 | Control room snapshot KPIs | N | W01 | Done |
| | 3.2 | Exception lifecycle | N | W07 | Tested |
| **4** | 4.1 | Productivity context model | N | W06 | Implemented |
| | 4.2 | Picking diagnostics framing | N | W05 | Done |
| **5** | 5.1 | Simulation arms A–D | N | W08 | Tested |
| | 5.2 | Capacity forecast assumptions | N | W09 | Done |
| | 5.3 | Sensitivity scenarios | N | W10 | Done |
| **6** | 6.1 | Knowledge assistant corpus | N | W11 | Tested |
| | 6.2 | Governance & autonomy cap | M+N | W12 | Tested |
| | 6.3 | Playbook + validation docs | M | — | Done |
| **7** | 7.1 | Authorized baseline measurement | M | — | **Pending** |
| | 7.2 | Shadow-mode pilot | N | — | **Pending** |
| | 7.3 | Production integration design | N | — | **Pending** |

---

## Milestone timeline (portfolio actuals)

| Milestone | Target | Actual |
|-----------|--------|--------|
| M0 — Documentation skeleton | Q4 2026 | Complete |
| M1 — Vitest warehouse suite green | Q4 2026 | Complete |
| M2 — E2E workbench | Q4 2026 | Per CI |
| M3 — Pilot ready | TBD | Blocked on sponsor |

---

## Dependencies

```mermaid
flowchart LR
  P0[Phase 0 docs] --> P1[Model]
  P1 --> P2[Storage]
  P2 --> P3[Control/Exception]
  P3 --> P4[Productivity/Pick]
  P4 --> P5[Sim/Forecast/BI]
  P5 --> P6[Governance]
  P6 --> P7[Field pilot]
```

---

## Requirements trace

[`requirements-traceability.md`](requirements-traceability.md)


---

# SIPOC — Stow and Pick (Anonymized Facility)

**Tag:** (M) SIPOC · (H) process shape from August 2026 immersion.

---

## Stow SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Inbound decant stations | Tote/container with SKU identity | Operator searches aisle structure for feasible bin → confirm scan | Occupancy updated; tote cleared | WMS/WES (external), transport system, team leader, problem solver |
| Prior shift slotting outcomes | Zone congestion state | | Stow task complete event | Control room pacing |
| Master data (dims/restrictions) | Safety rules | | | |

**Supplier notes:** Synthetic master data in W02; production interfaces **Pending**.

---

## Pick SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Outbound order release | Pick tour queue | Scanner-directed sequential pick at bins | Picked units to pack buffer | WMS pick engine (external), pack stations |
| Inventory records | Location IDs | | Pick confirm events | Control room on exceptions |
| Slotting / forward pick | Handheld UI | | | Problem solvers |

---

## SIPOC — Control room exception coordination

| S | I | P | O | C |
|---|---|---|---|---|
| Floor scanners | Exception alerts | Triage, reroute, escalate | Resolved exception log | Operators, team leaders, maintenance |
| Transport backlog signals | KPI boards (qualitative) | | Restored flow | IT support |

---

## Portfolio intelligence overlay (N)

| Process step | W module augmentation |
|--------------|----------------------|
| Pre-stow feasibility | W03 occupancy, W04 rank |
| Exception | W07 lifecycle |
| Shift review | W01 snapshot, W06 context rates |
| Policy what-if | W08 simulation |

BPMN detail: [`bpmn.md`](bpmn.md).


---

# BPMN — Stow Search & Scanner-Guided Pick

**Tag:** (M) BPMN-style modeling · (H) flows observed in anonymized facility · (N) recommended L2/L3 insertions.

---

## Stow process (as-is)

```mermaid
flowchart TD
  Start((Start)) --> Receive[Receive stow task / tote]
  Receive --> Hint{System gives specific free bin?}
  Hint -->|Rarely / partial| Search[Walk aisle — evaluate fit & restrictions]
  Hint -->|Sometimes zone only| Search
  Search --> Fit{Hard feasible?}
  Fit -->|No| Search
  Fit -->|Yes| Scan[Confirm scan — commit occupancy]
  Scan --> End((Complete))
  Fit -->|Blocked/maintenance| Exc1[Exception: alternate search or supervisor]
  Exc1 --> Search
```

**Portfolio to-be insertion (N):** After `Receive`, optional `W04 ranked candidate list` (L2); `Human approve` (L3) before `Scan`.

---

## Pick process (as-is)

```mermaid
flowchart TD
  Start((Start)) --> Assign[Assigned pick tour]
  Assign --> Direct[Handheld directs next location + qty]
  Direct --> Travel[Travel to bin]
  Travel --> Pick[Pick & scan confirm]
  Pick --> More{More lines?}
  More -->|Yes| Direct
  More -->|No| End((Complete))
  Pick --> Short{Short / empty / damage?}
  Short -->|Yes| PS[Problem solve / control room]
  PS --> Direct
```

**Note:** Optimize only after diagnose gates in [`../research/field-blueprint.md`](../research/field-blueprint.md) §7.

---

## Exception subprocess (shared)

```mermaid
flowchart LR
  E[Exception detected] --> Log[Log state W07]
  Log --> Assign[Assign role]
  Assign --> Investigate[Investigate]
  Investigate --> Resolve[Resolve]
  Resolve --> Close[Close + audit]
```

---

## Legend

| Shape | Meaning |
|-------|---------|
| Rectangle | Activity |
| Diamond | Decision |
| W07 | Reference exception module |

Cross-walk: [`as-is-to-be.md`](as-is-to-be.md) · [`value-stream.md`](value-stream.md).


---

# As-Is → To-Be Process Evolution

**Scope:** Stow search path and control-room intelligence. Pick path remains **diagnose-first**.

| Dimension | As-is (OBSERVED / REPORTED) | To-be (N) — portfolio reference |
|-----------|----------------------------|----------------------------------|
| Stow next location | Operator search | L2 ranked feasible set + explain |
| Occupancy visibility | Partial / zone-level | W03 L1–L2 maturity |
| Failed attempt feedback | Implicit (operator learning) | FLA metric + W08 policy tests |
| Congestion | Felt on floor | congestionScore in rank (synthetic) |
| Control room picture | Human synthesis | W01 unified snapshot |
| Productivity dialogue | Raw targets (rates withheld publicly) | W06 context-adjusted **process** view |
| Autonomy | Fully manual commit | L3 gated apply |
| GenAI | Ad hoc questions | W11 approved SOP retrieval |
| Systems integration | WMS authoritative external | Event fabric (proposed, Pending) |

---

## Transition principles

1. **No L4 auto-slot** without new FMEA and legal review.  
2. **Shadow mode** before any handheld UX change (pilot gates).  
3. **Measure** SDS/FLA before claiming improvement.

---

## Capability maturity

| Area | As-is level | To-be target (pilot) |
|------|-------------|----------------------|
| Storage intelligence | L0–L1 | L2–L3 |
| Pick optimization | Unknown routing | Diagnose only |
| Governance | Implicit | W12 explicit |

**Tag:** (H) as-is · (N) to-be · (M) staged migration pattern.

TOC: [`toc-analysis.md`](toc-analysis.md).


---

# Value Stream Map — Stow Unit of Flow

**Unit:** One successful stow (tote → occupied bin). **Tag:** (M) VSM · (H)+(N).

---

## Current state (qualitative)

| Step | Activity | VA? | Notes |
|------|----------|-----|-------|
| 1 | Receive tote at station | VA | |
| 2 | Read task / SKU | VA | |
| 3 | Travel to aisle entry | NVA-but-necessary | |
| 4 | **Search & evaluate bins** | **NVA waste candidate** | OBSERVED burden |
| 5 | Failed fit / retry loops | **NVA** | TO VALIDATE rate |
| 6 | Confirm scan | VA | |
| 7 | Return / next tote | Necessary | |

**Portfolio hypothesis:** Step 4–5 dominate cycle time under high occupancy.

---

## Future state (with W03/W04)

| Step | Change |
|------|--------|
| 4 | Directed to top-k feasible bins (L2) |
| 5 | Reduced retries (target in simulation, not production) |
| — | Control room sees rising FLA zones early (W01) |

---

## Metrics on map

| Metric | Symbol | Data |
|--------|--------|------|
| Search duration per stow | SDS | Synthetic W08 |
| Failed location attempts | FLA | Synthetic |
| Lead time | LT | Pending time study |
| Process time | PT | Pending |

---

## Pick stream (summary)

Scanner-guided steps largely VA; **do not** shrink pick travel until stow-driven slot churn validated (W05).

```mermaid
flowchart LR
  subgraph stow [Stow VSM focus]
    A[Receive] --> B[Search/evaluate]
    B --> C[Scan]
  end
  subgraph pick [Pick - diagnose later]
    D[Direct] --> E[Pick] --> D
  end
  C -.->|slot quality| D
```

DMAIC: [`../research/dmaic-plan.md`](../research/dmaic-plan.md).


---

# Root Cause Analysis — Stow Search Waste

**Method:** Fishbone (Ishikawa) + 5-Why framing. **Tag:** (M) RCA · (H) problem from immersion · (N) synthetic validation.

---

## Fishbone categories

| Category | Contributors | Evidence |
|----------|--------------|----------|
| Method | No ranked feasible list; zone-only hints | OBSERVED |
| Machine/software | WMS may not expose real-time free bin | TO VALIDATE |
| Material | SKU dimension diversity, restrictions | OBSERVED (qualitative) |
| Manpower | Training on search heuristics | REPORTED difficulty of targets |
| Measurement | Raw rate KPIs without context | REPORTED |
| Environment | Congestion, multi-level travel | OBSERVED |

---

## 5-Why (illustrative — not proven production rates)

1. **Why** long stow cycle? → Operator walks multiple bays before success.  
2. **Why** multiple bays? → Several candidates fail hard fit.  
3. **Why** fail fit? → Occupancy and dimensions not visible until at bin.  
4. **Why** not visible? → Intelligence at L0–L1 maturity.  
5. **Why** accept L0? → Picking automation prioritized; stow decision left human.

**Stopping rule:** Stop at system/policy level — **not** individual operator blame.

---

## Countermeasures (linked)

| Cause cluster | Countermeasure | Module |
|---------------|----------------|--------|
| Low visibility | Occupancy summaries | W03 |
| Feasibility errors | Hard-constraint rank | W04 |
| Congestion | Score + simulation arm D | W08 |
| Unfair KPIs | Context adjustment | W06 |
| Repeat exceptions | Audited workflow | W07 |

FMEA: [`../project-management/fmea.md`](../project-management/fmea.md).


---

# Theory of Constraints — Where Is the System Constraint?

**Tag:** (N) TOC analytical lens · (H) grounded in observed asymmetry.

---

## System goal (generic FC)

Reliably ship customer orders on time with safe, sustainable floor labor.

---

## Candidate constraints (hypothesis ranking)

| Rank | Candidate constraint | Rationale | Test |
|------|---------------------|-----------|------|
| 1 | **Stow search / slot feasibility** | OBSERVED human search loop; pick is system-led | SDS/FLA baseline |
| 2 | Transport capacity | Qualitative congestion mentions | W09/W08 arm D |
| 3 | Exception handling capacity | Control room load | Exception MTTR |
| 4 | Pick path length | Not proven binding | W05 + WMS data |
| 5 | Pack/outbound | Out of immersion scope | — |

**Portfolio stance:** Elevate storage intelligence **before** investing in pick sequencer optimization.

---

## Five focusing steps (applied prospectively)

| Step | Action | Artifact |
|------|--------|----------|
| 1 Identify | Hypothesize stow search | This doc |
| 2 Exploit | Better hints without new automation capex | W03 L1–L2 |
| 3 Subordinate | Pick slot requests defer to stow feasibility policy | Blueprint §7 |
| 4 Elevate | Ranked slotting + congestion policy | W04, W08 |
| 5 Inertia | Avoid declaring victory from synthetic alone | EVID-WH-010 |

---

## Drum-buffer-rope (conceptual)

| Element | Stow context |
|---------|--------------|
| Drum | Inbound release rate aligned to stow capacity |
| Buffer | WIP totes in stow zones |
| Rope | Control room release signals (W01) |

**Production tuning Pending** authorized data.

---

## Policy conflict matrix

| Policy | Helps stow | Hurts pick | Resolution |
|--------|------------|------------|------------|
| Dense storage | Space | Travel | W08 trade-off experiments |
| Hot SKU forward | Pick | Stow churn | Diagnose first |

Related: [`value-stream.md`](value-stream.md).


---

# DMAIC Plan — Storage Search & KPI Fairness

**Program:** Independent field-based engineering concept (warehouse operations).  
**Methodology:** (M) DMAIC as structured improvement frame · (H) problem anchored in August 2026 immersion · (N) synthetic Measure/Analyze in W08/W06.

---

## Charter link

Project charter: [`../project-management/charter.md`](../project-management/charter.md).

---

## Define

| Element | Content |
|---------|---------|
| Problem | OBSERVED stow search vs scanner-guided pick asymmetry; REPORTED rigid productivity anchors |
| CTQ | Search duration per stow (SDS), failed location attempts (FLA), fairness of rate comparisons |
| Scope | Stow zones + control-room intelligence; pick optimization deferred until diagnose gates pass |
| SIPOC | [`../processes/sipoc.md`](../processes/sipoc.md) |

**Deliverable:** Sanitized field blueprint + evidence taxonomy (Phase 0 complete in portfolio).

---

## Measure

| Measure | Source | Tag | Status |
|---------|--------|-----|--------|
| SDS, FLA | W08 synthetic events | N | Tested in CI |
| Zone occupancy % | W03 | N | Prototype |
| Pick/stow completions/h | W06 synthetic cohort | N | Illustrative coefficients |
| Production time study | Authorized gemba | H→M | **Pending** GAP-WH-001 |
| Scanner telemetry | WMS export | — | **Pending** |

**Data collection plan (future field):**

1. Stratify by zone, shift segment, tenure band (aggregated IDs only).  
2. Record search start/end at aisle entry/confirm scan.  
3. Count failed location attempts before success.

---

## Analyze

| Analysis | Tool | Tag |
|----------|------|-----|
| Root cause clusters | Fishbone [`../processes/root-cause.md`](../processes/root-cause.md) | M |
| Constraint identification | TOC [`../processes/toc-analysis.md`](../processes/toc-analysis.md) | N |
| Policy counterfactuals | W08 arms A–D | N |
| Pick vs stow binding step | VSM [`../processes/value-stream.md`](../processes/value-stream.md) | M |

**Current conclusion (synthetic):** Visibility + ranked feasibility dominate volume-only policies under congested seeds (EVID-WH-005).

---

## Improve

| Intervention | Autonomy | Dependency |
|--------------|----------|------------|
| Aisle-level availability feed | L1–L2 | W03 |
| Constrained slotting rank | L2 | W04 |
| Human-approved slot commit | L3 | W07, W12 |
| Control-room pacing hints | L1–L2 | W01 |

**Pilot:** Illustrative gates only — [`../validation/pilot-gates.md`](../validation/pilot-gates.md).

---

## Control

| Control | Owner (generic) | Artifact |
|---------|-----------------|----------|
| Autonomy cap | Platform governance | W12 |
| KPI disclaimer on W06 | Product / HR policy | governance SOP |
| Inventory invariants | Engineering | Vitest EVID-WH-007 |
| Evidence classification | Portfolio owner | evidence.json |

[`../project-management/control-plan.md`](../project-management/control-plan.md) · PDCA cadence.

---

## Phase mapping

| DMAIC | Roadmap phase |
|-------|---------------|
| Define | 0 |
| Measure | 1–2 (+ field Pending) |
| Analyze | 4–5 |
| Improve | 7 (pilot prep) |
| Control | 6 + ongoing governance |


---

# Pilot Gates (Illustrative — Not Approved)

**EVID-WH-010:** No management sign-off or measured improvement percentages claimed.

---

## Gate table

| Gate | Name | Entry criteria | Exit criteria | Data |
|------|------|----------------|---------------|------|
| PG-0 | Sponsor & legal | Written scope | DPIA path for worker data | Legal |
| PG-1 | Zone selection | Safety sign-off | Single zone + shift window | Ops |
| PG-2 | Baseline measure | PG-1 | SDS/FLA distributions logged | Time study |
| PG-3 | Shadow ranking | PG-2 | W04 list vs human choice log | Events |
| PG-4 | Safety non-inferiority | PG-3 | No increase in critical exceptions | Safety |
| PG-5 | L3 pilot apply | PG-4 | Bounded % tasks via approval UI | Audit |
| PG-6 | Scale decision | PG-5 | **External** business case | Sponsor |

---

## Stop conditions

- Regression in exception severity.  
- Works council / privacy objection.  
- WMS team cannot support read-only feed.

---

## Portfolio role

Document gates for open-science transparency; execution **Pending** Phase 7 WBS.

Observation support: [`../research/observation-agenda.md`](../research/observation-agenda.md).


---

# Test Plan — Warehouse Operations

## Scope
`src/features/warehouse` + workbench UI + case-study documentation accuracy (manual).

## Levels

| Level | Tool | Path | Covers |
|-------|------|------|--------|
| Unit / domain | Vitest | `tests/features/warehouse/invariants.test.ts` | Constraints, inventory, simulation, governance, knowledge |
| Acceptance | Vitest | `tests/features/warehouse/acceptance.test.ts` | W01–W12 smoke contracts |
| E2E | Playwright | `e2e/warehouse-workflows.spec.ts` | Navigation, critical flows |
| Build | `npm run build` | TypeScript compile | Types |
| Doc review | Manual | evidence.json vs markdown | Claim alignment |

## Entry / exit

| Gate | Entry | Exit |
|------|-------|------|
| PR merge | Tests off main branch | All green + no anonymization violations |
| Release tag | Full suite | Acceptance matrix updated |

## Test cases (summary)

| ID | Description | Req |
|----|-------------|-----|
| T-WH-01 | Dimension mismatch rejects slot | WH-R-003 |
| T-WH-02 | Inventory conservation | WH-R-004 |
| T-WH-03 | Four simulation arms deterministic | WH-R-010 |
| T-WH-04 | L4 action rejected | WH-R-014 |
| T-WH-05 | W06 disclaimer | WH-R-008 |
| T-WH-06 | W05 no inefficiency claim | WH-R-009 |
| T-WH-07 | W11 corpus-only | WH-R-013 |
| T-WH-08 | E2E module navigation | WH-R-015 |

## Environment
Node LTS per repo; no external services.

## Tag
(M) test planning · (N) warehouse-specific suite.


---

# Acceptance Matrix

Distinguishes layers of readiness (per EVID-WH-010, EVID-WH-011).

| Capability | Documentation | Domain logic | UI / workbench | Automated verification | Production readiness |
|------------|---------------|--------------|----------------|------------------------|----------------------|
| Field blueprint & evidence | **Met** | n/a | n/a | Manual review | n/a |
| W01 Control Room | Met | Met | Met | Vitest + E2E | Pending |
| W02 Warehouse Model | Met | Met | Met | Vitest | Pending |
| W03 Storage Intel | Met | Met | Met | Vitest | Pending |
| W04 Slotting | Met | Met | Met | Vitest invariants | Pending |
| W05 Picking | Met | Met | Met | Vitest | Pending |
| W06 Productivity | Met | Met | Met | Vitest | **Blocked** (DPIA) |
| W07 Exceptions | Met | Met | Met | Vitest | Pending |
| W08 Simulation (paired CRN) | Met (protocol) | Met | Met | Vitest phase81 + E2E | Synthetic only |
| W09 Forecast | Met | Met | Met | Vitest | Pending calibration |
| W10 Sensitivity | Met | Met | Met | Vitest | Illustrative only |
| W11 Knowledge | Met | Met | Met | Vitest | Corpus governance Pending |
| W12 Governance (bound L3) | Met | Met | Met | Vitest phase81 + E2E | L4/L5 blocked |
| Physical fit / compartments | Met | Met | Met | Vitest phase81/82 | Not full 3D packing |
| Transactional inventory | Met | Met | Met | Vitest phase81/82 | Pending multi-writer store |
| Manual vs L3 recommendation modes | Met | Met | Met | Vitest phase82 + E2E | Production RBAC Pending |
| Snapshot import security | Met | Met | Met | Vitest phase82 | Multi-writer store Pending |
| Hypothesis-aligned H1/H2/H3 pairs | Met (protocol) | Met | Met | Vitest phase82 + E2E | Synthetic only |

**Phase 8.2 status:** Reference laboratory accepted for portfolio integration. **Not** a validated real-world warehouse deployment.
| Live WMS integration | Met (proposed) | n/a | n/a | n/a | **Not started** |
| Measured ROI / pilot outcomes | Met (disclaimer) | n/a | n/a | n/a | **Not verified** |

**Legend:** Met = satisfied in portfolio scope · Pending = requires external authorization.