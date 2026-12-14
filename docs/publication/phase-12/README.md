# Phase 12 — Identity, Licensing & Publication Package Preparation

**Baseline:** v0.9.1  
**Audit foundation:** Phase 11 / 11.1 @ `1014823055051856646d54ee346aff88ab1aeb87` (PR #8)  
**Branch:** `publication/phase-12-identity-licensing`  
**Date:** 2026-12-14  
**Package verdict:** **READY** (v1.0.0 safety gates)  
**Release authorization:** **ODR-013** — public release of this existing repository proceeds only if those gates still pass

The mission below describes what Phase 12 itself was allowed to do. It is not the current release instruction.

## Mission

Editorial, intellectual-property, governance, and distribution-preparation only.  
No new applications. No laboratory expansion. No public release. No repository visibility change. No history rewrite. No Phase 13.

## Owner decision posture (summary)

| Decision | Status |
|----------|--------|
| Restrictive publication policy | **Authorized** (ODR-001) |
| Artifact-level publication rights verification | **Authorized** (ODR-002) |
| Apache-2.0 / CC-BY-4.0 / CC0-1.0 for *CLEARED* artifacts | **Applied** (ODR-003…005) |
| Public display name: F&B Operations Intelligence | **Authorized with residual risk** (ODR-006; paths unchanged) |
| Sanitized historical derivatives as portfolio reference documentation | **Accepted with limits** (ODR-007) |
| Hosting | **Existing GitHub repository** (ODR-008 / ODR-011) |
| Independent development confirmation (four projects) | **Authorized** (ODR-010) — clearance basis |
| Public release / visibility flip | **Authorized for v1.0.0** (ODR-013). ODR-009 was the prior boundary. |
| Licensing of EXCLUDED / uncertain materials | **Not authorized** |

**Critical rule:** Fail-closed export. EXCLUDED and THIRD_PARTY never auto-cleared.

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
| 11 | Phase 12.1 clearance notes | [11-phase-12.1-owner-clearance.md](11-phase-12.1-owner-clearance.md) |
| 12 | Final confidentiality report | [12-final-confidentiality-report.md](12-final-confidentiality-report.md) |
| 13 | PR integration preparation | [13-pr-integration-preparation.md](13-pr-integration-preparation.md) |
| — | Cleared / restricted inventories | [cleared-artifact-inventory.md](cleared-artifact-inventory.md) · [remaining-restricted-artifacts.md](remaining-restricted-artifacts.md) |
| — | Package inventory (paths + sha256) | [publication-package-inventory.json](publication-package-inventory.json) |

## Coordination

- Sequential merge prep: PR #8 then publication PR — [13-pr-integration-preparation.md](13-pr-integration-preparation.md).
- Split licenses at repo root: `LICENSE-APACHE-2.0`, `LICENSE-DOCUMENTATION`, `LICENSE-DATA`, `LICENSING.md`.
- `npm run verify:publication` enforced in CI.

## Explicit non-actions

- No public release  
- No repository visibility change  
- No history rewrite  
- No new remote repository  
- No blanket `LICENSE` covering excluded materials  
- No global FoodOps path/ID rename  
- No invented author names, ORCID, DOI, affiliations, or publication dates  
- No Phase 13  
