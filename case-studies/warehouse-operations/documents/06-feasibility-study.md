# Feasibility Study — AI-Augmented Warehouse Operations

> **WH-DOC-006** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)  
> **⚠ ILLUSTRATIVE:** All cost figures, timelines, and benefit estimates are synthetic and for structural reasoning only. No measured ROI, approved budgets, or production outcomes are claimed (EVID-WH-010).

---

## 1. Purpose

Assess the technical, economic, and operational feasibility of deploying AI-augmented storage availability intelligence in a highly automated fulfillment environment. This study provides **decision structure** — not financial commitment — for a production pilot discussion.

---

## 2. Alternatives Analysis

| # | Alternative | Description | Strengths | Weaknesses |
|---|-------------|-------------|-----------|------------|
| A1 | **Do nothing** | Accept current stow search patterns | Zero cost; no change risk | Search asymmetry persists; unfair KPI comparison continues |
| A2 | **Buy WMS module only** | Procure vendor slotting add-on | Vendor-supported; integrated | Requires WMS data access (Pending); may ignore congestion; licensing cost unknown |
| A3 | **Pick optimization first** | Invest in pick-path sequencer | Visible KPI impact on pick | Risk of optimizing non-binding constraint (TOC analysis §7); stow churn may inflate pick travel |
| A4 | **Portfolio approach** (selected) | Synthetic proof → validated pilot → scaled deployment | Evidence-based; defers capital until baseline measured; governs AI from inception | Longer time-to-value; requires sponsor for field validation |

**Selection rationale:** A4 addresses the system constraint identified by TOC analysis (stow search, not pick routing) while maintaining honest boundaries. Capital investment is deferred until GAP-WH-001 (authorized baseline measurement) is closed. This avoids the common trap of optimizing a non-binding constraint (A3) or committing to a vendor before understanding the problem (A2).

---

## 3. Technical Feasibility

### 3.1 Architecture Readiness

| Requirement | Portfolio status | Production gap |
|-------------|-----------------|----------------|
| Domain model (inventory, geometry, constraints) | Tested — EVID-WH-004, EVID-WH-007, EVID-WH-014, EVID-WH-015 | Production multi-writer store |
| Constrained slotting engine | Tested — EVID-WH-004, EVID-WH-016 | Calibration with production dimensions/restrictions |
| Simulation framework | Tested — EVID-WH-005 | Calibration with field timing data |
| Autonomy governance (L0–L3) | Tested — EVID-WH-006, EVID-WH-013 | Production RBAC integration |
| Event & state fabric (Layer B) | Synthetic fixtures only | WMS/WES event bridge — **not started** |
| Knowledge retrieval (W11) | Tested — EVID-WH-012 | Production corpus governance |

### 3.2 Integration Complexity

| Integration point | Complexity | Risk | Notes |
|-------------------|-----------|------|-------|
| WMS read-only event feed | Medium–High | WMS team availability (R-06) | Requires authorized technical discovery (GAP-WH-002) |
| Handheld scanner UX | Medium | Change management | W11 concepts for training; production UX design Pending |
| Transport system telemetry | High | Out of immersion scope | Needed for congestion-aware ranking (Arm D) calibration |
| Cloud infrastructure | Low–Medium | Standard deployment | No novel infrastructure requirements |
| Existing control-room tools | Medium | Workflow disruption | W01 designed as complement, not replacement |

### 3.3 Technology Stack Assessment

| Component | Technology | Maturity | Licensing assumptions |
|-----------|-----------|----------|----------------------|
| Domain core | TypeScript (browser/Node) | Production-ready | Open-source (MIT) |
| Slotting algorithms | Deterministic constraint-based ranking | Prototype | No external optimization solver licensing required |
| GenAI layer | Local keyword retrieval (W11) | Prototype | No external LLM API required for core functionality |
| Simulation | Paired CRN deterministic | Prototype | No special tooling beyond standard test frameworks |
| Observability | Proposed — standard APM | Not started | Licensing TBD for production monitoring |

---

## 4. Economic Feasibility

