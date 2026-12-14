# Open Collaboration Policy — Phase 12 Preparation

**Document ID:** PUB-COLLAB-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Status:** Prepared for owner review (repository remains private; external collaboration not yet opened)

Supplements root [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Preserves **GOV-001 through GOV-011**.

---

## Contribution classes in scope

| Class | Examples | Notes |
|-------|----------|-------|
| Research proposals | New case-study proposals via issue template | Must follow open-science lifecycle |
| Documentation improvements | Clarity, methodology, link fixes | No confidential inserts |
| Reproduction studies | Independent reproduction of synthetic experiments | Report seed, commands, results |
| Bug reports | Defects in reference laboratories or docs | Include evidence |
| Engineering contributions | Deterministic code, tests, scripts | Path-class outbound license when CLEARED |
| Evidence corrections | Classification fixes, gap records | Edit SSOT `evidence.json` only for claim text |

---

## Provenance & licensing eligibility declaration (required)

Every contribution must declare:

1. **Origin** of the submitted material (independently authored / third-party / employment-derived / consulting-derived).  
2. **Licensing eligibility** under the path-class architecture (Apache-2.0 software / CC-BY-4.0 docs / CC0-1.0 synthetic data) **or** an explicit statement that eligibility is unknown.  
3. Confirmation that the contribution does **not** introduce client-identifying data, secrets, or unrelated proprietary project content (`AGENTS.md` §2.2).  
4. Confirmation that EMP/CON material is identified and not silently submitted as CLEARED.

Unknown eligibility → maintainer treats as **PENDING** / reject-for-rewrite under fail-closed policy.

---

## Proposed Developer Certificate of Origin (DCO) workflow

**Status:** Proposed for owner review — **not activated** as a mandatory CI gate in Phase 12.

1. Contributors sign-off each commit: `Signed-off-by: Name <email>` attesting to the DCO 1.1 text in [`prepared/DCO.txt`](prepared/DCO.txt).  
2. Optional later CI check: verify sign-off on PR commits.  
3. Alternative CLA remains available if owner prefers; do not run both without decision.  
4. DCO does **not** replace artifact-level publication-rights review for EMP/CON content.

### Proposed inbound license mapping

| Path class | Inbound license expectation |
|------------|-----------------------------|
| Software (`src/`, `tests/`, `e2e/`, `scripts/`) | Apache-2.0 (when outbound applied) |
| Documentation | CC-BY-4.0 (when outbound applied) |
| Synthetic datasets | CC0-1.0 (when outbound applied) |
| Uncleared paths | Contributions discouraged until rights architecture applied |

---

## Governance preservation

All PRs continue to require GOV-001…GOV-011 fields via the PR template: change justification, objective, methodology, evidence, verification, anonymization, CHANGELOG.

---

## Explicit non-activation

While the repository is private and publication is unauthorized:

- Do not advertise public contribution intake as open.  
- Do not enable external fork-based collaboration assumptions.  
- Keep this policy as the ready package for a future authorized public phase.
