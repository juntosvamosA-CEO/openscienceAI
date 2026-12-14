# AGENTS.md — Contributor & AI Agent Guidelines

> **Version:** 2.0 — Phase 3 Governance Update (2026-10-29)  
> **Change Reference:** GOV-CHG-003 — Governance Framework Expansion

---

## 1. Project Purpose & Scope

This repository houses the professional engineering, AI, systems architecture, and digital transformation portfolio for **openscienceAI** (*Applied Engineering & Open Research*).

It contains:
- Anonymized, reproducible enterprise case studies grounded in direct professional experience.
- Functional reference prototypes operating exclusively on synthetic data.
- Open Science (NASA OS 101 aligned) evidence registers, methodology guides, and ADRs.
- Zero customer confidential information, proprietary vendor APIs, or identifying details.

**Flagship case studies include:** Hospitality Operations Intelligence, AI-Augmented Warehouse Operations, and AI-Native Enterprise Operations — anonymized applied-engineering case studies with synthetic reference laboratories.

Additional independent case studies may be added when explicitly authorized by the portfolio owner.

---

## 2. Project Identity & Boundary (CRITICAL)

### 2.1 openscienceAI Is an Independent Portfolio

openscienceAI is a standalone engineering and applied-research portfolio documenting real operational investigations, applied engineering methodologies, technical architectures, process improvement, automation, AI, and digital transformation initiatives. Positioning: an independent portfolio of applied engineering, operational research, enterprise architecture, project management and digital transformation. Do not claim external institutional affiliation, accreditation, or NASA endorsement.

### 2.2 Strict Project Scope & External Project Separation

**openscienceAI must remain a completely standalone and independent portfolio.**

AI agents and contributors MUST NEVER:
- Access, import, or integrate source code, architecture, or documentation from unrelated external or proprietary projects.
- Create subprojects for unrelated external SaaS products within this repository.
- Create Git remotes pointing to unrelated external repositories or combine their Git histories.
- Present unrelated external products as OpenscienceAI case studies.

If any unrelated external project references are discovered, they must be flagged for safe, reversible cleanup — not destructive history rewriting — and reported before action.

---

## 3. Integrity and Anonymization Boundaries

When extending or maintaining this project:

- **Never expose client-identifying data:** No real hotel names, corporate entities, employee or guest names, real room numbers, physical addresses, or vendor-specific endpoints.
- **Never commit credentials or tokens:** The public demonstration must run 100% locally on synthetic fixtures with zero paid cloud or database dependencies.
- **Deterministic logic over LLMs:** Never use an LLM for basic arithmetic, financial reconciliation, or simple status filtering.
- **Evidence accuracy:** Every claim must be classified accurately in the Evidence Register using the nine-tier schema in `src/types/evidence.ts`: `Publicly Documented`, `Directly Observed`, `User-Reported`, `Inferred`, `Proposed`, `Implemented in Prototype`, `Tested`, `Measured`, `Not Verified`. `testedInCi` is authoritative for CI coverage; do not treat Markdown indexes as canonical over `evidence.json`. Never present a design or proposal as a verified production deployment.
- **Mark gaps honestly:** Where evidence is unavailable, mark gaps in prose as pending collection and use `Not Verified` (or an explicit gap record) in canonical JSON rather than fabricating results.

---

## 4. Technology Stack & Coding Standards

- **Framework:** React 19 + TypeScript + Vite.
- **Styling:** Tailwind CSS v4 with bespoke engineering aesthetic tokens.
- **Financial & Metric Accuracy:**
  - Always use integer cents for financial calculations to prevent floating-point rounding errors (`lib/currency.ts`).
  - Keep state transitions auditable and deterministic.
- **Testing:** Vitest for unit tests. Run `npm test` before committing changes.
- **Diagrams:** Render architecture diagrams via declarative SVG / Mermaid components.
- **Build:** Run `npm run build` and verify TypeScript compilation before committing.

---

## 5. Open Science Commitment

- Every case study follows the research lifecycle:
  `Problem → Research Question → Evidence → Hypotheses → Architecture Options → Prototype → Validation → Results → Limitations → Future Work`.
- Reproducibility fixtures must define a deterministic seed (e.g. `SEED = 42`) and explicit data contracts.
- Distinguish verified facts from interpretations and unverified assumptions at all times.

---

## 6. Governance Framework (GOV-001 to GOV-011)

