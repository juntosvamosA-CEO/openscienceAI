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
