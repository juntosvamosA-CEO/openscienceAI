# Open Collaboration Policy — Phase 12 Preparation

**Document ID:** PUB-COLLAB-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Status:** Public intake is open for v1.0.0 (ODR-013). DCO sign-off is requested and is not a blocking CI check. The Phase 12 text below is the policy that was prepared before that authorization.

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
| Software (`labs/src/`, `labs/tests/`, `labs/e2e/`, `labs/scripts/`) | Apache-2.0 (when outbound applied) |
| Documentation | CC-BY-4.0 (when outbound applied) |
| Synthetic datasets | CC0-1.0 (when outbound applied) |
| Uncleared paths | Contributions discouraged until rights architecture applied |

---

## Governance preservation

All PRs continue to require GOV-001…GOV-011 fields via the PR template: change justification, objective, methodology, evidence, verification, anonymization, CHANGELOG.

---

## Intake status

The bullets below described the repository **before** ODR-013. They are kept so that record is not rewritten.

- Public contribution intake was not advertised while publication was unauthorized.
- DCO was prepared and was not turned into a mandatory CI gate.

**From v1.0.0:** researchers, engineers, students, project managers, and companies may contribute under [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) and this policy. A contribution states the problem, the proposed change, its objective, the methodology, the supporting evidence, the validation performed, and the intellectual-property provenance in the section above. DCO sign-off (`Signed-off-by`) is requested using [`prepared/DCO.txt`](prepared/DCO.txt) and remains **not** a CI gate.
