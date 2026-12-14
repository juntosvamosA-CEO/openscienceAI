# Contributing to openscienceAI

Thank you for your interest in contributing to this engineering and applied-research portfolio (**Applied Engineering & Open Research**).

This project applies rigorous governance principles (GOV-001 to GOV-011) to every contribution. Please read this document before opening issues, submitting pull requests, or proposing new case studies.

**Collaboration policy:** provenance, licensing eligibility, contribution classes, and the DCO sign-off request — [`docs/publication/phase-12/07-contribution-policy.md`](docs/publication/phase-12/07-contribution-policy.md). DCO sign-off is requested. It is not a blocking CI check.

---

## Table of Contents

1. [Project Scope](#1-project-scope)
2. [Governance Requirements](#2-governance-requirements)
3. [Getting Started](#3-getting-started)
4. [Opening Issues](#4-opening-issues)
5. [Pull Request Process](#5-pull-request-process)
6. [Case Study Standards](#6-case-study-standards)
7. [Anonymization Requirements](#7-anonymization-requirements)
8. [Code Standards](#8-code-standards)
9. [Testing Requirements](#9-testing-requirements)
10. [Code of Conduct](#10-code-of-conduct)

---

## 1. Project Scope

openscienceAI is a professional engineering and applied-research portfolio documenting:
- Real operational investigations.
- Applied engineering methodologies.
- Technical architectures and process improvement.
- Automation, AI, and digital transformation initiatives.

**Out of scope:** Any content from unrelated external or proprietary projects must not be mixed into this repository. See `AGENTS.md §2.2` for the project boundary policy.

---

## 2. Governance Requirements

Every contribution must comply with the GOV-001 to GOV-011 framework documented in [`docs/governance/governance-framework.md`](docs/governance/governance-framework.md):

| Rule | Requirement |
|------|-------------|
| GOV-001 | Document every meaningful change in `CHANGELOG.md`. |
| GOV-002 | Explain *why* the change is necessary. |
| GOV-003 | State the intended objective and success criteria. |
| GOV-004 | Identify the methodology applied and justify its selection. |
| GOV-005 | Support conclusions with evidence: tests, observations, references. |
| GOV-006 | Separate facts, observations, hypotheses, implementations, and verified results. |
| GOV-007 | Use structured issue and PR workflows. |
| GOV-008 | Make changes understandable and educationally reusable. |
| GOV-009 | Protect confidential information; pass all security checks. |
| GOV-010 | Document how changes were verified (tests run, tools used). |
| GOV-011 | Preserve real-world origins; distinguish prototype from production. |

---

## 3. Getting Started

### Prerequisites

- Node.js 20+ (see `labs/package.json` `engines`; CI uses Node 20 LTS)
- npm 9+

### Local Setup

```bash
git clone https://github.com/<owner>/openscienceAI.git
cd openscienceAI/labs
npm ci          # Reproducible install from package-lock.json
npm test        # All tests must pass
npm run build   # Build must succeed
npm run dev     # Start local development server
```

### Verify Before You Start

```bash
cd labs
npm test           # Re-run for current totals (do not rely on hardcoded counts)
npm run typecheck  # tsc -b across project references
npm run build      # Production bundle must succeed
```

Versioning policy: [`docs/governance/versioning-policy.md`](docs/governance/versioning-policy.md).

---

## 4. Opening Issues

Use the appropriate issue template:

- 🐛 **Bug Report** — For defects in the reference prototype or documentation.
- 💡 **Feature Request** — For proposed enhancements aligned to project scope.
- 🔬 **Research Proposal** — For proposing new case studies following the open-science lifecycle.

All issues must state:
1. The **problem** being addressed.
2. **Why** this matters to the portfolio's objectives.
3. **Evidence** supporting the problem statement (observation, test failure, reference).

---

## 5. Pull Request Process

1. **Fork** the repository and create a branch from `main`.
2. Branch naming convention: `feat/short-description`, `fix/short-description`, `docs/short-description`.
3. **Run tests and build before opening a PR:**
   ```bash
   npm test && npm run build
   ```
4. Fill in the **pull request template** completely. Incomplete PRs will be closed.
5. Ensure CHANGELOG.md is updated.
6. PRs require at least one review before merging to `main`.
7. Declare provenance and licensing eligibility of submitted material (independently authored / third-party / employment-derived / consulting-derived / unknown). Unknown eligibility is treated as pending under the fail-closed publication policy.
8. Proposed DCO sign-off (`Signed-off-by`) is prepared for owner review; see [`docs/publication/phase-12/prepared/DCO.txt`](docs/publication/phase-12/prepared/DCO.txt). Do not submit EMP/CON material as if CLEARED.

### PR Template Requirements

The PR template requires:
- Problem statement and motivation (GOV-002).
- Objective (GOV-003).
- Methodology used (GOV-004).
- Evidence for the approach (GOV-005).
- Test results (GOV-010).
- Anonymization verification (GOV-009).
- CHANGELOG.md update (GOV-001).

---

## 6. Case Study Standards

New case studies must follow the template in [`case-studies/_project-template/README.md`](case-studies/_project-template/README.md), including mandatory vs conditional sections.

Research lifecycle:

```
Problem → Research Question → Evidence → Hypotheses →
Architecture Options → Prototype → Validation → Results →
Limitations → Future Work
```

Each stage must:
- Distinguish verified facts from interpretations.
- Use appropriate evidence classifications:
  - `Directly Observed` — Personally witnessed in the field.
  - `Implemented in Prototype` — Implemented and tested in the reference prototype.
  - `Tested` — Verified by automated tests in CI.
  - `Proposed` — Architectural or theoretical; not yet implemented.

**Evidence SSOT:** Put claim text only in `case-studies/<id>/results/evidence.json`. Keep `evidence-register.md` as an ID index. The UI loads JSON via `src/content/evidenceCatalog.ts`.

Do not invent interviews, approvals, observations, numerical results, or technical implementations. If evidence is unavailable, mark it as `Pending`. Do not create empty folders merely to match the template.

---

## 7. Anonymization Requirements

All case study content must be strictly anonymized:

- No real hotel names, corporate entities, employee names, or guest names.
- No real room numbers, physical addresses, or internal API endpoints.
- No proprietary vendor-specific configurations.
- No live transaction data or operational exports.
- All demonstration data must be synthetic and deterministic (PRNG Seed: 42).

---

## 8. Code Standards

- **Language:** TypeScript strict mode.
- **Framework:** React 19 + Vite.
- **Styling:** Tailwind CSS v4 — no inline styles.
- **Financial math:** Integer-cent arithmetic only via `lib/currency.ts`. Never use floating-point for money.
- **Feature modules:** Domain logic (e.g. hospitality) lives under `src/features/<domain>/`; shared portfolio UI stays in `src/components/` and `src/sections/`.
- **State:** Deterministic and auditable. No non-deterministic side effects in business logic.
- **No external API calls** at runtime. All data must be synthetic or static.
- **No LLM calls** for arithmetic, reconciliation, or filtering logic.
- **Out of scope:** Do not import, commit, or reference unrelated external/proprietary projects.

---

## 9. Testing Requirements

- Every business logic change requires a corresponding Vitest unit test.
- Test files live in `tests/` mirroring features (e.g. `tests/features/hospitality/`).
- All tests must pass before any PR is merged:

```bash
npm test
```

- New test files should use descriptive test names explaining the scenario and expected behavior.
- Edge cases (zero values, boundary conditions, cancellations) must be explicitly tested.

---

## 10. Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).

By contributing, you agree to uphold these standards and report unacceptable behavior to the project maintainer.

