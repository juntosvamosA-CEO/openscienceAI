# openscienceAI

**Applied Engineering & Open Research**

An independent portfolio of applied engineering, operational research, enterprise architecture, project management and digital transformation — documented as anonymized case studies with reproducible synthetic reference laboratories.

This GitHub repository is the **primary portfolio experience**. Interactive workbenches and executable prototypes are **supporting evidence** only. A recruiter, CTO, project manager, researcher, or client evaluator should be able to understand every flagship project by reading GitHub — without running software or visiting an external website.

**Boundary:** openscienceAI is a standalone portfolio. Unrelated proprietary products are out of scope ([`AGENTS.md`](AGENTS.md) §2.2). The repository remains **private** until the owner authorizes a visibility change. Path-scoped licenses apply to CLEARED materials only ([`LICENSING.md`](LICENSING.md)); Phase 12/12.1 package: [`docs/publication/phase-12/`](docs/publication/phase-12/) — verdict **NOT READY** for public release.

---

## Professional positioning

| Dimension | Focus |
|-----------|--------|
| Domains | Hospitality / F&B operations · Automated fulfillment · Multi-tenant enterprise operations · SME Workspace digital hubs |
| Disciplines | Operational immersion · Business analysis · Solution architecture · Project management · Deterministic engineering · Governed AI assistance |
| Scientific posture | NASA Open Science 101–aligned lifecycle; FAIR evidence registers; explicit fact / hypothesis / prototype / Pending separation |
| Non-claims | No client identities · No forged approvals · No measured production ROI presented as fact · Prototypes ≠ production deployments |

*(Application of open-science documentation practices; not affiliated with, sponsored by, or endorsed by NASA. No external institutional accreditation is claimed.)*

Identity guidelines: [`docs/publication/phase-12/05-professional-identity-guidelines.md`](docs/publication/phase-12/05-professional-identity-guidelines.md).

---

## Research objectives

1. Reconstruct real operational problems from **direct immersion**, without disclosing employers, facilities, guests, or vendor tenants.
2. Separate **observed facts**, **reported information**, **hypotheses**, **synthetic experiments**, **proposed targets**, and **verified prototype results**.
3. Publish professional engineering and PM artifacts (charters, feasibility, blueprints, financial sensitivity, validation reports) that stand alone on GitHub.
4. Maintain executable synthetic laboratories that **test** domain logic under deterministic seeds — never as substitutes for field measurement.

Governance: [`docs/governance/governance-framework.md`](docs/governance/governance-framework.md) (GOV-001 … GOV-011).  
Methodology: [`docs/methodology/`](docs/methodology/).  
Evidence policy: [`docs/governance/evidence-register.md`](docs/governance/evidence-register.md).

---

## Selected engineering projects

| Project | Research focus | Document library | Reference laboratory |
|---------|----------------|------------------|----------------------|
| **Hospitality Operations Intelligence** | Night audit, PMS/POS reconciliation, breakfast planning friction | [`case-studies/hospitality-operations/`](case-studies/hospitality-operations/) | `src/features/hospitality/` |
| **FoodOps 365** (working title; proposed public label **F&B Operations Intelligence** — rename withheld pending naming residual-risk acceptance) | F&B perform→record→detect→assign→resolve loop; Microsoft target mapping | [`case-studies/hospitality-operations/foodops/`](case-studies/hospitality-operations/foodops/) · [`documents/`](case-studies/hospitality-operations/foodops/documents/) | `#foodops` workbench |
| **AI-Augmented Warehouse Operations** | Stow/pick asymmetry, slotting feasibility, synthetic policy simulation | [`case-studies/warehouse-operations/`](case-studies/warehouse-operations/) · [`documents/`](case-studies/warehouse-operations/documents/) | `#warehouse` W01–W12 |
| **AI-Native Enterprise Operations** | Multi-tenant ops intelligence; L1–L4 autonomy; integration gateway | [`case-studies/enterprise-operations/`](case-studies/enterprise-operations/) · [`documents/`](case-studies/enterprise-operations/documents/) | `#enterprise` E01–E16 |
| **Digital Business Operations Hub** | Workspace-first consulting design for made-to-order e-commerce (Client Helix) | [`case-studies/digital-business-hub/`](case-studies/digital-business-hub/) · [`documents/`](case-studies/digital-business-hub/documents/) | Local TS reference logic (`src/features/digital-business-hub/`) — no large React workbench |
| **Project template** | Reusable scaffold | [`case-studies/_project-template/`](case-studies/_project-template/) | — |

