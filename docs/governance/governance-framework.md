# Governance Framework

**Document ID:** GOV-DOC-001  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## 1. Purpose

This governance framework defines the principles, rules, and processes that govern all changes, contributions, and publications within the OpenscienceAI portfolio. It ensures traceability, scientific integrity, anonymization compliance, and reproducibility across all portfolio artefacts.

---

## 2. Governance Rules (GOV-001 to GOV-011)

### GOV-001 — Change Traceability

**Principle:** Every meaningful change must be documented and traceable.

**Requirements:**
- All changes must be recorded in `CHANGELOG.md` with a structured change record.
- Each change record must include: change ID, author, date, objective, methodology, affected files, and tests performed.
- Changes must be linked to a Git commit SHA and/or GitHub issue number.
- Historical records reconstructed after implementation must be explicitly identified as `[Retrospective]`.

**Rationale:** Without traceability, the portfolio cannot demonstrate the evolution of technical thinking or support external audit.

---

### GOV-002 — Change Justification

**Principle:** Every change must explain why it was necessary.

**Requirements:**
- Describe the problem, gap, or risk that motivated the change.
- Distinguish between: fixing a defect, implementing a feature, improving documentation, or enforcing compliance.
- Do not record only *what* changed — record *why* it was necessary.

**Rationale:** Justification enables reviewers to assess whether the change was appropriate and whether alternatives were considered.

---

### GOV-003 — Defined Objective

**Principle:** Every change must state its intended objective.

**Requirements:**
- Define the specific outcome the change aims to produce.
- State measurable success criteria where applicable.
- Do not conflate the objective with the implementation method.

**Rationale:** Clear objectives enable post-implementation validation that the objective was actually achieved.

---

### GOV-004 — Methodology Identification

**Principle:** The methodology applied to a problem must be identified and justified.

**Requirements:**
- Name the methodology (e.g., DMAIC, Lean Gemba, ADR, BPMN, SIPOC).
- Explain why this methodology was chosen over alternatives.
- Provide sufficient documentation of its application (not just its name).
- Only reference methodologies where their actual application can be demonstrated.

**Rationale:** Identifying methodologies enables knowledge transfer, replicability, and credibility.

---

### GOV-005 — Evidence-Based Engineering

**Principle:** Claims and decisions must be supported by evidence.

**Requirements:**
- Every architectural decision must reference supporting evidence.
- Evidence must be classified using the canonical nine-tier schema in `src/types/evidence.ts` (also indexed in `docs/governance/evidence-register.md`).
- `testedInCi` on each record is authoritative for whether automated CI verifies the claim; category alone does not imply CI coverage.
- Never present a hypothesis or proposal as a tested or observed result.
- Numerical claims (savings, error rates, performance metrics) require a verified measurement source.
- Do not silently reclassify evidence; record rationale when classifications or claim wording change.

**Evidence Classification Definitions (canonical):**

| Classification | Meaning |
|---------------|---------|
| `Publicly Documented` | Supported by published vendor/platform documentation. |
| `Directly Observed` | Personally witnessed in the operational environment by the portfolio owner. |
| `User-Reported` | Stated by operators/stakeholders; not independently measured by the author. |
| `Inferred` | Logical interpretation of observations or reports; not a direct measurement. |
| `Proposed` | Architectural design or hypothesis; not yet implemented or verified. |
| `Implemented in Prototype` | Built into the reference prototype; may or may not have automated CI coverage (`testedInCi` is authoritative). |
| `Tested` | Verified by automated tests (typically Vitest/Playwright) that run in CI or documented local suites. |
| `Measured` | Quantified with retained measurement protocol/results (production or authorized pilot). |
| `Not Verified` | Explicitly disclaimed / anti-claim; not to be treated as demonstrated. |

> **Prose note:** Narrative gaps may still say “Pending.” Canonical JSON uses `Not Verified` and/or explicit gap IDs (`EVID-GAP-*`) rather than a separate `Pending` category.

---

### GOV-006 — Scientific Transparency

**Principle:** Facts, observations, hypotheses, proposals, implementations, and verified results must always be kept separate.