Every meaningful change to this repository must respect the following governance rules:

| Rule | Name | Requirement |
|------|------|-------------|
| **GOV-001** | Change Traceability | Every meaningful change must be documented in CHANGELOG.md and linked to a commit or issue. |
| **GOV-002** | Change Justification | Explain *why* the change was necessary — the problem it solves, not just what was done. |
| **GOV-003** | Defined Objective | State what the change is intended to accomplish and how success will be recognized. |
| **GOV-004** | Methodology Identification | Identify the methodology applied (e.g., DMAIC, Lean, ADR) and justify why it was selected over alternatives. |
| **GOV-005** | Evidence-Based Engineering | Support conclusions with relevant observations, references, measurements, or tests — not assumptions. |
| **GOV-006** | Scientific Transparency | Separate facts, observations, hypotheses, proposals, implementations, and verified results explicitly. Never conflate them. |
| **GOV-007** | Open Collaboration | Provide structured contribution workflows (CONTRIBUTING.md, issue templates, PR template). |
| **GOV-008** | Educational Reusability | Make engineering knowledge understandable and reusable. Document methodologies and decisions so others can learn from them. |
| **GOV-009** | Security and Confidentiality | Protect organizational information and intellectual property. Pass `npm test` and security checks. |
| **GOV-010** | Verification and Validation | Document how solutions and changes were verified — tests run, tools used, edge cases checked. |
| **GOV-011** | Operational Immersion and Stakeholder Alignment | Preserve the real-world origins of every project. Clearly distinguish prototype from production. |

Full governance documentation: [`docs/governance/governance-framework.md`](docs/governance/governance-framework.md)

---

## 7. Operational Immersion as a Core Principle

Every real-world case study must describe the actual discovery process:

```
Operational Immersion
→ Direct Field Observation
→ Problem Identification
→ Root Cause Investigation
→ Stakeholder and Management Consultation
→ Requirements Definition
→ Solution Research
→ Architecture and Design
→ Implementation
→ Validation
→ Results and Lessons Learned
```

Each stage must distinguish verified facts from interpretations and unverified assumptions.

Applicable methodologies (Lean Gemba, DMAIC, SIPOC, BPMN, FMEA, Project Charter, ADR) must only be referenced where their actual application can be demonstrated.

---

## 8. Pre-Commit Checklist for AI Agents

Before generating any commit, an AI agent MUST verify:

- [ ] `npm test` passes (all tests green).
- [ ] `npm run build` succeeds with no TypeScript errors.
- [ ] No real client names, addresses, endpoints, or credentials are present.
- [ ] No unrelated external/proprietary project content has been introduced or cross-referenced.
- [ ] CHANGELOG.md updated with entry referencing this change.
- [ ] Evidence Register classifications are accurate (not inflated).
- [ ] GOV-001 through GOV-011 compliance verified.
- [ ] Change is limited to the OpenscienceAI project scope.

---

## 9. File Structure Reference

```
OpenscienceAI/
├── case-studies/                 ← A. Case study documentation + evidence.json
│   ├── hospitality-operations/
│   ├── digital-business-hub/
│   ├── warehouse-operations/
│   ├── enterprise-operations/
│   └── _project-template/
├── docs/                         ← C. Governance, methodology, security, ADR index
│   ├── governance/
│   ├── methodology/
│   ├── decisions/
│   └── security/
├── src/                          ← B. Application source
│   ├── features/hospitality/     ← Hospitality engines, fixtures, types, workbench
│   ├── features/warehouse/       ← Warehouse laboratory (W01–W12)
│   ├── features/enterprise-operations/ ← Enterprise laboratory (E01–E16)
│   ├── sections/                 ← Portfolio page sections
│   ├── components/               ← Shared / portfolio UI
│   ├── content/                  ← Presentation data + evidence catalog loader
│   ├── lib/                      ← Shared utilities (currency, PRNG, evidence validation)
│   └── types/                    ← Shared portfolio types
├── tests/                        ← D. Vitest suites (mirrors features/)
├── .github/                      ← D. CI & contributor workflows
├── AGENTS.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

**Evidence SSOT:** Edit claim text only in `case-studies/<id>/results/evidence.json` (or `docs/governance/portfolio-evidence.json` for portfolio-level IDs). Do not duplicate claim prose in Markdown or TypeScript.
