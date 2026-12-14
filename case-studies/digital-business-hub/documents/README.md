# Digital Business Operations Hub — Document Library

> **Document ID:** DBH-DOC-000 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Classification:** Anonymized consulting and solution-design case study (Client Helix).  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Purpose

This directory consolidates professional deliverables for the **Digital Business Operations Hub** engagement within the OpenscienceAI portfolio. Documents are readable on GitHub without running any application.

**Boundary reminder:** This case study documents **solution design and consulting architecture** for anonymized Client Helix. It does **not** claim production deployment, measured time savings, ROI, or verified WooCommerce production stack (EVID-HUB-001–003).

**Authoritative baseline:** **Simplified Workspace-first architecture** (Sheets orchestration, Apps Script, AppSheet, Sites, Sheets-native BI). **Premium proposal** (BigQuery + Looker Studio + expanded cloud footprint) is retained only as a **historical alternative** — excluded from Phase 10 baseline per ADR-HUB-001 and ADR-HUB-004.

---

## Deliverable Index

| # | Document | ID | Description | Status |
|---|----------|----|-------------|--------|
| 01 | [Executive Summary](01-executive-summary.md) | DBH-DOC-001 | Strategic overview for leadership | Complete |
| 02 | [Executive Presentation](02-executive-presentation.md) | DBH-DOC-002 | Twelve-slide narrative | ➜ [`../presentation/`](../presentation/) + [`../exports/`](../exports/) |
| 03 | [Operational Research Report](03-operational-research-report.md) | DBH-DOC-003 | Oct 2026 proposal reconstruction; Simplified vs Premium lineage | Complete |
| 04 | [Project Charter](04-project-charter.md) | DBH-DOC-004 | Scope, objectives, constraints | ➜ [`../project-management/charter.md`](../project-management/charter.md) |
| 05 | [Business Case](05-business-case.md) | DBH-DOC-005 | Economic logic without invented savings | ➜ [`../project-management/business-case.md`](../project-management/business-case.md) |
| 06 | [Feasibility Study](06-feasibility-study.md) | DBH-DOC-006 | Full alternatives A–D analysis; go/no-go structure | Complete |
| 07 | [Architecture Blueprint](07-architecture-blueprint.md) | DBH-DOC-007 | Workspace-first model, SoR, integrations | ➜ [`../architecture/`](../architecture/) |
| 08 | [Implementation Playbook](08-implementation-playbook.md) | DBH-DOC-008 | Eight capability engineering guide | ➜ [`../implementation/playbook/`](../implementation/playbook/) |
| 09 | [Project Management Plan](09-project-management-plan.md) | DBH-DOC-009 | Consolidated PM synthesis | Complete |
| 10 | [Process Engineering Dossier](10-process-engineering-dossier.md) | DBH-DOC-010 | Lean, SIPOC, BPMN, FMEA themes | Complete |
| 11 | [Risk, Security & Compliance Assessment](11-risk-security-compliance-assessment.md) | DBH-DOC-011 | Risk register, privacy, consent, Workspace controls | Complete |
| 12 | [Financial Analysis](12-financial-analysis.md) | DBH-DOC-012 | TCO / sensitivity (no measured ROI) | ➜ [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) |
| 13 | [Validation & Experimental Results](13-validation-experimental-results.md) | DBH-DOC-013 | Phase 10 acceptance framing and limitations | Complete |
| 14 | [References & Methodology Register](14-references-methodology-register.md) | DBH-DOC-014 | Google documentation URLs; methodology catalog | Complete |

---

## Reading Paths by Role

### Executive (Client Helix leadership)
1. **[01 Executive Summary](01-executive-summary.md)** — problem, target state, boundaries
2. **[02 Executive Presentation](02-executive-presentation.md)** — slide deck + exports
3. **[06 Feasibility Study](06-feasibility-study.md)** §§ Recommendation, Economic feasibility
4. **[13 Validation Results](13-validation-experimental-results.md)** — what is and is not proven

### Engineer / Integrator
1. **[07 Architecture Blueprint](07-architecture-blueprint.md)** → [Overview](../architecture/overview.md) → [Data model](../architecture/data-model.md) → [Integrations](../architecture/integrations.md)
2. **[08 Implementation Playbook](08-implementation-playbook.md)** — chapters 1–8
3. **[03 Operational Research Report](03-operational-research-report.md)** — Simplified architecture authority
4. **[14 References](14-references-methodology-register.md)** — quotas, APIs, AppSheet

### Researcher (Open Science)
1. **[03 Operational Research Report](03-operational-research-report.md)** — hypotheses, evidence lineage
2. **[14 References](14-references-methodology-register.md)** — methodology tags and evidence provenance
3. **[../results/evidence.json](../results/evidence.json)** — machine-readable claims
4. **[13 Validation Results](13-validation-experimental-results.md)** — limitations

### Project / Program Manager
1. **[09 Project Management Plan](09-project-management-plan.md)** — phases 0–4, RACI themes, gates
2. **[04 Project Charter](04-project-charter.md)** + **[05 Business Case](05-business-case.md)**
3. **[10 Process Engineering Dossier](10-process-engineering-dossier.md)** — workflow inventory
4. **[11 Risk & Security](11-risk-security-compliance-assessment.md)** — unified risk view

---

## Cross-References

| Resource | Location |
|----------|----------|
| Evidence SSOT | [`../results/evidence.json`](../results/evidence.json) |
| ADRs | [`../adr/`](../adr/) |
| Case study landing | [`../README.md`](../README.md) |
| Portfolio governance | [`../../../docs/governance/governance-framework.md`](../../../docs/governance/governance-framework.md) |

---

## Document Conventions

- **EVID-HUB-NNN** references point to `evidence.json`.
- **Client Helix** is the anonymized engagement label; no real client identity.
- **Pending** marks artifacts not retained in this public repository.
- Unverified discovery figures (sheet counts, hours/week, lead latency) remain qualitative or explicitly labeled estimates (EVID-HUB-001).
- No document asserts measured financial savings or production deployment sign-off.