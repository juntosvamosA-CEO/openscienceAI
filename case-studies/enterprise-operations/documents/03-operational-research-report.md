# Operational Research Report — Enterprise Operations Intelligence

> **Document ID:** EO-DOC-003 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Applied research documentation — historical proposal reconstruction + portfolio laboratory.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Research Context and Lineage](#1-research-context-and-lineage)
2. [The July 2026 Historical Strategic Proposal](#2-the-july-2026-historical-strategic-proposal)
3. [Phase 9 Portfolio Laboratory Reconstruction](#3-phase-9-portfolio-laboratory-reconstruction)
4. [Distinguishing Historical Proposal from Portfolio Implementation](#4-distinguishing-historical-proposal-from-portfolio-implementation)
5. [Problem Domain Analysis](#5-problem-domain-analysis)
6. [Research Questions and Hypotheses](#6-research-questions-and-hypotheses)
7. [Evidence Framework](#7-evidence-framework)
8. [Methodology Application](#8-methodology-application)
9. [Key Findings from Prototype Validation](#9-key-findings-from-prototype-validation)
10. [Limitations and Open Questions](#10-limitations-and-open-questions)

---

## 1. Research Context and Lineage

This report documents two distinct but related bodies of work:

| Body of Work | Period | Nature | Authority |
|--------------|--------|--------|-----------|
| **July 2026 Strategic Blueprint** | July 2026 | Independent conceptual proposal for AI-native enterprise operations | Personal strategic proposal; **not** approved corporate strategy |
| **Phase 9 Portfolio Laboratory** | Sep–Dec 2026 | Synthetic reference implementation within OpenscienceAI | Open-science applied-research portfolio |

The relationship is **reconstruction, not continuation**: Phase 9 faithfully documents the July 2026 proposal's arguments and design choices, then independently builds a synthetic reference laboratory to explore those arguments with reproducible engineering. The portfolio does not inherit corporate authority, production deployment status, or measured outcomes from the historical proposal.

**Anonymization:** Synthetic tenants Client Aurora (`TEN-AURORA`) and Client Borealis (`TEN-BOREALIS`) illustrate multi-tenant boundaries. No employers, real BPO clients, or proprietary endpoints are named anywhere in this repository.

---

## 2. The July 2026 Historical Strategic Proposal

### 2.1 Origin and Classification

The July 2026 blueprint was an independent strategic proposal — a conceptual document authored from professional experience in multi-client enterprise operations environments. It was:

- **Not** a formally commissioned consulting engagement.
- **Not** an approved corporate strategy document.
- **Not** backed by a funded program or pilot execution.

It **was** a structured argument that an operational intelligence layer, mapped to Google Cloud contact-center and agent-building patterns, could address systemic friction in multi-client operations delivery.

### 2.2 Core Arguments (26 Sections)

The blueprint's 26 sections are reconstructed in [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md). The essential arguments:

1. **Provider-owned intelligence layer** — The provider operates cross-client operational intelligence; clients retain authoritative transactional records (CRM, ITSM, ERP). The gap is not another database; it is a governed layer that participates *during* interactions, not only in post-hoc reporting (EVID-EO-004).

2. **Staged autonomy (L1–L4)** — Assist-first posture: L1 Assist → L2 Recommend → L3 Prepare → L4 Execute with approval. Levels above L4 (unsupervised execute) were explicitly excluded from pilot scope (EVID-EO-003).

3. **Governed tool invocation** — MCP-inspired gateway pattern with allowlist, tenant/role checks, single-use approval tokens, and audit receipts. No silent writes to client systems of record.

4. **Target Google Cloud mapping** — CCAI Platform, Agent Assist, Gemini, ADK, Apigee, Application Integration, BigQuery, Looker, Cloud Identity, VPC-SC, Sensitive Data Protection — as design targets, not deployed components (EVID-EO-005).

5. **Narrow pilot design** — One operation, one queue, one language, one knowledge domain, one integration path, ~20–50 agents, 6–8 weeks (EVID-EO-006).

6. **Marco 0–7 phased roadmap** — Progressive capability rollout from charter through identity, context integration, assist, prepare, approve, evaluation, and hardening (EVID-EO-011).

### 2.3 Historical Design Choices (Locked)

The following design choices were established in the July 2026 framing and are **not retroactively modified** by the portfolio:

| Choice | Rationale |
|--------|-----------|
| Intelligence layer ownership by provider | Clients should not operate provider-wide model routing |
| Assist-first, execute-last | Governance risk of unsupervised generative messaging |
| Single integration pilot | Prove one read + one write path before connector proliferation |
| Knowledge domain isolation | One corpus per pilot queue; no cross-client retrieval |
| Human-in-the-loop for tool calls | Gateway pattern with dual-control for high-risk tools |
| Evaluation before scale | Offline replay + shadow mode before widening agent population |

Full detail: [`../research/historical-design-choices.md`](../research/historical-design-choices.md).

---

## 3. Phase 9 Portfolio Laboratory Reconstruction

### 3.1 Objectives

Phase 9 translates the July 2026 arguments into a **reproducible engineering laboratory** within the OpenscienceAI portfolio:

| Objective | Deliverable | Status |
|-----------|-------------|--------|
| Reconstruct 26-section blueprint | `research/strategic-blueprint.md` | Complete |
| Document target Google architecture | `architecture/google-reference.md` | Complete |
| Define E01–E16 module playbook | 16 chapters + manifest | Complete |
| Build synthetic reference laboratory | `src/features/enterprise-operations/` | Implemented in Prototype / Tested |
| Establish evidence register | `results/evidence.json` (19 records, 3 gaps) | Complete |
| Professional documentation library | `documents/` (14 deliverables) | Complete (Phase 9.2) |

### 3.2 What Phase 9 Adds Beyond the Historical Proposal

| Capability | Historical Proposal | Phase 9 Portfolio |
|------------|--------------------|--------------------|
| Synthetic tenants | Abstract multi-client pattern | Aurora + Borealis with fixtures, isolation tests |
| Domain engines | Conceptual module descriptions | E01–E16 implemented with state, forms, tables |
| Governed gateway | Architecture diagram | SHA-256-bound approvals, SoD, idempotency, audit receipts (EVID-EO-009) |
| Knowledge retrieval | Corpus architecture sketch | Lexical retrieval with abstention, injection defense (EVID-EO-012) |
| Canonical KPIs | Metric names in blueprint | 13 KPI definitions with edge-case semantics (EVID-EO-013) |
| Evaluation laboratory | Offline replay concept | 12+ deterministic scenarios (EVID-EO-016) |
| Automated tests | None | Vitest + Playwright suites |

### 3.3 Phase 9.1 Governance Acceptance

Phase 9.1 (GOV-CHG-016) corrected governance gaps identified during prototype review:

- Identity-derived operation permissions (no arbitrary role elevation)
- Expanded negative tenant-isolation domain tests
- Snapshot import validation for identity/role/relationship/hash integrity
- Defect-to-test acceptance for governance defects

Detail: [`../results/phase91-acceptance.md`](../results/phase91-acceptance.md), EVID-EO-019.

---

## 4. Distinguishing Historical Proposal from Portfolio Implementation

This distinction is **critical for intellectual honesty** and governs how evidence is classified:

| Dimension | July 2026 Blueprint | OpenscienceAI Phase 9 |
|-----------|--------------------|-----------------------|
| Authority | Personal strategic proposal | Open-science portfolio |
| Tenants | Abstract BPO pattern | `TEN-AURORA`, `TEN-BOREALIS` synthetic fixtures |
| Google Cloud | Target mapping | Diagrams labeled TARGET; no live GCP project |
| Client systems | CRM/ITSM/ERP remain client-owned | Simulated event stubs in fixtures |
| Autonomy | L1–L4 with approval | Portfolio caps unsupervised execute; L4 gated |
| Pilot scope | Design parameters | **Not executed** in this repository |
| Roadmap | Marco 0–7 | Documented; not a program plan with dates |
| Metrics | No committed AHT/FCR/CSAT | Sensitivity **models** without baseline measurements |
| Evidence | Professional observations | `evidence.json`; Directly Observed used sparingly |

**Key rule:** The portfolio never presents the historical proposal as an approved or deployed production system. Claims are classified at their actual verification level (see §7 below).

---

## 5. Problem Domain Analysis

### 5.1 Operational Friction Themes

Themes identified from July 2026 framing and professional experience (interpretive, not statistically measured):

| # | Theme | Manifestation | Why SoR Alone Lags |
|---|-------|---------------|---------------------|
| 1 | Tab archaeology | Agent copies account IDs across four tabs | Each system optimized for its domain, not the moment of interaction |
| 2 | Policy version uncertainty | Agents unsure which client addendum applies | Knowledge not bound to queue + language + client policy version |
| 3 | Draft-but-don't-send risk | Generative tools suggesting ungrounded customer text | Point solutions without shared governance |
| 4 | Escalation re-narration | L2 rebuilds story instead of inheriting timeline | Event history not normalized across integrations |
| 5 | Integration brittleness | Ad-hoc scripts per client | No governed API product pattern |

### 5.2 Systems-of-Record Landscape

The operating model assumes:

- **Client retains:** Master data policy, contractual SLAs, SoR configuration, authoritative financial and identity records.
- **Provider owns:** Assist UX, retrieval indices, integration adapters, audit of intelligence actions.
- **Shared boundary:** Integration contracts (read APIs, write-with-approval APIs) governed through Apigee-style API products (TARGET).

---

## 6. Research Questions and Hypotheses

### 6.1 Research Questions

| RQ | Question | Phase 9 Exploration |
|----|----------|---------------------|
| RQ-1 | Can a provider-owned intelligence layer reduce context fragmentation without displacing client SoR authority? | Architecture model + E04/E11 integration stubs |
| RQ-2 | Does staged autonomy (L1–L4) provide sufficient governance for tool invocation in multi-client operations? | Gateway + approval lifecycle (E12/E14) |
| RQ-3 | Can tenant isolation be enforced at the domain level in a shared-platform model? | Aurora/Borealis negative tests |
| RQ-4 | Is deterministic evaluation (without live LLMs) sufficient to validate assist behaviors? | Evaluation laboratory (E13) |

### 6.2 Hypotheses

Eight formal hypotheses are defined in [`../research/hypotheses.md`](../research/hypotheses.md):

| ID | Hypothesis | Status | Falsification Criterion |
|----|-----------|--------|------------------------|
| H-EO-01 | Unified context card reduces swivel-chair time | Proposed | No significant reduction in navigation events vs control |
| H-EO-02 | Grounded retrieval lowers policy version errors | Proposed | Equal or higher policy-error rate vs baseline |
| H-EO-03 | L3 prepare improves data quality without auto-write risk | Proposed | Higher rework from invalid prepared payloads |
| H-EO-04 | Approval-gated L4 is auditable and coach-trusted | Proposed | Approvers bypass workflow or audit gaps appear |
| H-EO-05 | Tenant isolation prevents cross-client retrieval bleed | Proposed (critical) | Any cross-tenant artifact in evaluation harness |
| H-EO-06 | Shadow evaluation predicts offline replay rankings | Proposed | Rank inversion between offline and shadow |
| H-EO-07 | Integration product pattern scales faster than bespoke scripts | Inferred | Equal or lower delivery velocity |
| H-EO-08 | FinOps visibility changes model routing decisions | Proposed | Stakeholders ignore telemetry |

**Key distinction:** These hypotheses define **what must be measured** in a future authorized pilot — they do not assert measured outcomes.

---

## 7. Evidence Framework

### 7.1 Classification System

| Category | Meaning in This Case Study | Count |
|----------|---------------------------|-------|
| Directly Observed | Anonymized professional field observations | 1 |
| User-Reported | Supervisor/trainer dialogue (no numeric rates) | 1 |
| Proposed | Design intent from July 2026 blueprint | 5 |
| Inferred | Logical interpretation of risk/AI themes | 1 |
| Implemented in Prototype | Built in synthetic laboratory | 2 |
| Tested | Vitest/Playwright verified in CI | 8 |
| Not Verified | Explicitly unestablished outcomes | 1 |

### 7.2 Anti-Inflation Boundary

**EVID-EO-010** establishes the explicit boundary: *"Measured handle-time improvement, first-contact resolution deltas, customer satisfaction scores, financial savings, and production deployment sign-off are not established in this repository."*

This boundary governs all documents in this library. No sensitivity model, cost framework, or business case in this portfolio presents fabricated outcomes.

### 7.3 Evidence Gaps

| Gap | Description | Priority | Owner |
|-----|-------------|----------|-------|
| GAP-EO-001 | Authorized time-motion baseline for multi-system reconciliation | P1 | Future pilot sponsor |
| GAP-EO-002 | Legal/privacy review for interaction logging and workforce analytics | P1 | Legal / privacy (production) |
| GAP-EO-003 | Live CCAI/Agent Assist/ADK deployment and measured pilot outcomes | P2 | Production program (Pending) |

---

## 8. Methodology Application

### 8.1 Research Lifecycle

This case study follows the OpenscienceAI research lifecycle:

```
Problem → Research Question → Evidence → Hypotheses →
Architecture Options → Prototype → Validation → Results →
Limitations → Future Work
```

### 8.2 Applied Methodologies

| Methodology | Application | Artifact |
|-------------|-------------|----------|
| Operational Immersion / Lean Gemba | Problem identification from direct field observation | EVID-EO-001, EVID-EO-002 |
| SIPOC | Pilot queue supplier–input–process–output–customer mapping | [`../processes/sipoc.md`](../processes/sipoc.md) |
| As-Is / To-Be | Current vs target operational state | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) |
| BPMN | Governed assist interaction flow | [`../processes/bpmn.md`](../processes/bpmn.md) |
| FMEA | Failure mode prioritization (RPN scoring) | [`../project-management/fmea.md`](../project-management/fmea.md) |
| ADR (Architecture Decision Record) | Technology selection rationale | [`../architecture/google-reference.md`](../architecture/google-reference.md) |
| Project Charter / WBS | Scope and work breakdown | [`../project-management/charter.md`](../project-management/charter.md) |
| Marco Phased Roadmap | Staged capability rollout | [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §19 |

### 8.3 Methodology Justification

| Why This Methodology | Over Alternative |
|---------------------|-----------------|
| SIPOC for pilot scoping | Lightweight vs full value-stream map for single-queue pilot |
| FMEA for risk prioritization | Quantifiable RPN vs narrative risk register alone |
| Marco phased gates | Explicit autonomy ceiling per phase vs big-bang deployment |
| ADR for tech choices | Structured rationale with alternatives vs undocumented defaults |

---

## 9. Key Findings from Prototype Validation

### 9.1 What the Prototype Demonstrates

| Finding | Evidence | Classification |
|---------|----------|----------------|
| Multi-tenant isolation enforced at domain command/query boundary | EVID-EO-007, EVID-EO-019 | Tested |
| E01–E16 modules implement operational interfaces and state transitions | EVID-EO-008 | Implemented in Prototype |
| Gateway enforces allowlist, L4 approval binding, SoD, idempotency, rollback | EVID-EO-009 | Tested |
| Knowledge retrieval is tenant-scoped, version-aware, abstains without evidence | EVID-EO-012 | Tested |
| Canonical KPI registry with edge-case semantics (resolved≠FCR, CSAT unavailable) | EVID-EO-013 | Tested |
| Failed external sync distinct from successful SoR delivery | EVID-EO-014 | Tested |
| Eight deterministic agents with declared contracts | EVID-EO-015 | Tested |
| Evaluation lab covers grounding, abstention, injection, PII, escalation | EVID-EO-016 | Tested |
| RCA reports include causation disclaimer | EVID-EO-017 | Tested |

### 9.2 What the Prototype Does Not Demonstrate

- Generative RAG or vector search (retrieval is lexical / keyword).
- Live LLM agent behavior or empirical hallucination rates.
- Production authentication / authorization (browser simulation only).
- Measured operational improvements (AHT, FCR, CSAT, cost savings).
- Client CRM/ITSM connectivity or real integration latency.

---

## 10. Limitations and Open Questions

### 10.1 Limitations

| Limitation | Impact |
|------------|--------|
| Synthetic fixtures only | Do not validate real client contracts or ACD telemetry |
| TARGET architecture labels | Google products are mappings, not as-built |
| Lexical retrieval | Not generative RAG; not vector search |
| Deterministic agents | Not live Gemini/LLM; no empirical hallucination rates |
| Sparse Directly Observed evidence | Professional memory sanitized; not formal multi-site study |
| No production sponsor | Cannot close GAP-EO-001 or GAP-EO-002 within portfolio |

### 10.2 Open Research Questions

1. **Empirical assist impact:** Does unified context measurably reduce handle time, or does the benefit manifest differently (quality, consistency, training velocity)?
2. **Approval fatigue:** At what L4 volume does approval quality degrade, and what UX mitigations are effective?
3. **Cross-client knowledge sharing:** Under what contractual and technical conditions can anonymized operational patterns benefit multiple tenants safely?
4. **Evaluation transfer:** Do offline golden-set rankings reliably predict live shadow-mode outcomes?

---

## References

- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) — 26-section blueprint
- [`../research/historical-design-choices.md`](../research/historical-design-choices.md) — historical vs portfolio separation
- [`../research/hypotheses.md`](../research/hypotheses.md) — formal hypotheses
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT
- [`../results/results-and-limitations.md`](../results/results-and-limitations.md) — results summary
- [`../results/phase91-acceptance.md`](../results/phase91-acceptance.md) — Phase 9.1 acceptance
