# Phase 12 — Identity, Licensing & Publication Package Preparation

**Baseline:** v0.9.1  
**Audit foundation:** Phase 11 / 11.1 @ `1014823055051856646d54ee346aff88ab1aeb87` (PR #8)  
**Branch:** `publication/phase-12-identity-licensing`  
**Date:** 2026-12-14  
**Repo visibility:** PRIVATE (unchanged)  
**Verdict:** **NOT READY** — unresolved P0 publication blockers remain

## Mission

Editorial, intellectual-property, governance, and distribution-preparation only.  
No new applications. No laboratory expansion. No public release. No repository visibility change. No new remote. No Phase 13.

## Owner decision posture (summary)

| Decision | Status |
|----------|--------|
| Restrictive publication policy | **Authorized** (ODR-001) |
| Artifact-level publication rights verification | **Authorized** (ODR-002) |
| Apache-2.0 / CC-BY-4.0 / CC0-1.0 architecture for *eligible* cleared artifacts | **Authorized** (ODR-003…005) |
| Public display name candidate: F&B Operations Intelligence | **Conditional** (ODR-006; naming verification residual risk) |
| Sanitized historical derivatives as portfolio reference documentation | **Accepted with limits** (ODR-007) |
| Public hosting / repository strategy | **Deferred** (ODR-008) |
| Public release / visibility flip / public repo creation | **Not authorized** |
| Licensing of uncertain-rights materials | **Not authorized** |

**Critical rule:** Policy approval ≠ confirmation of copyright ownership. Uncertain artifacts default to **PENDING**. Fail-closed export.

## Deliverables

| # | Artifact | Path |
|---|----------|------|
| 1 | Owner Decision Register | [01-owner-decision-register.md](01-owner-decision-register.md) · [owner-decisions.json](owner-decisions.json) |
| 2 | Artifact-Level Publication Rights Register | [02-publication-rights-register.md](02-publication-rights-register.md) · [publication-rights-register.json](publication-rights-register.json) |
| 3 | Licensing Manifest | [03-licensing-manifest.md](03-licensing-manifest.md) · [licensing-manifest.json](licensing-manifest.json) · [licenses/](licenses/) |
| 4 | Naming Verification Report | [04-naming-verification-report.md](04-naming-verification-report.md) |
| 5 | Professional Identity Guidelines | [05-professional-identity-guidelines.md](05-professional-identity-guidelines.md) |
| 6 | Citation and Authorship Metadata | [06-citation-authorship-guidance.md](06-citation-authorship-guidance.md) · root `CITATION.cff` |
| 7 | Contribution Policy (+ proposed DCO) | [07-contribution-policy.md](07-contribution-policy.md) · [prepared/DCO.txt](prepared/DCO.txt) |
| 8 | Publication Candidate Manifest | [08-publication-candidate-manifest.md](08-publication-candidate-manifest.md) · [publication-candidate-manifest.json](publication-candidate-manifest.json) |
| 9 | Updated Publication Risk Register | [09-publication-risk-register.md](09-publication-risk-register.md) |
| 10 | Release Readiness Report | [10-release-readiness-report.md](10-release-readiness-report.md) |

## Coordination

- Continues Phase 11 work from PR #8 without merging it automatically.
- Staging package is local/private only under `docs/publication/phase-12/staging/` (manifest-driven; empty approved export set under fail-closed policy).
- Prepared license texts live under `licenses/` and `prepared/` — **not** applied as a blanket root license.

## Explicit non-actions

- No public release  
- No repository visibility change  
- No creation of a public repository  
- No blanket root LICENSE covering uncleared materials  
- No global FoodOps path/ID rename  
- No invented author names, ORCID, DOI, affiliations, or publication dates  
- No Phase 13  