> **⚠ SYNTHETIC — EVID-WH-010:** No dollar/euro figures below represent measured facility costs, approved budgets, or realized savings. They are illustrative line items for structural reasoning.

### 4.1 Illustrative Cost Structure (CAPEX + OPEX)

| Category | Line item | Portfolio status | Production cost nature |
|----------|-----------|-----------------|----------------------|
| **CAPEX** | Software engineering (integration, event bridge, UX) | Not estimated | Labor — dependent on WMS architecture discovery |
| | WMS change requests / connector development | Pending discovery (GAP-WH-002) | Vendor-dependent |
| | Infrastructure provisioning | Not scoped | Standard cloud; not novel |
| | Training & change management | Qualitative (W11 concept) | Labor |
| | Legal / DPIA / governance setup | Pending (GAP-WH-003) | Professional services |
| **OPEX** | Model monitoring & drift detection | Proposed | Ongoing labor + tooling |
| | Corpus governance (W11) | Proposed | Content management |
| | Infrastructure runtime | Not scoped | Cloud compute + storage |
| | Governance audits / compliance | Proposed | Periodic review |

### 4.2 Benefit Types (Not Amounts)

| Benefit type | Mechanism | Verification path | Status |
|--------------|-----------|-------------------|--------|
| Operational | Lower stow search waste (SDS, FLA reduction) | Time study + pilot | Supported synthetically; field Pending |
| Quality | Fewer mis-slots and rework | Exception rate monitoring | W07 framework ready |
| Fairness | Context-adjusted productivity views | HR policy + W06 | Implemented in prototype; production blocked on DPIA |
| Decision speed | Control-room situational awareness | W01 usability study | Prototype demonstrated |
| Knowledge | Faster SOP retrieval for training | W11 user study | Prototype demonstrated |

### 4.3 Economic Sensitivity (Transparent Formulas)

The W10 BI sensitivity engine (`businessIntel.ts`) computes illustrative net benefit as:

```
laborGain = (searchTimeReductionPct / 100) × 160 [synthetic hours/month] × laborHourValueMinor
failGain  = (failedAttemptReductionPct / 100) × qualityCostAvoidedMinor
net       = laborGain + failGain − implementationCostMinor
```

See [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) for full scenario tables and parameter definitions. All inputs are synthetic.

### 4.4 Payback Discussion

Payback analysis is meaningful **only after** GAP-WH-001 is closed (authorized baseline SDS/FLA measurement) and production cost estimates are obtained. The sensitivity model identifies **which levers matter** (e.g., search time reduction % vs stow volume per shift) but does not predict financial outcomes.

---

## 5. Operational Feasibility

### 5.1 Organizational Readiness

| Dimension | Assessment | Dependency |
|-----------|-----------|------------|
| Operations sponsor | **Not established** in this repository | Phase 7 WBS |
| WMS team collaboration | Assumed willing; availability is risk R-06 | GAP-WH-002 |
| Works council / legal | DPIA pathway required before worker analytics | GAP-WH-003 |
| Floor operator acceptance | Unknown; illustrative pilot design includes shadow-mode gate | PG-3 |
| Control-room integration | OBSERVED centrality of human judgment; W01 designed as complement | Usability study Pending |
| Industrial engineering | Methods alignment expected; no formal engagement yet | Pilot charter |

### 5.2 Change Management Considerations

| Risk | Mitigation | Module reference |
|------|-----------|------------------|
| Operator resistance to AI-driven suggestions | Shadow-mode pilot (PG-3); suggestions only (L2); human approval for commits (L3) | W04, W12 |
| Perception of surveillance | W06 disclaimers; no individual ranking in reference UI; DPIA required | EVID-WH-008, GAP-WH-003 |
| Training burden | W11 SOP retrieval; playbook W01–W12 for technical staff | W11, implementation/playbook/ |
| KPI target culture persists | Context-adjustment education; fairness framing | W06, field blueprint §5 |

### 5.3 Deployment Phasing (Illustrative)

