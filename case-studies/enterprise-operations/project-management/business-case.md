# Business Case — Logic Without Invented ROI

> **Document ID:** EO-PM-BC · **Version:** 1.0 · **Date:** 2026-12-13  
> **Constraint (EVID-EO-010):** This document structures **how** a sponsor would evaluate economics — it does **not** assert achieved savings, CSAT movement, or deployment approval.

---

## 1. Purpose

This business case provides the **logical structure** for evaluating the economic rationale of an AI-native operational intelligence layer. It is designed for a future production sponsor to populate with real measurements from an authorized pilot.

---

## 2. Strategic Context

### 2.1 Opportunity Statement

Multi-client enterprise operations face systemic friction: context fragmentation, policy version uncertainty, unstructured assist tools, and manual escalation workflows (EVID-EO-001, EVID-EO-002). A governed operational intelligence layer could reduce these friction points while maintaining client system-of-record authority.

### 2.2 Strategic Fit

| Factor | Alignment |
|--------|-----------|
| Provider differentiation | Intelligence layer is a provider platform asset, not per-client build |
| Client value | Faster, more consistent service delivery for contracted operations |
| Technology readiness | Google Cloud CCAI, ADK, Apigee are GA products (TARGET) |
| Risk posture | Staged autonomy (L1–L4) limits blast radius in early phases |

---

## 3. Value Hypothesis (Qualitative)

| # | Driver | Mechanism | Hypothesis | Evidence Class |
|---|--------|-----------|------------|----------------|
| V1 | Reduced swivel-chair time | Unified read-only context card at interaction time | H-EO-01 | Proposed |
| V2 | Fewer policy mis-citations | Versioned corpus with queue/tenant binding | H-EO-02 | Proposed |
| V3 | Lower rework from field errors | L3 validated draft payloads before SoR write | H-EO-03 | Proposed |
| V4 | Governance confidence | L4 audit trail tying suggestion → approval → SoR receipt | H-EO-04 | Proposed |
| V5 | Faster agent onboarding | Assist surface reduces required memorization | Inferred | Not Tested |
| V6 | Operational consistency | Same intelligence layer across clients/queues | Inferred | Not Tested |

### 3.1 Benefit Quantification Requirements

| Benefit | Required Measurement | Current Status |
|---------|---------------------|----------------|
| Handle time reduction | Authorized time-motion study (GAP-EO-001) | **Not available** |
| Quality improvement | QA rubric comparison (pilot vs baseline) | **Not available** |
| Rework reduction | Before/after field completeness audit | **Not available** |
| Satisfaction improvement | CSAT survey comparison | **Not available** |
| Governance value | Audit sample pass rate | **Not available** |
| Training velocity | Onboarding cohort comparison | **Not available** |

> **No benefit dollar amounts are asserted.** Each cell above requires production data from an authorized pilot.

---

## 4. Cost Drivers (Platform — TARGET)

| Category | TARGET Components | Scaling Dimension | Notes |
|----------|-------------------|-------------------|-------|
| Real-time minutes | CCAI Platform | Per agent-hour | Volume-dependent on interaction count and handle time |
| Model inference | Gemini | Per suggestion × tokens | Model tier selection is highest-leverage cost decision |
| Integration operations | Apigee, Application Integration | Per client integration product | Per-client provisioning overhead at onboarding |
| Analytics storage | BigQuery | Per TB scanned + stored | Partition and retention policy driven |
| Compute | Cloud Run (gateway + ADK) | Per interaction | Scale-to-zero minimizes idle cost in lab/pilot |
| Corpus management | Cloud Storage | Per tenant × article count | Minor relative to compute costs |
| Identity | Cloud Identity | Per operator seat | Included with Workspace or standalone Premium |

### 4.1 Fixed vs Variable Cost Structure

| Cost Type | Components | Behavior |
|-----------|-----------|----------|
| **Fixed (pilot)** | Apigee org fee, integration build engineering, corpus migration, identity federation setup | One-time or periodic; independent of interaction volume |
| **Variable** | CCAI minutes, Gemini tokens, API calls, BigQuery queries, Cloud Run requests | Scales with interaction volume and agent population |
| **Step** | Per-client integration products, per-tenant corpus partitions | Increases per new client/tenant onboarded |

Detail: [`finops-model.md`](finops-model.md), [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md).

---

## 5. Investment Decision Framework

### 5.1 Decision Gates for a Real Sponsor