All hospitality, warehouse, and enterprise materials are **anonymized**. Synthetic tenants and fixtures do not reproduce real properties, warehouses, or BPO clients.

**Documentation completeness:** current 01–14 libraries are present for FoodOps, Warehouse, Enterprise, and Digital Business Hub. Historical Phase 9.2 baseline matrix (pre-remediation): [`docs/audits/phase92-documentation-gap-matrix.md`](docs/audits/phase92-documentation-gap-matrix.md). Phase 11 pre-publication audit: [`docs/audit/phase-11/`](docs/audit/phase-11/). Phase 12 identity/licensing/publication preparation: [`docs/publication/phase-12/`](docs/publication/phase-12/) — verdict **NOT READY**.

---

## Operational immersion

Every flagship follows the same discovery spine (where historically applied or reconstructed with epistemic labels):

```
Operational Immersion → Field Observation → Problem Identification
→ Root Cause Investigation → Stakeholder Consultation → Requirements
→ Solution Research → Architecture → Implementation → Validation
→ Results & Limitations
```

| Case | Immersion framing | Classification |
|------|-------------------|----------------|
| Hospitality / FoodOps | European hotel & serviced-apartment operations (2026 Q3–Q4) | Direct participation; qualitative observations; no formal time-motion study retained |
| Warehouse | Highly automated European e-commerce fulfillment (August 2026) | Sanitized field reconstruction; systems of record not accessed |
| Enterprise | Strategic proposal (July 2026) + portfolio laboratory | Conceptual proposal **not** corporate-approved strategy |
| Digital Business Hub | October 2026 Workspace proposal reconstruction | Consulting design; discovery workshop proposed not completed; synthetic validation only |

Detail: [`docs/methodology/operational-discovery.md`](docs/methodology/operational-discovery.md).

---

## Business analysis

Each flagship publishes (or indexes) independently readable:

- Problem framing and value hypotheses (**not** verified savings)
- Business case structure and decision gates
- Technical / economic / operational **feasibility** with go/no-go criteria
- Illustrative CAPEX / OPEX / TCO / sensitivity bands — **synthetic unless marked otherwise**

Start at each case study’s `documents/` library (deliverables 05, 06, 12).

---

## Project management

Artifacts include project charters, WBS / roadmaps, stakeholder RACI, risk registers, FMEA, control plans, requirements traceability, and unified project management plans.

Approvals and budget authority in real organizations are **Pending** unless an evidence item explicitly records otherwise — this portfolio does not forge signatures.

---

## Solution architecture

| Case | Blueprint entry points |
|------|------------------------|
| Hospitality | [`architecture/reference-architecture.md`](case-studies/hospitality-operations/architecture/reference-architecture.md) |
| FoodOps | [`foodops/architecture/`](case-studies/hospitality-operations/foodops/architecture/) · Microsoft mapping (target) |
| Warehouse | [`research/field-blueprint.md`](case-studies/warehouse-operations/research/field-blueprint.md) · [`architecture/`](case-studies/warehouse-operations/architecture/) |
| Enterprise | [`research/strategic-blueprint.md`](case-studies/enterprise-operations/research/strategic-blueprint.md) · [`architecture/`](case-studies/enterprise-operations/architecture/) |
| Digital Business Hub | [`architecture/overview.md`](case-studies/digital-business-hub/architecture/overview.md) · [`architecture/`](case-studies/digital-business-hub/architecture/) · Workspace-first baseline |

Architecture Decision Records: [`docs/decisions/`](docs/decisions/).  
Security / STRIDE: [`docs/security/threat-model.md`](docs/security/threat-model.md).

---

## Engineering methodologies

| Practice | Role |
|----------|------|
| Open Science lifecycle | Problem → evidence → hypotheses → architecture → prototype → validation → limitations |
| Deterministic domain logic | Integer-cent money; seedable PRNG (`SEED = 42`); no LLM arithmetic for financial totals |
| Evidence taxonomy | Claims classified in `results/evidence.json` (edit claim text **only** there) |
| Governed autonomy | Human-in-the-loop caps (e.g., warehouse ≤ L3; enterprise L4 requires explicit approval) |
| ADRs | Decision rationale preserved with trade-offs |

