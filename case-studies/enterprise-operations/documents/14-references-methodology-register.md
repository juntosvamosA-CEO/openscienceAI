# References & Methodology Register — AI-Native Enterprise Operations Intelligence

> **Document ID:** EO-DOC-014 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Bibliography, methodology catalog, and evidence classification guide.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Google Cloud Product References](#1-google-cloud-product-references)
2. [Architecture and Integration Patterns](#2-architecture-and-integration-patterns)
3. [AI and Agent Frameworks](#3-ai-and-agent-frameworks)
4. [Process Engineering Methodologies](#4-process-engineering-methodologies)
5. [Project Management Standards](#5-project-management-standards)
6. [Security and Compliance References](#6-security-and-compliance-references)
7. [Open Science and Research Methodology](#7-open-science-and-research-methodology)
8. [Methodology Register](#8-methodology-register)
9. [Evidence Classification Guide](#9-evidence-classification-guide)
10. [Portfolio Artifact Index](#10-portfolio-artifact-index)

---

## 1. Google Cloud Product References

All Google Cloud products referenced in this case study are **TARGET architecture mappings** — not deployed components (EVID-EO-005).

| Product | Reference | Portfolio Usage |
|---------|-----------|----------------|
| CCAI Platform | [Google Cloud CCAI](https://cloud.google.com/contact-center/docs) | TARGET: contact center shell (E01, E04) |
| Agent Assist | [Agent Assist docs](https://cloud.google.com/contact-center/agent-assist/docs) | TARGET: real-time suggestion streaming |
| Gemini | [Gemini API](https://cloud.google.com/vertex-ai/generative-ai/docs) | TARGET: grounded generation (E04, E05) |
| Agent Development Kit (ADK) | [ADK docs](https://cloud.google.com/vertex-ai/agent-builder/docs) | TARGET: custom agent orchestration (E12) |
| Cloud Run | [Cloud Run docs](https://cloud.google.com/run/docs) | TARGET: gateway + ADK runtime |
| Apigee | [Apigee docs](https://cloud.google.com/apigee/docs) | TARGET: API product governance (E11) |
| Application Integration | [Application Integration docs](https://cloud.google.com/application-integration/docs) | TARGET: connector orchestration (E11) |
| BigQuery | [BigQuery docs](https://cloud.google.com/bigquery/docs) | TARGET: analytics warehouse (E10, E13, E15) |
| Looker | [Looker docs](https://cloud.google.com/looker/docs) | TARGET: executive dashboards (E10) |
| Cloud Identity | [Cloud Identity docs](https://cloud.google.com/identity/docs) | TARGET: workforce SSO (E02) |
| VPC Service Controls | [VPC-SC docs](https://cloud.google.com/vpc-service-controls/docs) | TARGET: perimeter security (E16) |
| Sensitive Data Protection | [SDP docs](https://cloud.google.com/sensitive-data-protection/docs) | TARGET: PII classification/redaction |
| Cloud Storage | [Cloud Storage docs](https://cloud.google.com/storage/docs) | TARGET: corpus storage |
| Pub/Sub | [Pub/Sub docs](https://cloud.google.com/pubsub/docs) | TARGET: event streaming |
| Secret Manager | [Secret Manager docs](https://cloud.google.com/secret-manager/docs) | TARGET: credential rotation |
| IAP | [Identity-Aware Proxy docs](https://cloud.google.com/iap/docs) | TARGET: admin console access |

---

## 2. Architecture and Integration Patterns

| Pattern | Reference | Application |
|---------|-----------|-------------|
| API Product Management | Apigee API Product pattern | Per-client integration governance (E11) |
| Event-Driven Architecture | Cloud-native event patterns | Operational event fabric (E06, E15) |
| Microservices (Cloud Run) | Twelve-factor app methodology | Gateway and agent services |
| Multi-Tenant Isolation | BigQuery row-level security + VPC-SC | Aurora/Borealis data separation |
| MCP (Model Context Protocol) | [Anthropic MCP](https://modelcontextprotocol.io/) | Inspiration for governed tool gateway (E12); MCP is not treated as a security boundary |
| Scale-to-Zero | Cloud Run cold-start patterns | Lab/pilot cost optimization |

---

## 3. AI and Agent Frameworks

| Framework | Reference | Application |
|-----------|-----------|-------------|
| Autonomy Ladder (L1–L4) | Custom framework (July 2026 blueprint §14) | Staged agent capability governance |
| Grounded Generation | Gemini grounding patterns | Citation-required suggestions (E05) |
| Retrieval-Augmented Generation (RAG) | General RAG pattern literature | TARGET: production knowledge retrieval |
| Deterministic Evaluation | Offline replay with golden sets | Portfolio evaluation lab (E13) |
| Agent Contracts | Declarative agent capability specifications | Eight-agent catalog with contracts (EVID-EO-015) |

**Portfolio distinction:** The prototype uses **lexical keyword retrieval** and **deterministic rule-based agents** — not live generative RAG or LLM agents. This is an intentional design choice for reproducibility and honesty about what is demonstrated.

---

## 4. Process Engineering Methodologies

| Methodology | Description | Application in Case Study | Artifact |
|-------------|-------------|---------------------------|----------|
| **Operational Immersion / Lean Gemba** | Direct field observation of work processes | Problem identification from professional experience | EVID-EO-001, EVID-EO-002 |
| **SIPOC** | Supplier–Input–Process–Output–Customer mapping | Pilot queue boundary definition | [`../processes/sipoc.md`](../processes/sipoc.md) |
| **As-Is / To-Be** | Current state vs target state comparison | Gap identification for Marco phasing | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) |
| **BPMN** | Business Process Model and Notation | Governed assist interaction flow with decision gates | [`../processes/bpmn.md`](../processes/bpmn.md) |
| **FMEA** | Failure Mode and Effects Analysis | Risk prioritization with RPN scoring | [`../project-management/fmea.md`](../project-management/fmea.md) |
| **DMAIC** | Define–Measure–Analyze–Improve–Control | Framework alignment for continuous improvement | [`documents/10-process-engineering-dossier.md`](10-process-engineering-dossier.md) |
| **Value Stream Mapping** | End-to-end process flow with waste identification | Referenced as future tool for multi-queue scale-out | Not applied (SIPOC sufficient for single-queue pilot) |

---

## 5. Project Management Standards

| Standard/Method | Application | Artifact |
|-----------------|-------------|----------|
| **Project Charter** | Scope, objectives, constraints, stakeholders | [`../project-management/charter.md`](../project-management/charter.md) |
| **WBS** | Work breakdown structure for portfolio phases | [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md) |
| **RACI** | Responsibility assignment matrix | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) |
| **Risk Register** | Risk identification, assessment, mitigation | [`../project-management/risk-register.md`](../project-management/risk-register.md) |
| **Requirements Traceability** | Requirement → module → verification mapping | [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) |
| **Marco Phased Gates** | Custom phase-gate system aligned to autonomy levels | [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §19 |
| **ADR** | Architecture Decision Record for technology choices | [`../architecture/google-reference.md`](../architecture/google-reference.md) |
| **Change Management** | Adoption waves, rollback mechanisms, champion model | [`../project-management/change-adoption.md`](../project-management/change-adoption.md) |

---

## 6. Security and Compliance References

| Topic | Reference | Application |
|-------|-----------|-------------|
| Zero Trust Architecture | NIST SP 800-207 | Verify explicitly; least privilege; assume breach |
| OWASP Top 10 for LLMs | [OWASP LLM Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications/) | Prompt injection defense, retrieval safety |
| Separation of Duties | SOX / internal control frameworks | L4 proposer ≠ approver enforcement |
| Data Minimization | GDPR Article 5(1)(c) principle | Operational event payload design |
| Responsible AI | Google AI Principles; internal responsible AI practices | [`../governance/responsible-ai.md`](../governance/responsible-ai.md) |

---

## 7. Open Science and Research Methodology

| Framework | Application |
|-----------|-------------|
| **NASA Open Science 101** | Research lifecycle structure; reproducibility; evidence classification |
| **OpenscienceAI Research Lifecycle** | Problem → RQ → Evidence → Hypotheses → Architecture → Prototype → Validation → Results → Limitations → Future Work |
| **GOV-001..011** | Portfolio governance framework | [`../../../docs/governance/governance-framework.md`](../../../docs/governance/governance-framework.md) |
| **Evidence Register** | Machine-readable claim classification | [`../results/evidence.json`](../results/evidence.json) |
| **Deterministic Reproducibility** | Fixed seed (`SEED = 42`); synthetic fixtures; no cloud dependency for public demo |

---

## 8. Methodology Register

This register catalogs every methodology referenced in the case study with its application status:

| ID | Methodology | Applied | Where Demonstrated | Status |
|----|-------------|---------|-------------------|--------|
| M-01 | Operational Immersion / Lean Gemba | ✓ | Problem identification from field observation | Demonstrated (EVID-EO-001, EVID-EO-002) |
| M-02 | SIPOC | ✓ | Pilot queue boundary | Documented |
| M-03 | As-Is / To-Be | ✓ | Current vs target state | Documented |
| M-04 | BPMN | ✓ | Governed assist flow | Documented |
| M-05 | FMEA | ✓ | Risk prioritization (8 failure modes) | Documented |
| M-06 | DMAIC (alignment) | Partial | Framework structure; Measure phase pending | Documented (Measure = GAP-EO-001) |
| M-07 | Project Charter / WBS | ✓ | Scope and work decomposition | Documented |
| M-08 | ADR | ✓ | Technology selection rationale | Documented |
| M-09 | Marco Phased Gates | ✓ | Staged capability rollout (0–7) | Documented (not executed) |
| M-10 | RACI | ✓ | Stakeholder responsibility assignment | Documented |
| M-11 | Deterministic Evaluation | ✓ | Golden scenario replay | Implemented and Tested |
| M-12 | Evidence Register | ✓ | Claim classification and anti-inflation | Implemented |
| M-13 | Hypothesis-Driven Research | ✓ | 8 formal hypotheses with falsification criteria | Documented |

---

## 9. Evidence Classification Guide

### 9.1 Category Definitions

| Category | Definition | Usage Rule |
|----------|-----------|------------|
| **Directly Observed** | First-hand professional field observation, anonymized | Use sparingly; must be from actual professional experience |
| **User-Reported** | Information reported by practitioners/supervisors | No numeric rates unless formally measured |
| **Proposed** | Design intent or strategic argument | Label as proposal; never present as implemented |
| **Inferred** | Logical interpretation from multiple observations | Distinguish from verified fact |
| **Implemented in Prototype** | Built in synthetic laboratory code | Must have corresponding source artifact |
| **Tested** | Vitest or Playwright verified in CI | Must have corresponding test artifact with `testedInCi: true` |
| **Not Verified** | Explicitly unestablished in this repository | Use to prevent inflated claims |

### 9.2 Anti-Inflation Rules

1. **Never** present a Proposed design as a Tested implementation.
2. **Never** present synthetic test results as production operational outcomes.
3. **Never** claim measured AHT, FCR, CSAT, or ROI without corresponding study data.
4. **Never** present TARGET architecture mappings as deployed infrastructure.
5. **Always** mark information gaps as Pending rather than fabricating.

### 9.3 Evidence Register Statistics

| Category | Count |
|----------|-------|
| Directly Observed | 1 |
| User-Reported | 1 |
| Proposed | 5 |
| Inferred | 1 |
| Implemented in Prototype | 2 |
| Tested | 8 |
| Not Verified | 1 |
| **Total** | **19** |
| Gaps | 3 |

---

## 10. Portfolio Artifact Index

### 10.1 Document Library

| # | Document | Path |
|---|----------|------|
| 01 | Executive Summary | [`documents/01-executive-summary.md`](01-executive-summary.md) |
| 02 | Strategic Blueprint | [`research/strategic-blueprint.md`](../research/strategic-blueprint.md) |
| 03 | Operational Research Report | [`documents/03-operational-research-report.md`](03-operational-research-report.md) |
| 04 | Architecture Documentation | [`architecture/`](../architecture/) |
| 05 | Implementation Playbook | [`implementation/playbook/`](../implementation/playbook/) |
| 06 | Feasibility Study | [`documents/06-feasibility-study.md`](06-feasibility-study.md) |
| 07 | Process Engineering | [`processes/`](../processes/) |
| 08 | Responsible AI | [`governance/responsible-ai.md`](../governance/responsible-ai.md) |
| 09 | Project Management Plan | [`documents/09-project-management-plan.md`](09-project-management-plan.md) |
| 10 | Process Engineering Dossier | [`documents/10-process-engineering-dossier.md`](10-process-engineering-dossier.md) |
| 11 | Risk, Security & Compliance | [`documents/11-risk-security-compliance-assessment.md`](11-risk-security-compliance-assessment.md) |
| 12 | Presentation Deck | [`presentation/`](../presentation/) |
| 13 | Validation & Results | [`documents/13-validation-experimental-results.md`](13-validation-experimental-results.md) |
| 14 | References & Methodology | This document |

### 10.2 Key Source Artifacts

| Artifact | Path |
|----------|------|
| Evidence SSOT | [`results/evidence.json`](../results/evidence.json) |
| Module manifest | [`data/module-manifest.json`](../data/module-manifest.json) |
| Application source | `src/features/enterprise-operations/` |
| Test suites | `tests/features/enterprise-operations/` |
| E2E tests | `e2e/enterprise-workflows.spec.ts` |
| PDF exports | [`exports/`](../exports/) |

### 10.3 External Reference Disclaimer

All external product documentation URLs reference publicly available vendor documentation as of 2025–2026. URLs may change; references are provided for context, not as endorsements or contractual citations. Google Cloud product names appear as **TARGET architecture mappings** only.