| Gate | Requirement | Portfolio Status |
|------|------------|------------------|
| G-BC-01 | Pilot charter signed with one integration scope | ☐ Requires sponsor (EVID-EO-006) |
| G-BC-02 | Baseline instrumentation agreed | ☐ Requires GAP-EO-001 closure |
| G-BC-03 | Legal review of logging and QA use | ☐ Requires GAP-EO-002 closure |
| G-BC-04 | Evaluation promotion criteria defined before pilot | ✓ Framework in place; thresholds TBD |
| G-BC-05 | FinOps telemetry designed from day one | ✓ E15 model defined |
| G-BC-06 | Rollback mechanism confirmed | ✓ Marco downgrade documented |

### 5.2 Investment Tiers

| Tier | Scope | Risk | Information Gained |
|------|-------|------|-------------------|
| **Tier 0: Design workshop** | Use portfolio lab to explore concepts with stakeholders | Minimal | Stakeholder alignment; scope refinement |
| **Tier 1: Instrumented baseline** | Measure current state with time-motion study (GAP-EO-001) | Low | Quantified improvement potential |
| **Tier 2: Limited pilot** | 20 agents, 6 weeks, L1–L2, one read integration | Medium | Assist adoption rate; context card utility |
| **Tier 3: Extended pilot** | 50 agents, 8 weeks, L1–L4, read + write integration | Medium–High | Full autonomy ladder validation; approval UX |
| **Tier 4: Scale-out** | Multi-queue, multi-client | High | Only after Marco 6 evaluation |

### 5.3 Recommended Sequencing

```
Tier 0 (workshop) → Tier 1 (baseline) → Tier 2 (pilot) → 
  Marco 6 evaluation gate → Tier 3 or Tier 4 decision
```

Do **not** skip Tier 1 baseline measurement. Without it, Tier 2 pilot outcomes cannot be compared to a measured starting point.

---

## 6. Risk-Adjusted Considerations

| Risk | Impact on Business Case | Mitigation |
|------|------------------------|------------|
| Benefits lower than hypothesis | ROI does not justify scale-out | Marco 6 gate prevents premature expansion |
| Platform cost higher than estimated | Variable cost exceeds budget | E15 FinOps telemetry; model tier optimization |
| Integration complexity exceeds estimate | Fixed cost overrun | Single integration pilot (EVID-EO-006) |
| Organizational resistance | Adoption too low for measurable impact | Staged adoption waves; shadow week first |
| Legal/regulatory blockers | Pilot cannot proceed | Early GAP-EO-002 engagement |

---

## 7. Competitive Positioning

| Approach | Strength | Weakness | Business Case Implication |
|----------|----------|----------|--------------------------|
| Status quo | Zero new investment | Friction persists; no governance | Opportunity cost of inaction |
| Point tools per client | Quick wins | No cross-client leverage; duplication | Higher marginal cost per client |
| Provider intelligence layer (proposed) | Shared governance; reusable products | Higher initial investment | Lower marginal cost at scale — if validated |
| Vendor-managed BPO AI | Lower build effort | Vendor lock-in; customization limits | Depends on vendor architecture fit |

---

## 8. Success Metrics Framework

### 8.1 Leading Indicators (Measurable During Pilot)

| Metric | Description | Target |
|--------|-------------|--------|
| Suggestion acceptance rate | % of L2 recommendations acted upon | Trend upward from baseline |
| Citation correctness | % of QA-sampled suggestions with valid references | > threshold (TBD with sponsor) |
| Integration success rate | % of gateway calls without error | > error budget |
| Approval turnaround | Median time from L4 request to decision | < threshold (TBD) |
| Suggestion override rate | % of suggestions explicitly dismissed | Monitor for UX issues |

### 8.2 Lagging Indicators (Post-Pilot — Not Asserted)

| Metric | Description | Prerequisite |
|--------|-------------|-------------|
| Handle time delta | Before/after AHT comparison | GAP-EO-001 baseline |
| Quality score delta | Before/after QA rubric comparison | QA baseline established |
| Rework rate delta | Before/after case reopen rate | Rework tracking instrumented |
| CSAT delta | Before/after customer survey scores | Survey program in place |
| Cost per interaction | Total platform cost / interactions | Full cost instrumentation |

---

## 9. Explicit Non-Claims

- **No "payback in N months" figure** — requires production cost and benefit data.
- **No customer satisfaction percentage** — CSAT unavailable without surveys (EVID-EO-013).
- **No "already live for X agents" statement** — no production deployment.
- **No "saves $X per interaction"** — no measured benefit data (EVID-EO-010).
- **No "approved by [organization]"** — independent portfolio, not corporate strategy.

---

## References

- [`finops-model.md`](finops-model.md) — cost allocation dimensions
- [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — sensitivity analysis
- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §24 — business case logic
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT
- [`../research/hypotheses.md`](../research/hypotheses.md) — benefit hypotheses