Portfolio methodology register: [`docs/governance/methodology-register.md`](docs/governance/methodology-register.md).  
Per-case registers: each flagship `documents/14-references-methodology-register.md`.

---

## Document library

### How to read without running code

1. Open a case study README (landing page).  
2. Follow the role path (Executive / Engineer / Researcher / Project Manager).  
3. Read Markdown deliverables under `documents/` (canonical).  
4. Optionally open sanitized PDFs under `exports/`.  
5. Use `results/evidence.json` + evidence registers for claim status — not marketing prose.

### Professional deliverables (per flagship)

1. Executive Summary  
2. Executive Presentation  
3. Operational Research Report  
4. Project Charter  
5. Business Case  
6. Technical, Economic & Operational Feasibility Study  
7. Strategic / Technical Architecture Blueprint  
8. Implementation Playbook  
9. Project Management Plan  
10. Process Engineering Dossier  
11. Risk, Security & Compliance Assessment  
12. Financial Analysis & Sensitivity Model  
13. Validation & Experimental Results Report  
14. References & Methodology Register  

### Sanitized PDF exports

| Case | Export folder | Regenerate |
|------|---------------|------------|
| FoodOps | [`foodops/exports/`](case-studies/hospitality-operations/foodops/exports/) | `npm run export:foodops-pdfs` |
| Warehouse | [`warehouse-operations/exports/`](case-studies/warehouse-operations/exports/) | `npm run export:warehouse-pdfs` |
| Enterprise | [`enterprise-operations/exports/`](case-studies/enterprise-operations/exports/) | `npm run export:enterprise-pdfs` |
| Digital Business Hub | [`digital-business-hub/exports/`](case-studies/digital-business-hub/exports/) | `npm run export:hub-pdfs` |

---

## Research findings and limitations

| Finding class | Where documented | Rule |
|---------------|------------------|------|
| Prototype / Tested behavior | Validation reports, Vitest, Playwright | May be stated as verified **in synthetic lab** |
| Field observations | Research reports (qualitative) | No invented error rates or time studies |
| Economic scenarios | Financial sensitivity models | **Illustrative / synthetic** — not achieved results |
| Production connectors, DPIA, signed charters, live ROI | Evidence + backlog | Remain **Pending** |

Honest limitations are a feature of this portfolio, not a gap to paper over.

---

## Portfolio navigation

| Area | Path |
|------|------|
| Case studies | [`case-studies/`](case-studies/) |
| Phase 11 pre-publication audit | [`docs/audit/phase-11/`](docs/audit/phase-11/) |
| Phase 9.2 documentation audit (historical baseline) | [`docs/audits/phase92-documentation-gap-matrix.md`](docs/audits/phase92-documentation-gap-matrix.md) |
| Governance | [`docs/governance/`](docs/governance/) |
| Methodology | [`docs/methodology/`](docs/methodology/) |
| Security | [`docs/security/`](docs/security/) |
| ADRs | [`docs/decisions/`](docs/decisions/) |
| Application source (supporting) | [`src/`](src/) |
| Tests (supporting) | [`tests/`](tests/), [`e2e/`](e2e/) |
| Contributor guide | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Agent rules | [`AGENTS.md`](AGENTS.md) |
| Changelog | [`CHANGELOG.md`](CHANGELOG.md) |
| Security policy | [`SECURITY.md`](SECURITY.md) |

---

## Supporting reference laboratories (secondary)

Executable prototypes exist so reviewers can **reproduce** deterministic domain behavior. They are not required to evaluate the engineering narrative.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Vitest · Playwright  

**Prerequisites:** Node.js 20+ (LTS), npm 9+

```bash
npm ci
npm test
npm run typecheck
npm run build
npm run lint
npm run dev          # optional local UI
npm run test:e2e     # optional browser workflows
```

Versioning: [`docs/governance/versioning-policy.md`](docs/governance/versioning-policy.md). Package version tracks [`CHANGELOG.md`](CHANGELOG.md).

---

## Confidentiality, contribution & license

- No client-identifying data, credentials, or unrelated proprietary project content.
- Contributions must satisfy GOV-001 … GOV-011 and anonymization rules in [`CONTRIBUTING.md`](CONTRIBUTING.md).
- License / visibility: **private-publication–oriented** until the owner explicitly changes them.
- Do **not** deploy demonstrators publicly without owner approval.
