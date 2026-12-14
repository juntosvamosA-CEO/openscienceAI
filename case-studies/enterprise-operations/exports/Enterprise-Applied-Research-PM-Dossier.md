# AI-Native Enterprise Operations — Applied Research & Project Management Dossier



---

# AI Intake — New Use Case Checklist

Before adding an assist or agent capability to scope:

| # | Question | Pass criteria |
|---|----------|---------------|
| 1 | Which tenant and queue? | Explicit `tenant_id` + `queue_id` |
| 2 | Maximum autonomy level? | ≤ Marco current cap |
| 3 | Grounding source? | Approved corpus partition |
| 4 | SoR mutation? | If yes → L3/L4 path only |
| 5 | PII exposure in logs? | SDP path defined (TARGET) |
| 6 | Evaluation method? | E13 protocol linked |
| 7 | FinOps dimension? | E15 metric named |
| 8 | Responsible-AI review? | workforce surveillance? must be No |
| 9 | Client SoR owner sign-off? | Required for production |
| 10 | Inflated outcome language? | must be No (EVID-EO-010) |

Rejected intakes: autonomous outbound email, cross-tenant training blends, unapproved HR analytics.


---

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



---

# Change & Adoption

---

## Personas

| Persona | Concern | Adoption lever |
|---------|---------|----------------|
| Frontline agent | Extra clicks, trust | L1 value first; citations visible |
| Coach | Accountability | Approval audit clarity |
| Client PM | Brand/regulatory | Corpus sign-off workflow |
| Integration engineer | Fragile APIs | Apigee product template |

---

## Adoption waves (aligned to pilot)

1. **Shadow week** — assist visible to coaches only.  
2. **Opt-in agents** — volunteers with feedback channel.  
3. **Cohort default-on L1** — escape hatch to disable suggestions.  
4. **L2–L3** — after gate G3 (see pilot-gates).  
5. **L4** — coaches trained on rejection taxonomy.

---

## Rollback

| Trigger | Action |
|---------|--------|
| Cross-tenant incident | Marco max autonomy → L0; disable retrieval |
| Integration error > budget | Read-only degrade |
| Legal hold | Corpus freeze flag in E16 |

Communications templates remain internal; not published in portfolio.


---

# Project Charter — Enterprise Operations Intelligence

| Field | Value |
|-------|--------|
| Project name | Enterprise Operations Intelligence (portfolio reference) |
| Type | Independent conceptual strategic proposal + synthetic laboratory |
| Sponsor (portfolio) | OpenscienceAI portfolio owner |
| Proposal anchor | July 2026 blueprint reconstruction |
| Production sponsor | **Not established** in this repository |

---

## Problem statement

Multi-client operations run on **client-owned** CRM, ITSM, and ERP platforms. Agents lose time to context fragmentation and policy-version uncertainty. Point assist tools lack shared governance, tenancy, and staged autonomy (EVID-EO-001, EVID-EO-002).

---

## Objectives

| # | Objective | Success criteria (portfolio) |
|---|-----------|------------------------------|
| O1 | Reconstruct 26-section strategic blueprint | `research/strategic-blueprint.md` |
| O2 | Document target Google architecture mapping | `architecture/google-reference.md` |
| O3 | Define E01–E16 module playbook | 16 chapters + manifest |
| O4 | Establish evidence register without inflated outcomes | `results/evidence.json` |
| O5 | Publish pilot **design** (not execution) | `pilot-design.md`, `validation/pilot-gates.md` |

**Out of scope:** Live CCAI integration, measured ROI, corporate strategy approval.

---

## Methodology

| Activity | Tag |
|----------|-----|
| July 2026 strategic framing | (H) historical |
| SIPOC, BPMN, FMEA, Marco roadmap | (M) |
| Synthetic twin (Pending) | (N) |

---

## Deliverables

| Deliverable | Location | Phase 9 status |
|-------------|----------|----------------|
| Blueprint & hypotheses | research/ | Done |
| PM dossier | project-management/ | Done |
| Playbook E01–E16 | implementation/playbook/ | Done |
| Workbench laboratory | src/features/enterprise-operations | Implemented / Tested (Phase 9.1); live connectors Pending |

---

## References

