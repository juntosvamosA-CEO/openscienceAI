# Enterprise Operations Intelligence — Document Library

> **Document ID:** EO-DOC-000 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Independent applied-research portfolio documentation.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Purpose

This directory consolidates the professional deliverables for the **AI-Native Enterprise Operations Intelligence** case study within the OpenscienceAI portfolio. Each document is designed to be **independently understandable on GitHub** without running the application.

**Boundary reminder:** This case study reconstructs a July 2026 independent strategic proposal and builds a synthetic reference laboratory. It does **not** represent an approved corporate strategy, a live Google Cloud deployment, or measured production outcomes (EVID-EO-010).

---

## Deliverable Index

| # | Document | ID | Description | Status |
|---|----------|----|-------------|--------|
| 01 | [Executive Summary](01-executive-summary.md) | EO-DOC-001 | One-page strategic overview for leadership audiences | Complete |
| 02 | Strategic & Technical Blueprint | EO-DOC-002 | 26-section strategic proposal reconstruction | ➜ [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) |
| 03 | [Operational Research Report](03-operational-research-report.md) | EO-DOC-003 | Historical July 2026 proposal vs Phase 9 portfolio laboratory; hypotheses; evidence | Complete |
| 04 | Architecture Documentation | EO-DOC-004 | Layered reference model, Google TARGET mapping, tenant isolation, autonomy, data model | ➜ [`../architecture/`](../architecture/) |
| 05 | Implementation Playbook (E01–E16) | EO-DOC-005 | Module-by-module engineering guide for the synthetic laboratory | ➜ [`../implementation/playbook/`](../implementation/playbook/) |
| 06 | [Feasibility Study](06-feasibility-study.md) | EO-DOC-006 | Technical, economic, operational feasibility; alternatives; org readiness; go/no-go | Complete |
| 07 | Process Engineering | EO-DOC-007 | SIPOC, as-is/to-be, BPMN for governed assist delivery | ➜ [`../processes/`](../processes/) |
| 08 | Governance & Responsible AI | EO-DOC-008 | AI principles, workforce posture, prohibited patterns | ➜ [`../governance/responsible-ai.md`](../governance/responsible-ai.md) |
| 09 | [Project Management Plan](09-project-management-plan.md) | EO-DOC-009 | Consolidated PM view: charter, WBS, RACI, risk, Marco roadmap | Complete |
| 10 | [Process Engineering Dossier](10-process-engineering-dossier.md) | EO-DOC-010 | Methodology application: DMAIC, Lean Gemba, SIPOC, BPMN, FMEA synthesis | Complete |
| 11 | [Risk, Security & Compliance Assessment](11-risk-security-compliance-assessment.md) | EO-DOC-011 | Unified risk register, FMEA, security/privacy, responsible AI, SoD/L4 themes | Complete |
| 12 | Presentation Deck | EO-DOC-012 | 12-slide executive narrative | ➜ [`../presentation/`](../presentation/) |
| 13 | [Validation & Experimental Results](13-validation-experimental-results.md) | EO-DOC-013 | Phase 9/9.1 acceptance framing, test results, limitations | Complete |
| 14 | [References & Methodology Register](14-references-methodology-register.md) | EO-DOC-014 | Full bibliography, methodology catalog, evidence classification guide | Complete |

---

## Reading Paths by Role

### Executive / Operations VP
1. **[01 Executive Summary](01-executive-summary.md)** — strategic thesis and portfolio boundary
2. **[06 Feasibility Study](06-feasibility-study.md)** — go/no-go framing and cost drivers
3. **[Presentation Deck](../presentation/)** — 12-slide narrative
4. **[Results & Limitations](../results/results-and-limitations.md)** — honest scope of what is demonstrated

### Enterprise Architect / Solution Architect
1. **[03 Operational Research Report](03-operational-research-report.md)** — problem framing and hypothesis structure
2. **[Architecture Overview](../architecture/overview.md)** → **[Google Reference](../architecture/google-reference.md)** → **[Tenant Isolation](../architecture/tenant-isolation.md)**
3. **[06 Feasibility Study](06-feasibility-study.md)** §§ Technical Feasibility, Integration Complexity
4. **[11 Risk & Security Assessment](11-risk-security-compliance-assessment.md)** — security themes and L4 governance

### Project / Program Manager
1. **[09 Project Management Plan](09-project-management-plan.md)** — charter, WBS, RACI, Marco roadmap
2. **[10 Process Engineering Dossier](10-process-engineering-dossier.md)** — methodology justification
3. **PM source files:** [`../project-management/`](../project-management/) (charter, risk register, business case, FinOps, etc.)
4. **[13 Validation Results](13-validation-experimental-results.md)** — acceptance matrices

### Engineer / Developer
1. **[Implementation Playbook](../implementation/playbook/)** — E01–E16 chapter-by-chapter
2. **Application code:** [`../../../src/features/enterprise-operations/`](../../../src/features/enterprise-operations/)
3. **[13 Validation Results](13-validation-experimental-results.md)** — test coverage and defect-to-test tracing
4. **[14 References](14-references-methodology-register.md)** — technology and methodology sources

### Security / Compliance Reviewer
1. **[11 Risk, Security & Compliance](11-risk-security-compliance-assessment.md)** — single-document view
2. **[Responsible AI](../governance/responsible-ai.md)** — workforce posture
3. **[Security & Privacy](../project-management/security-privacy.md)** — TARGET controls and privacy themes

---

## Cross-References

| Resource | Location |
|----------|----------|
| Evidence SSOT | [`../results/evidence.json`](../results/evidence.json) |
| PDF exports | [`../exports/`](../exports/) |
| Application source | [`../../../src/features/enterprise-operations/`](../../../src/features/enterprise-operations/) |
| Test suites | `tests/features/enterprise-operations/` |
| Case study landing page | [`../README.md`](../README.md) |
| Portfolio governance | [`../../../docs/governance/governance-framework.md`](../../../docs/governance/governance-framework.md) |

---

## Document Conventions

- **EVID-EO-NNN** references point to the evidence SSOT in `evidence.json`.
- **TARGET** labels indicate Google Cloud product mappings that are design targets only — not deployed.
- **PROPOSED** means design intent from the July 2026 blueprint; not production-verified.
- Synthetic tenants **Client Aurora** (`TEN-AURORA`) and **Client Borealis** (`TEN-BOREALIS`) are used throughout; no real client or employer identity is exposed.
- No document in this library asserts measured AHT, CSAT, FCR, ROI, or financial savings (EVID-EO-010).