**Requirements:**
- Use explicit section headings or labels to distinguish epistemic categories.
- Do not use language that implies certainty for unverified claims.
- Clearly mark the implementation maturity of every component (Architectural Design / Prototype / Production).
- Distinguish between the professional operational initiative and the independent reference prototype.

**Rationale:** Conflating maturity levels misleads employers, clients, and collaborators.

---

### GOV-007 — Open Collaboration

**Principle:** The portfolio must support structured external contributions.

**Requirements:**
- Maintain `CONTRIBUTING.md` with clear process and governance requirements.
- Provide GitHub issue templates for bug reports, feature requests, and research proposals.
- Maintain a pull request template requiring governance compliance.
- Changes must go through code review before merging to `main`.

---

### GOV-008 — Educational Reusability

**Principle:** Engineering knowledge must be understandable and reusable by others.

**Requirements:**
- Document the reasoning behind architectural decisions in ADRs.
- Methodology guides must explain the process, not just the outcome.
- Code comments must explain non-obvious decisions.
- Case studies must be structured so that a professional unfamiliar with the project can understand the context, approach, and lessons learned.

---

### GOV-009 — Security and Confidentiality

**Principle:** Organizational information and intellectual property must be protected.

**Requirements:**
- No real client identifiers, API endpoints, credentials, or confidential data may be committed.
- All demonstration data must be synthetic and generated deterministically.
- `npm audit` must report no high or critical vulnerabilities before publication.
- `npm test` and `npm run build` must pass before every commit to `main`.
- The `.gitignore` must exclude `node_modules/`, `dist/`, `.env`, and any secrets.
- Git history must be reviewed before public release.

---

### GOV-010 — Verification and Validation

**Principle:** Every change must document how it was verified.

**Requirements:**
- Specify: tests run, tools used, edge cases exercised.
- For business logic changes: provide Vitest unit test coverage.
- For documentation changes: record peer review performed.
- For security-related changes: document the verification method explicitly.
- Verification must be re-run after any subsequent modification.

---

### GOV-011 — Operational Immersion and Stakeholder Alignment

**Principle:** The real-world origins of every project must be preserved and clearly communicated.

**Requirements:**
- Distinguish between: (a) the professional operational initiative, (b) the management consultation, and (c) the independent public reference prototype.
- Do not inflate the maturity or scope of the professional initiative.
- Clearly state where the operational initiative currently stands (e.g., early implementation phase, management interest, multi-property discussions).
- Never claim production deployment without verified evidence.

---

## 3. Governance Process

### 3.1 For All Changes

1. Identify the change type (feature, fix, documentation, governance, security).
2. Verify GOV-001 to GOV-011 compliance.
3. Run `npm test` and `npm run build`.
4. Update `CHANGELOG.md`.
5. Submit via GitHub pull request using the PR template.
6. Await review and approval.

### 3.2 For New Case Studies

1. Obtain explicit authorization from the portfolio owner.
2. Complete full anonymization review.
3. Follow the open-science research lifecycle (see `docs/methodology/operational-discovery.md`).
4. Populate the evidence register with classified evidence.
5. Include an architecture decision record for significant technical decisions.

### 3.3 For Security-Related Changes

1. Review `SECURITY.md`.
2. Perform pre-publication checklist.
3. Review Git history for sensitive data before any public release.
4. Never push to a public remote without explicit authorization.

---

## 4. Governance Document Inventory

| Document | Path | Purpose |
|----------|------|---------|
| Governance Framework | `docs/governance/governance-framework.md` | This document |
| Change Management Policy | `docs/governance/change-management-policy.md` | Change tracking process |
| Methodology Register | `docs/governance/methodology-register.md` | Methodologies employed |
| Evidence Register | `docs/governance/evidence-register.md` | Master evidence index |
| Decision Log | `docs/governance/decision-log.md` | Portfolio-level decisions |
| Operational Discovery | `docs/methodology/operational-discovery.md` | Discovery methodology |
| Validation Framework | `docs/methodology/validation-framework.md` | Verification methodology |
| Agent Guidelines | `AGENTS.md` | AI agent compliance rules |
| Security Policy | `SECURITY.md` | Security and confidentiality |
| Contribution Guide | `CONTRIBUTING.md` | Contributor process |

