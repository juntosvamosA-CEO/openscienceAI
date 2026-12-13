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
