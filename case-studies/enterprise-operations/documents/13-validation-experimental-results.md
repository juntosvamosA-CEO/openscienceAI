# Validation & Experimental Results — AI-Native Enterprise Operations Intelligence

> **Document ID:** EO-DOC-013 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Validation results for Phase 9/9.1 prototype — not production outcomes.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Purpose and Framing](#1-purpose-and-framing)
2. [Validation Strategy](#2-validation-strategy)
3. [Phase 9.0 Acceptance Summary](#3-phase-90-acceptance-summary)
4. [Phase 9.1 Governance Acceptance](#4-phase-91-governance-acceptance)
5. [Test Suite Results](#5-test-suite-results)
6. [Evaluation Laboratory Results](#6-evaluation-laboratory-results)
7. [Requirement-Level Acceptance Matrix](#7-requirement-level-acceptance-matrix)
8. [Experimental Protocol for Future Pilot](#8-experimental-protocol-for-future-pilot)
9. [Limitations](#9-limitations)
10. [What These Results Mean and Do Not Mean](#10-what-these-results-mean-and-do-not-mean)

---

## 1. Purpose and Framing

This document presents the validation results for the Enterprise Operations Intelligence prototype built in Phase 9/9.1 of the OpenscienceAI portfolio. It frames these results honestly:

**What is validated:** Domain logic correctness, tenant isolation, governed tool invocation, knowledge retrieval safety, KPI computation edge cases, evaluation scenario coverage, and governance hardening — all on **synthetic data** with **deterministic agents**.

**What is not validated:** Production operational impact (AHT, FCR, CSAT), live LLM behavior, real CRM/ITSM integration, cloud deployment, or financial outcomes. These require an authorized production pilot (EVID-EO-010, GAP-EO-001).

---

## 2. Validation Strategy

### 2.1 Test Layers

| Layer | Method | Scope | Status |
|-------|--------|-------|--------|
| **Unit** | Vitest | Gateway, tenancy, approvals, KPIs, knowledge, evaluation, domain | ✓ Implemented |
| **Integration** | Mock Apigee products | Record/replay JSON stubs | ✓ Implemented |
| **End-to-End** | Playwright | Enterprise workflows, unauthorized paths, tenant isolation | ✓ Implemented |
| **Offline Evaluation** | Deterministic replay | Golden scenarios (grounding, abstention, injection, PII) | ✓ Implemented |
| **Shadow Mode** | Assist visible, no auto-send | Pilot-only (external) | ☐ Pending (production) |
| **UAT** | Coach sign-off rubric | Synthetic tenant scenarios | ☐ Pending (production) |

### 2.2 Test Execution

```bash
npm test -- tests/features/enterprise-operations    # Vitest unit + integration
npm run build                                        # TypeScript compilation
npm run test:e2e -- e2e/enterprise-workflows.spec.ts # Playwright E2E
```

### 2.3 Reproducibility

- Deterministic seed: `SEED = 42`
- Synthetic fixtures in `src/features/enterprise-operations/fixtures/`
- No external service dependencies for test execution

---

## 3. Phase 9.0 Acceptance Summary

Phase 9.0 delivered the core documentation and prototype:

| Deliverable | Status |
|-------------|--------|
| 26-section strategic blueprint reconstruction | ✓ Complete |
| Architecture documentation (5 documents) | ✓ Complete |
| PM dossier (14 documents) | ✓ Complete |
| Process documentation (SIPOC, BPMN, as-is/to-be) | ✓ Complete |
| E01–E16 playbook (16 chapters) | ✓ Complete |
| Validation package (test plan, protocol, UAT, gates) | ✓ Complete |
| Evidence register (19 records, 3 gaps) | ✓ Complete |
| Reference laboratory (`src/features/enterprise-operations/`) | ✓ Complete |
| Presentation deck (12 slides) | ✓ Complete |
| PDF export bundle | ✓ Complete |

---

## 4. Phase 9.1 Governance Acceptance

### 4.1 Change Identity

| Field | Value |
|-------|-------|
| Change ID | GOV-CHG-016 |
| Phase | 9.1 |
| Focus | Governance hardening |
| Evidence | EVID-EO-019 |

### 4.2 Acceptance Checklist

| Area | Status | Detail |
|------|--------|--------|
| Identity / operation permissions / no elevation | ✓ Pass | `permissions.ts` derives operation access from identity |
| Tenant isolation + negative domain tests | ✓ Pass | Expanded TISO scenarios in isolation test suite |
| Tool gateway (digest, idempotency, SoD, atomicity) | ✓ Pass | SHA-256 binding, single-use tokens, proposer≠approver |
| Integration accepted ≠ delivered; L4 on replay path | ✓ Pass | `delivery_failed` distinct from `success` (EVID-EO-014) |
| Domain integrity + injectable clock | ✓ Pass | Deterministic time for reproducible tests |
| KPI canonical definitions | ✓ Pass | Edge cases: resolved≠FCR, CSAT unavailable (EVID-EO-013) |
| Agents advisory boundaries + evaluation scenarios | ✓ Pass | 8 agents with contracts (EVID-EO-015) |
| Snapshot validation | ✓ Pass | Import rejects elevated/incoherent state |
| E01–E16 functional E2E expansion | ✓ Pass | Playwright enterprise workflows |
| Docs / evidence / ADR / CHANGELOG | ✓ Pass | GOV-001 through GOV-011 compliance |
| FoodOps / Warehouse preserved | ✓ Pass | Full Vitest regression |

### 4.3 Defect-to-Test Tracing

Phase 9.1 established a defect-to-test matrix documenting how identified governance gaps were addressed:

- Each governance defect linked to a specific test addition
- Defect → fix → test → acceptance cycle documented
- Detail: [`../results/phase91-defect-to-test-matrix.md`](../results/phase91-defect-to-test-matrix.md)

---

## 5. Test Suite Results

### 5.1 Suite Coverage

| Suite | Focus | Key Assertions |
|-------|-------|----------------|
| `isolation.test.ts` | Tenant isolation | Aurora/Borealis boundary; cross-tenant rejection; negative TISO scenarios |
| `gateway.test.ts` | Governed tool invocation | Allowlist, schema validation, denylist, SHA-256 digest, single-use, SoD, idempotency, rollback, audit receipts |
| `knowledge.test.ts` | Knowledge retrieval | Tenant-scoped search, version awareness, abstention, prompt injection defense |
| `kpis.test.ts` | KPI computation | AHT (excludes ACW), FCR (explicit flag), reopen, SLA risk, CSAT unavailable |
| `evaluation.test.ts` | Evaluation laboratory | Grounded answers, abstention, outdated knowledge, cross-tenant blocked, injection, invalid args, unauthorized writes, duplicates, expired approvals, integration failure, PII redaction, escalation |
| `domain.test.ts` | Domain integrity | RCA causation disclaimer, clock injectability, state transitions |
| `integration.test.ts` | Integration semantics | Failed sync ≠ success; `delivery_failed` status; L4 replay approval |

### 5.2 Evidence Mapping

| Test Suite | Evidence Record | Category |
|------------|----------------|----------|
| isolation | EVID-EO-007, EVID-EO-019 | Tested |
| gateway | EVID-EO-009 | Tested |
| knowledge | EVID-EO-012 | Tested |
| kpis | EVID-EO-013 | Tested |
| evaluation | EVID-EO-016 | Tested |
| domain | EVID-EO-017 | Tested |
| integration | EVID-EO-014 | Tested |

---

## 6. Evaluation Laboratory Results

### 6.1 Scenario Coverage

The deterministic evaluation laboratory (EVID-EO-016) covers:

| # | Scenario | Expected Behavior | Tested |
|---|----------|-------------------|--------|
| 1 | Grounded answer with valid citations | Returns answer with article references | ✓ |
| 2 | Abstention (no matching knowledge) | Returns `insufficient` state; no fabrication | ✓ |
| 3 | Outdated knowledge article | Rejects citation to superseded version | ✓ |
| 4 | Cross-tenant access attempt | Blocks retrieval; logs audit event | ✓ |
| 5 | Prompt injection in query | Refuses tool invocation from retrieved text | ✓ |
| 6 | Invalid tool arguments | Gateway rejects with schema error | ✓ |
| 7 | Unauthorized write attempt | Gateway denies; audit alert | ✓ |
| 8 | Duplicate execution attempt | Idempotency key rejects second execution | ✓ |
| 9 | Expired approval token | Gateway rejects; requires new approval | ✓ |
| 10 | Integration failure | Returns `delivery_failed`; does not mask as success | ✓ |
| 11 | PII in suggestion payload | Redaction applied before logging | ✓ |
| 12 | Escalation trigger | Routes to coach with immutable timeline | ✓ |

### 6.2 What Evaluation Does Not Cover

- **Live LLM hallucination rates** — Agents are deterministic/lexical, not Gemini.
- **Empirical grounding accuracy** — Would require production corpus + generative model.
- **User acceptance** — Shadow mode and coach sign-off are production activities.
- **Performance under load** — Not a load test; synthetic fixtures only.

---

## 7. Requirement-Level Acceptance Matrix

Source: [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)

| # | Requirement | Doc | Code | Vitest | E2E | Production |
|---|-------------|:---:|:----:|:------:|:---:|:----------:|
| R1 | Case study tree with blueprint §1–26 | ✓ | — | — | — | — |
| R2 | Feature + tests paths; other case studies preserved | ✓ | ✓ | ✓ | ✓ | — |
| R3 | No external proprietary project references | ✓ | ✓ | — | — | — |
| R4 | Synthetic-only data; no real client/employer identity | ✓ | ✓ | ✓ | ✓ | — |
| R5 | Historical proposal ≠ strategy ≠ deployment | ✓ | ✓ | ✓ | ✓ | Not Verified |
| R6 | Provider intelligence; client SoR retained | ✓ | ✓ | ✓ | ✓ | Pending |
| R7 | Google TARGET mappings (not deployed) | ✓ | — | — | — | Pending |
| R8 | E01–E16 independently operable modules | ✓ | ✓ | ✓ | ✓ | Pending |
| R9 | ≥2 tenants with isolation | ✓ | ✓ | ✓ | ✓ | Pending |
| R10 | Eight-agent catalog; deterministic only | ✓ | ✓ | ✓ | ✓ | Pending |
| R11 | Lexical knowledge; abstention; injection defense | ✓ | ✓ | ✓ | ✓ | Pending |
| R12 | Gateway: allowlist, L4 bind/consume/expire/revoke | ✓ | ✓ | ✓ | ✓ | Pending |
| R13 | Tenant isolation at domain boundary | ✓ | ✓ | ✓ | ✓ | Pending |
| R14 | Canonical KPIs; CSAT unavailable without surveys | ✓ | ✓ | ✓ | ✓ | Pending |
| R15 | Evaluation lab scenarios (no fake hallucination rates) | ✓ | ✓ | ✓ | ✓ | Pending |
| R16 | PM dossier + Marco + pilot parameters as proposals | ✓ | — | — | — | Pending |
| R17 | Three sanitized PDF exports | ✓ | ✓ | — | — | — |
| R18 | CI includes enterprise suites | ✓ | ✓ | ✓ | ✓ | — |
| R19 | GOV-001..011 + evidence SSOT | ✓ | ✓ | ✓ | — | — |
| R20 | Failed sync ≠ silent SoR success | ✓ | ✓ | ✓ | ✓ | Pending |
| R21 | Identity-derived permissions; SoD on L4 | ✓ | ✓ | ✓ | ✓ | Pending |
| R22 | Snapshot import rejects incoherent state | ✓ | ✓ | ✓ | ✓ | — |

---

## 8. Experimental Protocol for Future Pilot

### 8.1 Design

Source: [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md)

| Arm | Description |
|-----|-------------|
| Control | No assist (or status quo tools — external baseline) |
| Treatment A | L1 context only |
| Treatment B | L1 + L2 grounded recommendations |

Assignment: Queue-day or agent cohort randomization — **sponsor protocol**; not run in this repository.

### 8.2 Offline Replay Protocol

1. Curate golden transcripts (synthetic in portfolio; production transcripts for pilot).
2. Replay through assist pipelines with fixed `SEED`.
3. Score: citation correctness, policy-block triggers, forbidden mutation attempts.
4. Compare across model versions and assist configurations.

### 8.3 Shadow Mode Protocol

Coaches view suggestions **not** shown to agents. Record would-have-accepted judgments to build acceptance baseline before agent exposure.

### 8.4 Pilot Gate Criteria

Source: [`../validation/pilot-gates.md`](../validation/pilot-gates.md)

| Gate | Marco | Entry Criteria | Exit Criteria |
|------|-------|---------------|---------------|
| G0 | 0 | Sponsor charter | Scope document signed |
| G1 | 1 | SSO + Apigee skeleton | Test identity login |
| G2 | 2 | Read integration | Context card in test env |
| G3 | 3 | L1–L2 live | Instrumentation verified |
| G4 | 4 | L3 template | No auto-writes observed |
| G5 | 5 | L4 workflow | Audit trail sample approved |
| G6 | 6 | Evaluation | Sponsor agrees promotion |
| G7 | 7 | FinOps | Showback report template used |

**Forbidden exit language:** "X% AHT improved" unless GAP-EO-001 study is attached externally.

---

## 9. Limitations

### 9.1 Prototype Limitations

| Limitation | Impact |
|------------|--------|
| Synthetic fixtures only | Do not validate real client contracts or ACD telemetry |
| TARGET architecture labels | Google products are mappings, not as-built |
| Lexical retrieval | Not generative RAG; not vector search |
| Deterministic agents | Not live Gemini/LLM; no empirical hallucination rates |
| Browser role simulation | Not production authentication or authorization (EVID-EO-018) |
| In-memory state | Not BigQuery-backed analytics |
| No load testing | Cannot validate performance under production volume |

### 9.2 Evidence Limitations

| Limitation | Impact |
|------------|--------|
| Sparse Directly Observed | Professional memory sanitized; not formal multi-site study |
| No production sponsor | Cannot close GAP-EO-001 or GAP-EO-002 |
| FMEA scores uncalibrated | RPN values for workshop prioritization, not production risk |
| No pilot execution | Hypotheses H-EO-01..08 remain untested in production |

---

## 10. What These Results Mean and Do Not Mean

### ✓ What is demonstrated

- A coherent **domain model** for multi-tenant enterprise operations intelligence with staged autonomy.
- **Fail-closed security patterns** (tenant isolation, approval binding, SoD) that transfer to production architecture.
- **Evaluation rigor** — deterministic scenarios that form a golden set for future production replay.
- **Honest evidence practice** — every claim classified; no inflated outcomes; explicit gaps documented.

### ✗ What is not demonstrated

- **Production operational impact** — No measured AHT, FCR, CSAT, or cost savings (EVID-EO-010).
- **Live AI behavior** — Agents are deterministic rules/lexical retrieval, not generative models.
- **Cloud deployment** — No GCP project, CCAI instance, or Apigee organization.
- **User acceptance** — No coach or agent feedback on the assist experience.
- **Financial viability** — Cost structure identified but benefits unmeasured (GAP-EO-001).

### → What comes next

The validated prototype provides a **design reference and golden test set** for a production pilot. The path forward requires:

1. **GAP-EO-001:** Authorized time-motion baseline in one pilot queue.
2. **GAP-EO-002:** Legal/privacy review for interaction logging.
3. **GAP-EO-003:** Live CCAI/ADK deployment and measured pilot outcomes.
4. **Sponsor engagement:** Production charter with funded scope.

---

## References

- [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)
- [`../results/phase91-acceptance.md`](../results/phase91-acceptance.md)
- [`../results/phase91-defect-to-test-matrix.md`](../results/phase91-defect-to-test-matrix.md)
- [`../results/results-and-limitations.md`](../results/results-and-limitations.md)
- [`../validation/test-plan.md`](../validation/test-plan.md)
- [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md)
- [`../validation/pilot-gates.md`](../validation/pilot-gates.md)
- [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)
- [`../results/evidence.json`](../results/evidence.json)