| Phase | Activity | Prerequisite | Risk |
|-------|----------|-------------|------|
| 1 — Sponsor engagement | Establish production charter; legal/privacy path | Portfolio completion | R-05 |
| 2 — Baseline measurement | Authorized time study: SDS, FLA by zone/shift | GAP-WH-001; ops sign-off | R-05 |
| 3 — Shadow mode | W04 ranked list vs human choice; non-interventional | PG-2 baseline; WMS read feed | R-06 |
| 4 — Bounded L3 pilot | Human-approved slot commits in single zone | PG-4 safety non-inferiority | R-03, R-04 |
| 5 — Scale decision | External business case with measured data | PG-5 audit; sponsor approval | R-01 |

---

## 6. Risk Summary (Feasibility-Relevant)

| Risk | Likelihood | Impact | Mitigation | Feasibility impact |
|------|-----------|--------|------------|-------------------|
| R-01 Evidence over-claim | Med | High | Acceptance matrix, EVID-WH-010 | Reputational; no production effect |
| R-03 Worker analytics without DPIA | Med | High | GAP-WH-003; block production W06 IDs | Blocks operational feasibility |
| R-04 Integration touches safety systems | Low | Critical | No PLC path; L5 blocked | Blocks if violated |
| R-05 Pilot denied — no baseline data | Med | Med | Observation agenda O-1 | Blocks economic validation |
| R-06 WMS team unavailable | Med | Med | Synthetic-only diagnostics | Blocks integration feasibility |
| R-08 Simulation miscalibrated | Med | Low | Label synthetic; recalibrate after field | Reduces confidence, not feasibility |

See [`../project-management/risk-register.md`](../project-management/risk-register.md) for the full register.

---

## 7. Go / No-Go Structure

> **This is a decision framework, not a decision.** No production go/no-go authority is claimed.

### 7.1 Prerequisite Gates (Must Pass Before Pilot)

| Gate | Criterion | Current status |
|------|-----------|----------------|
| G1 | Production sponsor identified and committed | **Not met** |
| G2 | Legal / DPIA pathway established (GAP-WH-003) | **Not met** |
| G3 | Authorized baseline SDS/FLA measurement plan approved (GAP-WH-001) | **Not met** |
| G4 | WMS technical discovery scope agreed (GAP-WH-002) | **Not met** |
| G5 | Safety review confirms no L4/L5 / no PLC path | Met (design) — EVID-WH-006 |
| G6 | Domain invariants pass CI verification | Met — EVID-WH-004, EVID-WH-007 |

### 7.2 Decision Criteria (Illustrative)

| Decision | Trigger | Action |
|----------|---------|--------|
| **Go** to shadow-mode pilot | G1–G4 met; G5–G6 maintained | Activate Phase 7 WBS; fund baseline measurement |
| **Conditional go** | G1–G2 met; G3–G4 in progress | Prepare field measurement plan; continue synthetic refinement |
| **No-go** (defer) | G1 or G2 not met | Maintain portfolio readiness; re-evaluate quarterly |
| **No-go** (abandon) | Evidence falsifies core hypothesis H-WH-01 | Archive case study; document negative finding |

---

## 8. Conclusions

1. **Technically feasible:** Domain logic, constrained slotting, simulation, and governance are demonstrated in prototype. Production integration requires WMS event bridge discovery (GAP-WH-002) and infrastructure scoping.
2. **Economically uncertain:** No measured costs or benefits exist. Sensitivity analysis identifies structural levers but cannot predict payback without field data (GAP-WH-001).
3. **Operationally contingent:** Feasibility depends on sponsor engagement, legal/DPIA approval (GAP-WH-003), and WMS team collaboration. The portfolio approach minimizes premature capital commitment.
4. **Recommended path:** Close GAP-WH-001 (baseline measurement) and GAP-WH-003 (legal review) before committing to a production pilot.

---

## 9. Document References

- [01 Executive Summary](01-executive-summary.md)
- [03 Operational Research Report](03-operational-research-report.md)
- [05 Business Case](05-business-case.md) → [`../project-management/business-case.md`](../project-management/business-case.md)
- [12 TCO & ROI Sensitivity](12-tco-roi-sensitivity.md) → [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md)
- [11 Risk, Security & Compliance](11-risk-security-compliance-assessment.md)
- [Document Library Index](README.md)