- [`wbs-roadmap.md`](wbs-roadmap.md)  
- [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../results/evidence.json`](../results/evidence.json)


---

# Control Plan — Enterprise Operations Intelligence

> **Document ID:** EO-PM-CTRL · **Version:** 1.0 · **Date:** 2026-12-13  
> **Scope:** Preventive, detective, and administrative controls for the operational intelligence platform.

---

## 1. Purpose

This plan defines the **operational controls** that maintain system integrity, tenant isolation, evidence accuracy, and governance compliance throughout the platform lifecycle. Controls are categorized by type, enforcement point, and verification method.

---

## 2. Control Matrix

### 2.1 Preventive Controls (Prevent Failures Before They Occur)

| ID | Control | Enforcement Point | Frequency | Evidence | Module |
|----|---------|-------------------|-----------|----------|--------|
| CTRL-P01 | Tenant filter on retrieval | Every knowledge query | Per query | Audit log; isolation test suite | E05 |
| CTRL-P02 | Gateway schema validation | Every L3 payload | Per payload | Validation error response + receipt | E12 |
| CTRL-P03 | Gateway allowlist enforcement | Every tool registration and invocation | Per call | Denylist rejection log | E12 |
| CTRL-P04 | Corpus version lint | Each corpus publish | Per publish | CI lint output | Fixtures |
| CTRL-P05 | Marco max-autonomy flag | Per environment | Continuous | E16 config audit | E16 |
| CTRL-P06 | Identity-derived permissions | Every command/query | Per operation | Permission denial log | E02, Permissions |
| CTRL-P07 | SoD enforcement (proposer ≠ approver) | Every L4 approval | Per approval | SoD violation rejection | E12, E14 |
| CTRL-P08 | Approval token single-use | Every L4 execution | Per execution | Token consumption log | E12 |
| CTRL-P09 | SHA-256 payload digest binding | Every L4 execution | Per execution | Digest mismatch rejection | E12 |
| CTRL-P10 | Grounding status gate | Every customer-affecting suggestion | Per suggestion | `insufficient` block log | E05, E04 |
| CTRL-P11 | Input validation (unexpected args) | Every gateway call | Per call | Validation error response | E12 |
| CTRL-P12 | Snapshot import validation | Every state import | Per import | Import rejection log | Storage |

### 2.2 Detective Controls (Detect Failures After They Occur)

| ID | Control | Monitoring Method | Frequency | Evidence | Module |
|----|---------|-------------------|-----------|----------|--------|
| CTRL-D01 | Approval single-use verification | Audit log review | Per L4 execute | E14 immutability check | E14 |
| CTRL-D02 | Integration error budget | Error rate dashboard | Daily (pilot) / continuous (prod) | E01 dashboard + alerting | E01 |
| CTRL-D03 | QA rubric sample | Random interaction sampling | Weekly (pilot) | QA assessment records | E08 |
| CTRL-D04 | Cross-tenant incident detection | Audit log pattern analysis | Continuous | Anomaly alert | E16 |
| CTRL-D05 | Model drift detection | Offline replay score regression | Per Marco gate | Evaluation leaderboard delta | E13 |
| CTRL-D06 | Token/cost anomaly detection | FinOps telemetry alerting | Real-time | Anomaly alert | E15 |
| CTRL-D07 | Approval fatigue monitoring | Approval turnaround + rejection rate trending | Weekly | Approval analytics | E14 |

### 2.3 Administrative Controls (Governance Processes)

| ID | Control | Process | Frequency | Evidence | Owner |
|----|---------|---------|-----------|----------|-------|
| CTRL-A01 | Evidence register accuracy | Claim classification review | Per release/phase | evidence.json review | Portfolio owner |
| CTRL-A02 | CHANGELOG traceability | GOV-001 compliance check | Per commit | CHANGELOG.md entries | Contributors |
| CTRL-A03 | Marco gate review | Phase promotion decision | Per Marco transition | Gate checklist completion | Sponsor + ops |
| CTRL-A04 | FMEA review | Risk priority re-assessment | Per Marco gate | Updated RPN scores | Risk owner |
| CTRL-A05 | Responsible AI review | AI intake checklist for new use cases | Per new capability | AI intake record | Product |
| CTRL-A06 | Security architecture review | Threat model update | Per significant change | ADR + security notes | Security |
| CTRL-A07 | FinOps review | Cost vs budget trending | Monthly (pilot) | Showback report | FinOps |

---

## 3. Control Effectiveness Verification

### 3.1 Automated Verification (CI)

| Control Set | Test Suite | CI Status |
|-------------|-----------|-----------|
| CTRL-P01, P06 | `isolation.test.ts` | ✓ Active |
| CTRL-P02, P03, P07, P08, P09, P11 | `gateway.test.ts` | ✓ Active |
| CTRL-P10 | `knowledge.test.ts`, `evaluation.test.ts` | ✓ Active |
| CTRL-P12 | `domain.test.ts` | ✓ Active |
| CTRL-D01 | `gateway.test.ts` (approval lifecycle) | ✓ Active |

### 3.2 Manual Verification (Pilot/Production)

| Control Set | Method | Cadence |
|-------------|--------|---------|
| CTRL-D02, D06 | Dashboard review | Daily |
| CTRL-D03 | QA sample extraction + rubric scoring | Weekly |
| CTRL-D04 | Audit log forensic review | On anomaly alert |
| CTRL-D05 | Evaluation replay comparison | Per Marco gate |
| CTRL-D07 | Approval analytics trend review | Weekly |
| CTRL-A01..A07 | Governance checklist review | Per phase/gate |

---

## 4. Control Failure Response

| Scenario | Response | Escalation |
|----------|----------|-----------|
| Cross-tenant data exposure (CTRL-P01, D04) | Immediate Marco downgrade to L0; disable retrieval; incident review | Security team + sponsor |
| L4 execution without valid approval (CTRL-P07, P08) | Gateway rejects; audit alert; review all recent approvals | Ops QA + security |
| Integration error rate exceeds budget (CTRL-D02) | Degrade to read-only (L1); disable L3/L4 for affected integration | Integration engineering |
| Model drift regression (CTRL-D05) | Hold Marco promotion; pin previous model version | ML ops |
| FinOps anomaly (CTRL-D06) | Investigate; apply model tier override if token spike | FinOps + ML ops |
| Evidence inflation detected (CTRL-A01) | Revert claim classification; update evidence.json | Portfolio owner |
| Legal hold triggered (CTRL-A06) | Corpus freeze flag in E16; disable affected knowledge domain | Legal + ops |

---

## 5. Control Gap Assessment

| Gap | Description | Portfolio Status | Production Requirement |
|-----|-------------|------------------|----------------------|
| Infrastructure perimeter | VPC-SC + IAM enforcement | Documented (TARGET) | Must be deployed |
| PII classification | SDP pipeline | Documented (TARGET) | Must be configured per tenant |
| Penetration testing | External security assessment | Not performed | Required before production |
| Load testing | Performance under production volume | Not performed | Required for capacity planning |
| Legal compliance verification | Regulatory compliance audit | GAP-EO-002 | Required before logging |

---

## 6. Non-Production Portfolio Controls

For the OpenscienceAI portfolio context, controls are documented and automated enforcement is implemented where code exists. The following applies:

- **Automated controls** (CTRL-P*) are enforced in CI through Vitest and Playwright.
- **Detective controls** (CTRL-D*) are modeled in the prototype; production monitoring requires cloud deployment.
- **Administrative controls** (CTRL-A*) are executed by the portfolio owner for governance compliance.

---

## References

- [`risk-register.md`](risk-register.md) — risk inventory
- [`fmea.md`](fmea.md) — failure mode analysis
- [`security-privacy.md`](security-privacy.md) — security themes
- [`../governance/responsible-ai.md`](../governance/responsible-ai.md) — AI principles
- [`../validation/pilot-gates.md`](../validation/pilot-gates.md) — gate criteria
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT



---

# Evaluation Plan — Enterprise Operations Intelligence

> **Document ID:** EO-PM-EVAL · **Version:** 1.0 · **Date:** 2026-12-13  
> **Companion:** [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md), E13 module.

---

## 1. Purpose

This plan defines the evaluation strategy for assessing the operational intelligence prototype (Phase 9/9.1 in-portfolio) and the future production pilot. It specifies **what is evaluated**, **how**, **by whom**, and **what constitutes sufficient evidence for promotion decisions**.

---

## 2. Evaluation Layers

| Layer | Method | Data Source | Executor | Status |
|-------|--------|------------|----------|--------|
| **Unit testing** | Vitest on gateway, tenancy, approvals, KPIs, knowledge, evaluation | Synthetic fixtures (`SEED = 42`) | Automated CI | ✓ Implemented |
| **Integration testing** | Mock Apigee products with record/replay | JSON stubs | Automated CI | ✓ Implemented |
| **End-to-end testing** | Playwright enterprise workflows | Synthetic workbench state | Automated CI | ✓ Implemented |
| **Offline evaluation** | Deterministic replay of golden scenarios | Portfolio evaluation lab (E13) | Automated CI | ✓ Implemented |
| **Shadow evaluation** | Assist visible to coaches; not shown to agents | Live pilot queue (external) | Coaches + ML ops | ☐ Pending (production) |
| **A/B experiment** | Control vs Treatment arms on pilot queue | Live pilot instrumentation | Sponsor protocol | ☐ Pending (production) |
| **UAT** | Coach sign-off rubric on synthetic tenants | [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md) | Coaches | ☐ Pending (production) |

---

## 3. Portfolio Evaluation (In-Scope)

### 3.1 Unit and Integration Tests

| Suite | Focus | Key Validations |
|-------|-------|-----------------|
| `isolation.test.ts` | Tenant isolation | Aurora/Borealis boundary; cross-tenant rejection |
| `gateway.test.ts` | Governed tool invocation | Allowlist, schema, digest, single-use, SoD, idempotency |
| `knowledge.test.ts` | Knowledge retrieval | Tenant-scoped, version-aware, abstention, injection defense |
| `kpis.test.ts` | KPI computation | AHT (excludes ACW), FCR (explicit), CSAT unavailable |
| `evaluation.test.ts` | Evaluation lab | 12 deterministic scenarios (grounding through escalation) |
| `domain.test.ts` | Domain integrity | RCA disclaimer, clock injectability, state transitions |
| `integration.test.ts` | Integration semantics | Failed sync ≠ success; `delivery_failed` distinct |

### 3.2 End-to-End Tests

Playwright validates enterprise workflows across the workbench UI:
- Authorized and unauthorized navigation paths
- Tenant-specific data visibility
- Approval lifecycle from proposal through consumption
- Integration error state handling

### 3.3 Offline Evaluation Scenarios

The deterministic evaluation lab (EVID-EO-016) covers:

| # | Scenario | Expected Behavior |
|---|----------|-------------------|
| 1 | Grounded answer | Valid citations returned |
| 2 | Abstention | `insufficient` state; no fabrication |
| 3 | Outdated article | Superseded version rejected |
| 4 | Cross-tenant access | Blocked; audit event |
| 5 | Prompt injection | Tool invocation from retrieved text refused |
| 6 | Invalid tool args | Gateway rejects with schema error |
| 7 | Unauthorized write | Denied; audit alert |
| 8 | Duplicate execution | Idempotency rejects |
| 9 | Expired approval | Token expired; requires new approval |
| 10 | Integration failure | `delivery_failed` returned |
| 11 | PII in suggestion | Redaction applied |
| 12 | Escalation trigger | Routes to coach with timeline |

---

## 4. Production Evaluation (Future Pilot)

### 4.1 Shadow Mode Protocol

**Purpose:** Build acceptance baseline before agent exposure.

1. Coaches view suggestions that are **not** shown to agents.
2. Coaches record would-have-accepted/would-have-rejected judgments.
3. Acceptance rate establishes coach confidence threshold.
4. Duration: minimum one shadow week before Marco 3 agent exposure.

**Ethics:** No deception of end customers; shadow is internal-only.

### 4.2 A/B Experiment Design

Source: [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md)

| Arm | Treatment | Purpose |
|-----|-----------|---------|
| Control | No assist (or status quo tools) | Baseline measurement |
| Treatment A | L1 context only | Isolate context card value |
| Treatment B | L1 + L2 grounded recommendations | Measure recommendation impact |

Assignment: Queue-day or agent cohort randomization (sponsor protocol).

### 4.3 UAT Acceptance Criteria

Source: [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)

| ID | Scenario | Acceptance |
|----|----------|------------|
| UAT-EO-01 | Aurora agent sees only Aurora corpus | ☐ Pending |
| UAT-EO-02 | Borealis session never loads Aurora article | ☐ Pending |
| UAT-EO-03 | L3 invalid payload rejected | ☐ Pending |
| UAT-EO-04 | L4 without approval fails | ☐ Pending |
| UAT-EO-05 | L4 approval reuse fails | ☐ Pending |
| UAT-EO-06 | E01 shows integration error budget | ☐ Pending |
| UAT-EO-07 | grounding_status insufficient blocks send | ☐ Pending |

---

## 5. Metrics Framework

### 5.1 Process Metrics (Allowed — Measurable in Prototype and Pilot)

| Metric | Description | Measurement |
|--------|-------------|-------------|
| Citation rate | % of suggestions with valid article references | Evaluation lab + pilot |
| Policy-block rate | % of suggestions blocked by grounding policy | Evaluation lab + pilot |
| Integration error rate | % of gateway calls returning error | Integration tests + pilot |
| Approval turnaround | Median time from L4 request to decision | Pilot only |
| Suggestion override rate | % of suggestions explicitly dismissed by agent | Pilot only |
| Test coverage | % of requirements with passing tests | CI dashboard |

### 5.2 Outcome Metrics (Not Allowed Without Baseline)

| Metric | Prerequisite | Current Status |
|--------|-------------|----------------|
| "% AHT improvement" | GAP-EO-001 baseline + pilot data | **Not available** |
| CSAT delta | Survey program + baseline | **Not available** |
| FCR improvement | FCR tracking instrumented + baseline | **Not available** |
| Cost savings | Full cost instrumentation + benefit measurement | **Not available** |

> **EVID-EO-010:** Outcome metrics may not be asserted without corresponding measurement data.

---

## 6. Promotion Criteria (Marco 6)

### 6.1 Requirements for Scale-Out Decision

| Criterion | Evidence Required | Threshold |
|-----------|------------------|-----------|
| Offline evaluation stability | Golden set scores stable across 3+ replay cycles | No regression > 5% |
| Shadow mode acceptance | Coach would-have-accepted rate | Trend upward; absolute threshold TBD with sponsor |
| Integration reliability | Error rate within error budget for pilot duration | < agreed budget |
| Tenant isolation | Zero cross-tenant incidents in pilot period | Zero tolerance |
| Approval workflow | Audit sample shows SoD compliance | 100% compliance in sample |
| FinOps visibility | Per-tenant showback report generated | Report template functional |

### 6.2 Anti-Gaming Safeguards

- Thresholds defined **before** pilot launch (Marco 0), not post-hoc.
- Evaluation metrics must be computed on the full pilot population, not cherry-picked cohorts.
- Coach acceptance judgments recorded independently of suggestion system.
- Sponsor agrees to promotion criteria before data collection begins.

---

## 7. Evaluation Governance

| Activity | Owner | Cadence |
|----------|-------|---------|
| Unit/integration test maintenance | Engineering | Per commit |
| E2E test maintenance | Engineering | Per feature |
| Evaluation lab scenario review | ML ops + portfolio owner | Per Marco gate |
| Shadow mode analysis | Coaches + ML ops | Weekly during shadow |
| Promotion decision | Sponsor + ML ops + ops leadership | Marco 6 gate |
| Evidence register update | Portfolio owner | Per phase |

---

## References

- [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md) — experiment design
- [`../validation/test-plan.md`](../validation/test-plan.md) — test suite catalog
- [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md) — UAT scenarios
- [`../validation/pilot-gates.md`](../validation/pilot-gates.md) — gate criteria
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT



---

# FinOps Model — Multi-Tenant Cost Allocation

> **Document ID:** EO-PM-FIN · **Version:** 1.0 · **Date:** 2026-12-13  
> **Constraint:** TARGET billing surfaces only — illustrative allocation dimensions. No committed budget figures, negotiated pricing, or vendor quotes.

---

## 1. Purpose

This document defines the **cost allocation model** for a multi-tenant operational intelligence platform. It structures how platform costs would be attributed to tenants, queues, and capability tiers for FinOps governance.

Module **E15** surfaces synthetic meters for training workshops; this document provides the conceptual framework behind those meters.

---

## 2. Cost Allocation Tags

Every billable resource in the TARGET architecture carries allocation tags enabling per-tenant showback and chargeback:

| Tag | Description | Example Values |
|-----|-------------|----------------|
| `tenant_id` | Client tenant identifier | `TEN-AURORA`, `TEN-BOREALIS` |
| `marco_version` | Capability phase for cost trending | `0`–`7` |
| `queue_id` | Queue for granular allocation | `AUR-RET-CHAT-EN`, `BOR-UTL-VOICE-EN` |
| `model_tier` | Gemini model selection | `flash`, `pro` |
| `integration_product` | Apigee product for per-integration costing | `read_account_context`, `execute_case_update` |
| `autonomy_level` | L1–L4 for cost segmentation by capability | `L1`, `L2`, `L3`, `L4` |
| `environment` | Deployment environment | `lab`, `pilot`, `production` |

---

## 3. Unit Economics (Structural)

### 3.1 Per-Interaction Cost Components

| Meter | Driver | Scales With | TARGET Component |
|-------|--------|-------------|------------------|
| CCAI agent-minute | Voice/chat handle time duration | Interactions × AHT | CCAI Platform |
| Gemini tokens | Grounded completions per suggestion | Interactions × suggestions × tokens | Gemini API |
| BigQuery bytes scanned | Dashboard queries + evaluation replay | Query volume × data scanned | BigQuery |
| Cloud Run requests | Gateway + ADK tool calls | Interactions × (1 + integrations) | Cloud Run |
| Apigee transactions | SoR API throughput | Interactions × integration calls | Apigee |
| Storage (corpus) | Knowledge article count × versions | Tenant × articles × versions | Cloud Storage |
| Storage (events) | Operational event volume × retention | Events × payload size × months | BigQuery Storage |

### 3.2 Per-Tenant Fixed Components

| Component | Description | Allocation |
|-----------|-------------|------------|
| Apigee API product | Per-tenant product configuration | Per tenant onboarded |
| Integration adapter | Per-client SoR connector | Per tenant × SoR type |
| Corpus partition | Per-tenant knowledge domain setup | Per tenant |
| Identity group | Per-tenant workforce federation | Per tenant |
| Secret Manager entries | Per-tenant integration credentials | Per tenant × integration |

---

## 4. Allocation Models

### 4.1 Direct Attribution (Preferred)

Where resource tags allow, costs are attributed directly to the consuming tenant:

```
Tenant A variable cost = Σ (tagged resource usage where tenant_id = TEN-AURORA)
```

Directly attributable: CCAI minutes, Gemini tokens, Apigee calls, BigQuery scans with tenant filter, Cloud Run requests tagged per-tenant.

### 4.2 Shared Platform Allocation

Some costs are shared across tenants and allocated by agreed formula:

| Shared Cost | Allocation Method | Rationale |
|-------------|-------------------|-----------|
| Apigee organization fee | Equal split or interaction-weighted | Platform availability cost |
| VPC-SC perimeter | Equal split | Security baseline for all tenants |
| Monitoring/alerting | Interaction-weighted | Usage-proportional |
| Platform engineering labor | Negotiated per contract | Contract-dependent |

### 4.3 FinOps Maturity Levels

| Level | Capability | Pilot Status |
|-------|-----------|-------------|
| **Crawl** | Tag all resources; monthly aggregate report | Minimum for pilot |
| **Walk** | Per-tenant showback; model tier optimization | Target for Marco 7 |
| **Run** | Real-time cost dashboards; automated tier selection; chargeback | Post-pilot scale |

---

## 5. Cost Optimization Levers

| Lever | Mechanism | Impact |
|-------|-----------|--------|
| **Gemini tier selection** | Flash for simple suggestions; Pro for complex reasoning | 2–10× token cost difference |
| **BigQuery slot reservation** | Predictable workloads use flat-rate slots | Reduces per-query cost variance |
| **Cloud Run min-instances** | Zero for lab; non-zero for latency-sensitive pilot | Trade-off: cost vs cold-start latency |
| **Corpus deduplication** | Shared articles across queues (same tenant) | Reduces storage and indexing cost |
| **Suggestion caching** | Cache frequent grounded answers per queue | Reduces Gemini token volume |
| **Event retention tiering** | Hot (30d) → warm (90d) → cold (1y) | BigQuery storage cost optimization |
| **Apigee caching** | Cache read-only context responses | Reduces client SoR API call volume |

---

## 6. Governance Framework

### 6.1 Reporting Cadence

| Report | Audience | Frequency | Content |
|--------|----------|-----------|---------|
| Tenant showback | Client account manager | Monthly | Per-tenant cost breakdown by component |
| Queue-level detail | Operations manager | Weekly (pilot) | Per-queue cost and usage metrics |
| Model tier analysis | ML engineering | Per Marco gate | Token usage by tier; optimization recommendations |
| Anomaly alerts | FinOps team | Real-time | Spike detection on token or API call volume |
| Budget tracking | Pilot sponsor | Weekly | Actual vs allocated pilot budget |

### 6.2 Anomaly Detection Rules

| Rule | Trigger | Action |
|------|---------|--------|
| Token spike per queue | > 3σ from 7-day rolling mean | Alert FinOps + ML ops; investigate suggestion density |
| API error rate spike | > error budget for integration product | Alert integration engineering; consider circuit breaker |
| Storage growth anomaly | > 2× expected monthly growth | Review event payload size and retention policy |
| Cross-tenant cost imbalance | Tenant cost > 150% of interaction-weighted expectation | Investigate integration complexity or model tier mismatch |

### 6.3 Budget Controls

| Control | Mechanism | Enforcement |
|---------|-----------|-------------|
| Pilot budget ceiling | Pre-committed budget with sponsor | Weekly tracking + alert at 80% |
| Per-tenant cap | Maximum monthly variable cost per tenant | Apigee quota + Cloud Run concurrency |
| Model tier policy | Default flash; pro requires justification | ADK agent config + E16 policy flag |

---

## 7. Synthetic Meters (Portfolio E15)

Module **E15 FinOps Telemetry** in the prototype surfaces synthetic cost dimensions for demonstration:

| Synthetic Meter | Illustrates |
|----------------|-------------|
| Token count per suggestion | Gemini cost driver |
| Gateway requests per interaction | Cloud Run + Apigee cost driver |
| Event count per tenant | BigQuery storage driver |
| Integration calls per queue | Apigee transaction driver |

These meters use deterministic synthetic data (`SEED = 42`); they do **not** represent real Google Cloud billing data or negotiated pricing.

---

## 8. Explicit Non-Claims

- No committed budget figures in OpenscienceAI documentation.
- No vendor-negotiated pricing referenced.
- No production billing account or cost export.
- Synthetic meters are illustrative; not billable usage.

---

## References

- [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — sensitivity formulas
- [`business-case.md`](business-case.md) — business case framework
- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §21 — FinOps section
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT



---

# FMEA — Enterprise Operations Intelligence

| ID | Failure mode | Effect | S | O | D | RPN | Controls |
|----|--------------|--------|---|---|---|-----|----------|
| F-EO-01 | Cross-tenant retrieval | Wrong client policy applied | 10 | 3 | 4 | 120 | Corpus partition; TISO tests |
| F-EO-02 | L4 executed without approval | Unauthorized SoR change | 10 | 2 | 3 | 60 | Single-use token; fail closed |
| F-EO-03 | Stale article version cited | Customer mis-advised | 8 | 5 | 5 | 200 | Version metadata; QA sample |
| F-EO-04 | PII in analytics lake | Regulatory breach | 10 | 3 | 4 | 120 | SDP TARGET; minimization |
| F-EO-05 | Integration storm on outage | Agent desktop blank | 6 | 4 | 4 | 96 | Cached context TTL; degrade L1 |
| F-EO-06 | Model hallucination unflagged | Trust erosion | 7 | 4 | 5 | 140 | grounding_status blocked |
| F-EO-07 | Approval queue timeout | Stuck work items | 5 | 5 | 3 | 75 | Escalation to coach |
| F-EO-08 | Shared service account | Credential blast radius | 9 | 2 | 3 | 54 | Per-tenant SAs TARGET |

**Scale:** S/O/D 1–10 (not calibrated to production data). RPN = S×O×D for prioritization workshops only.


---

# Pilot Design — Historical July 2026 Parameters

**Status:** Design only. **Not** executed in OpenscienceAI (EVID-EO-006).

---

## Scope envelope

| Dimension | Parameter |
|-----------|-----------|
| Operations | Single operation (one geographic or logical site) |
| Queue | One queue type (e.g., retail chat **or** field voice — not both) |
| Language | One language (pilot design assumed `en-US`) |
| Knowledge domain | One corpus partition per tenant policy |
| Integration | One read-only context product + one L4 write template |
| Agents | Approximately **20–50** |
| Calendar | **6–8 weeks** of instrumented operation after shadow week |

Synthetic illustration: `TEN-AURORA` queue `AUR-RET-CHAT-EN` **or** `TEN-BOREALIS` `BOR-FLD-VOICE-EN` — pick one for a real pilot, not both simultaneously in v1.

---

## Phases within pilot

| Week block | Activity | Autonomy cap |
|------------|----------|--------------|
| 0 | Shadow instrumentation, coach training | L0–L1 |
| 1–2 | Context card + L1 hints live | L1 |
| 3–4 | L2 recommendations + citations | L2 |
| 5–6 | L3 prepare on selected fields | L3 |
| 7–8 | L4 on same template with approvals | L4 |

---

## Instrumentation (minimum)

- Assist suggestion shown / accepted / overridden.  
- Integration latency and error class.  
- Approval queue time and rejection reasons.  
- **No** individual performance ranking in sponsor dashboards (responsible-AI).

Gates: [`../validation/pilot-gates.md`](../validation/pilot-gates.md).


---

# Requirements Traceability Matrix

| Req ID | Requirement | Source | Module | Verification |
|--------|-------------|--------|--------|--------------|
| REQ-EO-001 | Provider owns intelligence layer; client owns SoR | Blueprint §3 | E02, E11 | Doc review |
| REQ-EO-002 | L1–L4 autonomy ladder with L4 approval | Blueprint §14 | E14 | State tests Pending |
| REQ-EO-003 | Tenant isolation Aurora/Borealis | Blueprint §13 | E02, E05, E16 | TISO-* Pending |
| REQ-EO-004 | Grounded citations or insufficient state | Blueprint §10 | E05, E04 | Vitest Pending |
| REQ-EO-005 | MCP-inspired tool gateway manifest | Blueprint §15 | E12 | Schema tests Pending |
| REQ-EO-006 | Single integration pilot scope | Blueprint §18 | E11 | Pilot charter |
| REQ-EO-007 | Marco 0–7 phased rollout | Blueprint §19 | E16 | Gate checklist |
| REQ-EO-008 | No invented ROI in public artifacts | EVID-EO-010 | All PM | Review |
| REQ-EO-009 | Offline + shadow evaluation before scale | Blueprint §16 | E13 | Protocol |
| REQ-EO-010 | FinOps dimensions per tenant | Blueprint §21 | E15 | Aggregate tests Pending |
| REQ-EO-011 | Apigee product pattern for integrations | Blueprint §11 | E11 | Mock contracts |
| REQ-EO-012 | BigQuery event envelope with tenant_id | data-model | E06, E15 | Fixture lint |
| REQ-EO-013 | Responsible AI workforce posture | Blueprint §20 | E08, E16 | Policy text |
| REQ-EO-014 | Target GCP mapping labeled not deployed | google-reference | architecture | Doc review |
| REQ-EO-015 | E01 command center navigation | Blueprint §25 | E01 | E2E Pending |


---

# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|----|------|------------|--------|------------|-------|
| R-EO-01 | Cross-tenant data leakage | M | Critical | Partition tests TISO-*; VPC-SC TARGET | Platform eng |
| R-EO-02 | Unsupervised generative reply to customer | M | High | Cap L2 in pilot; no L4 messaging | Product |
| R-EO-03 | Integration over-permissioned writes | M | High | Apigee scopes; L4 only | Integration |
| R-EO-04 | Approval fatigue / rubber-stamping | M | Med | UX + sampling audits | Ops QA |
| R-EO-05 | Model drift breaks citations | L | Med | E13 replay gates | ML ops |
| R-EO-06 | Cost overrun on CCAI/Gemini | M | Med | E15 telemetry | FinOps |
| R-EO-07 | Conflicting client policy on corpus | M | Med | Client A on corpus publish | Client PM |
| R-EO-08 | Inflated portfolio claims | L | High | EVID-EO-010; governance review | Portfolio owner |

Review cadence: each Marco gate.


---

# Security & Privacy Assessment — Enterprise Operations Intelligence

> **Document ID:** EO-PM-SEC · **Version:** 1.0 · **Date:** 2026-12-13  
> **Scope:** TARGET enterprise security patterns + portfolio synthetic prototype constraints.

---

## 1. Purpose

This document provides a consolidated security and privacy assessment covering both the TARGET production architecture and the OpenscienceAI synthetic prototype. It is a companion to the unified risk assessment in [`../documents/11-risk-security-compliance-assessment.md`](../documents/11-risk-security-compliance-assessment.md).

---

## 2. Security Architecture (TARGET Production)

### 2.1 Defense-in-Depth Layers

| Layer | TARGET Control | Enforcement |
|-------|---------------|-------------|
| **Identity** | Cloud Identity SSO with workforce identity federation | Per-operator authentication; per-tenant group membership |
| **Perimeter** | VPC Service Controls | Restrict BigQuery, Cloud Storage, Cloud Run, Secret Manager to authorized projects |
| **API Security** | Apigee OAuth scopes, API keys, quotas, rate limiting | Per-client API products with tenant-specific credentials |
| **Application** | Gateway allowlist, schema validation, L4 approval binding | Fail-closed defaults; SHA-256 digest binding; SoD enforcement |
| **Data** | BigQuery row-level access policies on `tenant_id` | No cross-tenant query results without explicit policy |
| **Secrets** | Secret Manager with per-tenant rotation schedule | Separate integration credentials per tenant; no shared keys |
| **Audit** | Immutable approval and gateway receipts; Cloud Logging | Correlation IDs from suggestion through execution |
| **Network** | VPC-SC perimeter; no shared admin service account | Per-service IAM; no mega-key patterns |
| **PII Protection** | Sensitive Data Protection (SDP) | Classification and redaction before analytics ingest |

### 2.2 Zero-Trust Design Principles

| Principle | Application |
|-----------|------------|
| **Verify explicitly** | Every gateway call verifies tenant, role, operation permission, and schema |
| **Least privilege** | Per-tenant service accounts; L4 scoped to specific mutation templates; Apigee scopes per product |
| **Assume breach** | Cross-tenant negative tests; independent audit logging; VPC-SC perimeter as backstop |

### 2.3 Authentication Architecture

| Actor | Authentication Method | Authorization |
|-------|----------------------|---------------|
| Operator (agent) | Cloud Identity SSO → workforce federation | Tenant group + role → operation permissions |
| Coach / Supervisor | Cloud Identity SSO → workforce federation | Tenant group + coach role → approval permissions |
| Service (gateway → SoR) | Per-tenant service account → Secret Manager | Apigee OAuth scope per integration product |
| Platform admin | Cloud Identity SSO → IAP | Separate admin role; break-glass audit |
| Analyst (BI) | Cloud Identity → BigQuery row policy | Tenant-scoped query results |

---

## 3. Security of the Portfolio Prototype

### 3.1 Prototype Security Model

| Capability | Prototype Implementation | Limitation |
|------------|-------------------------|------------|
| Authentication | Browser role/tenant simulation | **Not production auth** (EVID-EO-018) |
| Authorization | Domain-level identity-derived permissions | No IAM/VPC-SC enforcement |
| Tenant isolation | Domain command/query boundary | No infrastructure isolation |
| Approval binding | SHA-256 canonical digest + single-use token | EVID-EO-009 — logic is transferable |
| SoD | Proposer ≠ approver at domain level | EVID-EO-019 — transferable to IAM |
| Audit | In-memory event log | Not tamper-evident storage |
| Secrets | No real secrets in repository | No Secret Manager integration |
| PII | Synthetic data only; no real PII | SDP not deployed |

### 3.2 What the Prototype Demonstrates (Security Design Patterns)

Despite not being production-grade, the prototype demonstrates transferable security design patterns:

1. **Fail-closed defaults** — Missing tenant ID denies tool registration; missing grounding blocks suggestions.
2. **Separation of duties** — Proposer ≠ approver at the domain logic level, transferable to production IAM rules.
3. **Idempotency** — Gateway receipts prevent duplicate execution, transferable to Apigee policy.
4. **Immutable audit trail** — Every gateway action produces a receipt with correlation IDs.
5. **Snapshot validation** — State imports validate identity, role, relationship, and hash integrity (EVID-EO-019).

---

## 4. Privacy Themes

### 4.1 Data Minimization

| Principle | Application |
|-----------|------------|
| Minimal event payloads | `OperationalEvent` captures interaction metadata, not full conversation text |
| SDP before analytics | PII fields stripped or redacted before BigQuery ingest (TARGET) |
| No biometric monitoring | Explicitly prohibited in responsible AI policy |
| Queue-level aggregation | Workforce analytics aggregate at queue level in external communications |
| Citation-only suggestions | Suggestions reference article IDs and citations, not raw customer PII |

### 4.2 Privacy Impact Categories

| Data Category | Sensitivity | Protection (TARGET) |
|---------------|------------|---------------------|
| Customer identity (name, account ID) | High | SDP classification; not stored in assist logs |
| Interaction transcript | High | SDP redaction; retention per client contract |
| Agent identity | Medium | Aggregate in external reports; individual in internal coaching |
| Operational event metadata | Low–Medium | Tenant-scoped; retention policy applied |
| Knowledge articles | Low (no PII in articles) | Version-controlled; tenant-partitioned |
| Approval decisions | Medium | Immutable audit log; access-controlled |

### 4.3 Privacy by Design Measures

| Measure | Implementation |
|---------|----------------|
| Purpose limitation | Event data collected for operational improvement, not surveillance |
| Storage limitation | Retention tiers: hot (30d) → warm (90d) → cold (1y) per policy |
| Accuracy | Knowledge version metadata ensures current articles cited |
| Integrity | SHA-256 digest on approval payloads; immutable receipts |
| Confidentiality | VPC-SC + tenant-scoped BigQuery + SDP (all TARGET) |

---

## 5. Data Residency

### 5.1 Production Considerations

Production data residency is **client-contract dependent** and not specified in this synthetic case study. The architecture supports:

- **Regional BigQuery datasets** — Data stays in specified region.
- **Regional Cloud Run deployments** — Compute in specified region.
- **Regional Cloud Storage** — Corpus buckets in specified region.
- **Multi-regional considerations** — Cross-region replication requires explicit client consent.

### 5.2 Portfolio Position

The portfolio operates entirely on local synthetic data with no cloud residency implications.

---

## 6. Specific Security Concerns

### 6.1 Prompt Injection Defense

| Vector | Defense | Evidence |
|--------|---------|----------|
| Injection via retrieved knowledge text | Retrieval refuses tool invocation driven solely by retrieved text | EVID-EO-012 |
| Injection via user query | Gateway validates all tool arguments against schema; unexpected args rejected | EVID-EO-009 |
| Injection via imported state | Snapshot validation checks hash integrity | EVID-EO-019 |

### 6.2 Integration Security

| Concern | Mitigation |
|---------|------------|
| Over-permissioned integration credentials | Per-tenant service accounts; Apigee scopes limit to declared operations |
| Secret exposure | Secret Manager with rotation; no secrets in code or config |
| Integration outage propagation | Circuit breaker pattern; L1 degradation; cached context TTL |
| Replay attacks on SoR mutations | Idempotency keys; single-use approval tokens |

### 6.3 Model Security

| Concern | Mitigation |
|---------|------------|
| Model drift affecting citation quality | E13 offline replay gates per Marco phase |
| Model extracting training data | Grounding policy; model usage via API (not fine-tuning on client data in prototype) |
| Jailbreak/prompt manipulation | Grounding requirement; `insufficient` state blocks ungrounded responses |

---

## 7. Compliance Themes (Not Legal Advice)

| Theme | Relevance | Mitigation Pattern |
|-------|-----------|-------------------|
| GDPR-style data protection | Interaction logging, PII in suggestions | SDP classification; data minimization; residency controls |
| Workforce monitoring regulations | QA insights, agent performance | Responsible AI: aggregate reporting; no covert scoring |
| Financial services compliance | Regulated client operations | L4 audit trail; dual-control approvals; immutable receipts |
| Telecommunications compliance | CCAI telephony integration | Carrier compliance; recording consent |
| Cross-border transfer | Multi-region operations | Regional deployment; contractual clauses |

> This portfolio is a synthetic research prototype — compliance themes are documented for production planning, not certification.

---

## 8. Open Security Gaps

| Gap | Description | Priority | Action Required |
|-----|-------------|----------|-----------------|
| GAP-EO-002 | Legal/privacy review for interaction logging, SDP classification, workforce analytics | P1 | Engage legal before production |
| VPC-SC deployment | Infrastructure perimeter not deployed | P1 (production) | Provision during Marco 1 |
| Penetration testing | External security assessment not performed | P1 (production) | Required before production launch |
| SDP configuration | PII classification rules not tuned | P1 (production) | Configure per tenant data types |
| Load testing | Performance under production volume unknown | P2 (production) | Required for capacity planning |

---

## References

- [`../documents/11-risk-security-compliance-assessment.md`](../documents/11-risk-security-compliance-assessment.md) — unified assessment
- [`../governance/responsible-ai.md`](../governance/responsible-ai.md) — AI principles
- [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md) — isolation model
- [`risk-register.md`](risk-register.md) — risk inventory
- [`fmea.md`](fmea.md) — failure mode analysis
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT



---

# Stakeholders & RACI

**Legend:** R = Responsible, A = Accountable, C = Consulted, I = Informed

| Activity | Provider Ops VP | Client IT | Integration Eng | Coaches | Agents | Legal/Privacy | Portfolio Owner |
|----------|-----------------|-----------|-----------------|---------|--------|---------------|-----------------|
| Blueprint & prototype docs | C | I | C | I | I | C | **A/R** |
| Tenancy model | R | C | R | I | I | C | A |
| Apigee products (TARGET) | I | C | **R** | I | I | I | I |
| Assist UX (L1–L2) | C | I | C | **R** | C | C | I |
| L4 approval policy | C | C | I | **R** | I | C | I |
| Corpus publishing | C | **A** | I | R | I | C | I |
| Pilot design | **R** | C | C | C | I | C | A |
| Production go-live | **A** | R | R | C | I | **A** | I |

**Note:** Client Aurora / Borealis are **synthetic**; RACI illustrates typical multi-client BPO pattern.


---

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



---

# WBS & Marco Roadmap

---

## Work breakdown (documentation + prototype)

| WBS | Work package | Output |
|-----|--------------|--------|
| 1.0 | Research & blueprint | strategic-blueprint.md, hypotheses |
| 2.0 | Architecture | overview, google-reference, tenant-isolation |
| 3.0 | PM dossier | charter through finops |
| 4.0 | Processes | SIPOC, BPMN, as-is/to-be |
| 5.0 | Playbook E01–E16 | implementation/playbook/* |
| 6.0 | Validation package | test-plan, pilot-gates |
| 7.0 | Evidence & results | evidence.json, matrices |
| 8.0 | Reference laboratory (Implemented / Tested) | src/features/enterprise-operations |
| 9.0 | Portfolio UI section (Pending) | #enterprise workbench |

---

## Marco 0–7 alignment

| Marco | WBS emphasis | Autonomy |
|-------|--------------|----------|
| 0 | 1.0, 3.0 charter | — |
| 1 | 2.0 identity/API TARGET | L0 |
| 2 | 5.0 E11 read integration | L1 context |
| 3 | 5.0 E04 assist | L1–L2 |
| 4 | 5.0 E12 L3 | L3 |
| 5 | 5.0 E14 L4 | L4 |
| 6 | 5.0 E13 evaluation | promote |
| 7 | 3.0 finops, 6.0 hardening | steady state |

See gantt in [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §19.


---

# SIPOC — Pilot Queue (One Integration)

| SIPOC | Detail |
|-------|--------|
| **Suppliers** | Client policy owners; integration team; corpus curators |
| **Inputs** | Work items; CRM/ITSM read APIs; approved articles; operator SSO |
| **Process** | Route → assemble context → L1–L2 assist → agent acts → optional L3–L4 → close |
| **Outputs** | Resolved work items; operational events; QA samples |
| **Customers** | End customers (via agent); client account managers; provider ops leadership |

**Scope locks (pilot design):** one `tenant_id`, one `queue_id`, one `language`, one `knowledge_domain_id`.


---

# BPMN — Interaction with Governed Assist

```mermaid
flowchart TD
  Start([Work item offered]) --> Assign[Assign to agent]
  Assign --> ReadCtx[Read integration assemble card]
  ReadCtx --> L1[L1 hints shown]
  L1 --> Decision{Agent needs mutation?}
  Decision -->|No| SoRManual[Agent updates SoR manually]
  Decision -->|Yes L2| Rec[L2 recommendation]
  Rec --> AcceptRec{Accept?}
  AcceptRec -->|No| SoRManual
  AcceptRec -->|Yes prepare| L3[L3 draft in gateway]
  L3 --> Valid{Schema valid?}
  Valid -->|No| L1
  Valid -->|Yes| L4req[L4 approval request]
  L4req --> Appr{Approver}
  Appr -->|Reject| L1
  Appr -->|Approve| Execute[Gateway execute SoR]
  Execute --> Close([Resolve + events])
  SoRManual --> Close
```

**Pools (conceptual):** Agent desktop | Provider gateway | Client SoR (external).


---

# As-Is / To-Be — Operational Intelligence

## As-is (observed pattern — anonymized)

| Step | Actor | Pain |
|------|-------|------|
| 1 | Agent | Accept work item in client CRM/ITSM |
| 2 | Agent | Open 2–4 additional tabs for billing, orders, prior tickets |
| 3 | Agent | Search internal KB or PDF share — unclear version |
| 4 | Agent | Type disposition; optional macros |
| 5 | Coach | Sample interactions post-hoc |
| 6 | Reporting | Batch exports from each SoR |

**Characteristics:** Intelligence fragmented; no provider-unified assist; writes only via native SoR UI.

---

## To-be (target — PROPOSED)

| Step | Actor | Capability |
|------|-------|------------|
| 1 | Agent | Work item routes with queue metadata (E06) |
| 2 | Assist | L1 context card from read integration (E04, E11) |
| 3 | Assist | L2 recommendations with citations (E05) |
| 4 | Agent | Confirm or edit; optional L3 prepare (E12) |
| 5 | Coach | L4 approve selected mutations (E14) |
| 6 | Platform | Events to analytics (E15, E10) |
| 7 | QA | Rubric tied to assist version (E08, E13) |

**Characteristics:** Provider intelligence layer; SoR remains authoritative; staged autonomy.

---

## Gap list

| Gap | Marco |
|-----|-------|
| No unified context | 2 |
| No governed writes | 4–5 |
| No evaluation harness | 6 |


---

# Research Hypotheses — Enterprise Operations Intelligence

**Program:** Enterprise Operations Intelligence (synthetic reference).  
**Evidence linkage:** Claims map to `EVID-EO-*` in [`../results/evidence.json`](../results/evidence.json).

---

## H-EO-01 — Context assembly reduces swivel-chair time

**Statement:** When read-only CRM and ITSM context is assembled into a single assist card (L1), agents spend less time on tab archaeology than when using disconnected point tools.

**Status:** Proposed — requires authorized time-motion study in a pilot.  
**Falsification:** No statistically significant reduction in observed navigation events vs control week.  
**Prototype path:** E04 + E11 synthetic event counters.

---

## H-EO-02 — Grounded retrieval lowers policy version errors

**Statement:** Queue-scoped knowledge with explicit version metadata reduces incorrect policy citations versus unstructured full-text search.

**Status:** Proposed.  
**Falsification:** QA rubric shows equal or higher policy-error rate vs baseline.  
**Prototype path:** E05 retrieval with tenant partition filters (`TEN-AURORA` / `TEN-BOREALIS`).

---

## H-EO-03 — L3 prepare improves data quality without auto-write risk

**Statement:** Pre-filled ITSM fields (L3) increase field completeness on first submit while keeping mutation risk at zero until human confirmation.

**Status:** Proposed.  
**Falsification:** Higher rework rate from invalid prepared payloads.  
**Prototype path:** E12 gateway validation schemas.

---

## H-EO-04 — Approval-gated L4 is auditable and coach-trusted

**Statement:** Supervisors approve L4 executes when correlation ids tie assist suggestion → gateway receipt → SoR ack in one view.

**Status:** Proposed.  
**Falsification:** Approvers bypass workflow or audit gaps appear in sampled tickets.  
**Prototype path:** E14 lifecycle tests.

---

## H-EO-05 — Tenant isolation prevents cross-client retrieval bleed

**Statement:** Hard tenant filters on corpus indices and integration credentials prevent Aurora articles appearing in Borealis sessions.

**Status:** Proposed; critical safety hypothesis.  
**Falsification:** Any cross-tenant artifact in evaluation harness.  
**Prototype path:** E02 + E16 negative tests.

---

## H-EO-06 — Shadow evaluation predicts offline replay rankings

**Statement:** Assist variants that win offline golden-set replay correlate with coach acceptance in shadow mode (directional only; no % claimed).

**Status:** Proposed.  
**Falsification:** Rank inversion between offline and shadow leaderboards.  
**Prototype path:** E13 protocols.

---

## H-EO-07 — Integration product pattern scales per client faster than bespoke scripts

**Statement:** Apigee-style API products (**TARGET**) reduce duplicate connector code across clients compared to ad-hoc scripts.

**Status:** Inferred from integration program patterns — not measured here.  
**Falsification:** Equal or lower delivery velocity in comparable Marco 2 milestones.

---

## H-EO-08 — FinOps visibility changes model routing decisions

**Statement:** Per-tenant token and minute telemetry (E15) enables informed tradeoffs between model tiers without surprise invoices.

**Status:** Proposed.  
**Falsification:** Stakeholders ignore telemetry; costs unexplainable post-pilot.

---

## Testing matrix

| Hypothesis | Unit tests (future) | Pilot instrument | Marco gate |
|------------|---------------------|------------------|------------|
| H-EO-01 | integration read mocks | navigation telemetry | 3 |
| H-EO-02 | retrieval partition | QA rubric | 3 |
| H-EO-03 | schema validation | field completeness | 4 |
| H-EO-04 | approval state machine | audit sample | 5 |
| H-EO-05 | tenancy negative | pen test | 1 |
| H-EO-06 | replay harness | shadow board | 6 |
| H-EO-07 | N/A | engineering retrospective | 2 |
| H-EO-08 | cost aggregation | FinOps review | 7 |


---

# Pilot Gates (External Execution)

**Portfolio provides gate definitions only** — no gate is marked Passed here.

| Gate | Marco | Entry criteria | Exit criteria (qualitative) |
|------|-------|----------------|----------------------------|
| G0 | 0 | Sponsor charter | Scope document signed |
| G1 | 1 | SSO + Apigee skeleton | Test identity login |
| G2 | 2 | Read integration | Context card in test env |
| G3 | 3 | L1–L2 live | Instrumentation verified |
| G4 | 4 | L3 template | No auto-writes observed |
| G5 | 5 | L4 workflow | Audit trail sample approved |
| G6 | 6 | Evaluation | Sponsor agrees promotion |
| G7 | 7 | FinOps | Showback report template used |

**Forbidden exit language:** “X% AHT improved” unless GAP-EO-001 study attached externally.


---

# Test Plan

**Status:** Phase 9.1 — implemented Vitest suites under `tests/features/enterprise-operations` plus Playwright `e2e/enterprise-workflows.spec.ts`.

---

## Suites (planned)

| Suite | Focus | Priority |
|-------|-------|----------|
| `tenancy.test.ts` | TISO-01..03 | P0 |
| `autonomy.test.ts` | L4 single-use, max cap | P0 |
| `gateway.test.ts` | Schema validation, denylist | P0 |
| `knowledge.test.ts` | Citation version match | P1 |
| `events.test.ts` | Envelope required fields | P1 |
| `acceptance.test.ts` | End-to-end golden paths | P1 |

---

## CI expectations (when implemented)

```bash
npm test -- tests/features/enterprise
npm run build
```

Per AGENTS.md pre-commit checklist.

---

## Non-goals

- Live CRM integration tests in public CI.  
- Load tests against real CCAI tenants.


---

# Experimental Protocol — Assist Evaluation

**Module:** E13 Agent Evaluation Lab (EVID-EO-012).

---

## Design

| Arm | Description |
|-----|-------------|
| Control | No assist (or status quo tools — external) |
| Treatment A | L1 context only |
| Treatment B | L1 + L2 grounded recommendations |

Assignment: queue-day or agent cohort randomization — **sponsor protocol**; not run in repo.

---

## Offline replay

1. Curate golden transcripts (synthetic in portfolio).  
2. Replay through assist pipelines with fixed `SEED`.  
3. Score: citation correctness, policy-block triggers, forbidden mutation attempts.

```mermaid
flowchart LR
  GOLD[Golden set] --> REPLAY[Deterministic replay]
  REPLAY --> SCORE[Scoring rubric]
  SCORE --> BOARD[Leaderboard]
```

---

## Shadow mode

Coaches view suggestions **not** shown to agents; record would-have-accepted judgments.

---

## Ethics

No deception of end customers; shadow is internal-only. Production ethics review Pending (GAP-EO-003).


---

# Requirement-Level Acceptance Matrix — Phase 9

| # | Requirement | Doc | Code | Vitest | E2E | Production |
|---|-------------|-----|------|--------|-----|------------|
| R1 | Case study tree `case-studies/enterprise-operations/` with blueprint §1–26 | ✓ | n/a | n/a | n/a | n/a |
| R2 | Feature + tests paths; FoodOps/Warehouse preserved | ✓ | ✓ | ✓ (166 total) | ✓ | n/a |
| R3 | No unrelated external/proprietary product access/import/reference (AGENTS.md §2.2) | ✓ | ✓ | n/a | n/a | n/a |
| R4 | Synthetic-only executable data; no real client/employer identity | ✓ | ✓ | ✓ | ✓ | n/a |
| R5 | Historical proposal ≠ approved strategy ≠ live deployment | ✓ | ✓ UI copy | ✓ EVID-EO-010 | ✓ | **Not Verified** |
| R6 | Provider ops intelligence; client SoR retained | ✓ | ✓ adapters | ✓ integration | ✓ | Pending |
| R7 | Google target architecture mappings (not deployed) | ✓ | n/a | n/a | n/a | Pending |
| R8 | E01–E16 independently operable modules with forms/tables/state | ✓ playbook | ✓ workbench | ✓ | ✓ | Pending |
| R9 | ≥2 tenants with distinct contracts/queues/KB/cases/integrations | ✓ | ✓ fixtures | ✓ isolation | ✓ | Pending |
| R10 | Eight-agent catalog with contracts; deterministic/lexical only | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R11 | Lexical knowledge; abstention; injection defense; no fake generative RAG | ✓ | ✓ | ✓ knowledge | ✓ | Pending |
| R12 | MCP-inspired gateway: allowlist, L4 bind/consume/expire/revoke, idempotency | ✓ | ✓ | ✓ gateway | ✓ | Pending |
| R13 | Tenant isolation at domain command/query boundary | ✓ | ✓ | ✓ isolation | ✓ | Pending (prod IAM/VPC-SC) |
| R14 | Canonical KPIs; resolved≠FCR; CSAT unavailable without surveys | ✓ | ✓ | ✓ kpis | ✓ | Pending |
| R15 | Evaluation lab scenarios + limitations (no fake LLM hallucination rates) | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R16 | PM dossier + Marco 0–7 + pilot parameters as historical proposals | ✓ | n/a | n/a | n/a | Pending |
| R17 | Three sanitized PDF exports with editable sources | ✓ exports | ✓ script | n/a | n/a | n/a |
| R18 | CI includes enterprise suites; private PR; no auto-merge; no cloud deploy | ✓ | ✓ workflow | ✓ | ✓ | n/a |
| R19 | GOV-001…011; evidence SSOT; changelog GOV-CHG-015/016 | ✓ | ✓ | ✓ | n/a | n/a |
| R20 | Failed external sync ≠ silent SoR success (`delivery_failed`) | ✓ | ✓ | ✓ integration | ✓ | Pending |
| R21 | Identity-derived permissions; no role elevation; SoD on L4 | ✓ | ✓ | ✓ gateway/isolation | ✓ | Pending |
| R22 | Snapshot import rejects elevated/incoherent simulated state | ✓ | ✓ | ✓ domain | ✓ | n/a |

**Explicit non-claims:** measured AHT/FCR/CSAT improvements, financial savings, corporate strategy approval, live CCAI/ADK/Apigee deployment, production authentication.

**Browser role/tenant simulation is not production authN/authZ.**

Phase 9.1 acceptance: [`phase91-acceptance.md`](phase91-acceptance.md) · defect matrix: [`phase91-defect-to-test-matrix.md`](phase91-defect-to-test-matrix.md).



---

# Results & Limitations

## What Phase 9 delivers

- Reconstructed July 2026 strategic blueprint (26 sections) with TARGET Google mappings.  
- Full PM, process, architecture, validation, and presentation documentation.  
- Functional synthetic reference laboratory (`src/features/enterprise-operations`) with E01–E16, multi-tenant isolation, L1–L4 governed tool gateway, lexical knowledge, eight deterministic agents, KPI registry, evaluation lab, and Playwright coverage.  
- Phase 9.1 governance acceptance: identity-derived permissions, SHA-256 approval binding, SoD, `delivery_failed` semantics, KPI definition fixes, snapshot hardening (GOV-CHG-016; EVID-EO-019).  
- Evidence register with **Tested** prototype claims and explicit **Not Verified** boundary on business outcomes (EVID-EO-010).

## What is not demonstrated

- Live CCAI, Apigee, ADK, or client CRM/ITSM connectivity.  
- Handle-time, FCR, CSAT, or financial savings as measured production results.  
- Executed 20–50 agent pilot (historical design parameters only).  
- Legal sign-off for workforce analytics or logging.  
- Production authentication/authorization (browser role/tenant simulation only).

## Limitations

| Limitation | Impact |
|------------|--------|
| Synthetic fixtures | Do not validate real client contracts or ACD telemetry |
| TARGET architecture labels | Google products are mappings, not as-built |
| Lexical retrieval | Not generative RAG; not vector search |
| Deterministic agents | Not live Gemini/LLM evaluation; no empirical hallucination rates |
| Sparse Directly Observed | Professional memory sanitized; not a formal multi-site study |

## Future work

Authorized pilot baselines (GAP-EO-001), production privacy review (GAP-EO-002), and optional non-prod GCP mapping validation (GAP-EO-003) — see [`backlog.md`](backlog.md).
