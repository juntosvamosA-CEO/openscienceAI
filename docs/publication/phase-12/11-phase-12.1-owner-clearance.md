# Phase 12.1 — Owner Decisions & Final Publication Preparation

**Date:** 2026-12-14  
**Change ID:** GOV-CHG-024  
**Baseline:** v0.9.1  
**Coordinates:** PR #8 (audit) → PR #9 / Phase 12.1 branch (publication governance)  
**Visibility:** PRIVATE (unchanged)  
**Public release:** **NOT AUTHORIZED**

## Owner confirmations recorded

1. **Independent development (ODR-010):** The four projects’ software, architectures, presentations, and documentation were independently developed by the portfolio owner with AI assistance, without incorporating proprietary source code or internal corporate documents supplied by the organizations.
2. **Hosting (ODR-008 / ODR-011):** The existing GitHub repository is the definitive publication location. Preserve Git history, branches, commits, pull requests, and engineering records. A new repository is not required. Owner accepts retaining the current namespace and author history.
3. **Non-release boundary (ODR-009 updated):** These confirmations do **not** authorize immediate public release, visibility change, or Phase 13.

## Clearance posture

| Cleared (eligible) | Remains restricted / third-party |
|--------------------|----------------------------------|
| Reference software (`src/`, `tests/`, `e2e/`, `scripts/`, build configs) | `docs/archive/phase-11/restricted/**` (EXCLUDED) |
| Portfolio governance/methodology/ADR/security/publication docs | Secrets / `.env*` (EXCLUDED) |
| Case-study documentation, presentations, architectures (four projects) | Unrelated proprietary projects (EXCLUDED) |
| Synthetic datasets / fixtures (SEED=42) | Vendor TARGET docs & npm packages (THIRD_PARTY — cite/notice only) |
| Canonical `evidence.json` registers | F&B public rename (ODR-006 still conditional) |

EMP/CON *provenance labels* may remain for immersion honesty; clearance is by **explicit owner attestation (ODR-010)**, not automatic reclassification.

## Applied licenses (cleared only)

| SPDX | Scope |
|------|--------|
| Apache-2.0 | Cleared reference software |
| CC-BY-4.0 | Cleared research/documentation |
| CC0-1.0 | Cleared synthetic datasets |

See root [`LICENSING.md`](../../../LICENSING.md). No blanket license of uncertain/excluded materials.

## Deliverables

| Artifact | Path |
|----------|------|
| Updated owner decisions | [`owner-decisions.json`](owner-decisions.json), [`01-owner-decision-register.md`](01-owner-decision-register.md) |
| Cleared inventory | [`cleared-artifact-inventory.md`](cleared-artifact-inventory.md), rights register JSON |
| Remaining restricted | [`remaining-restricted-artifacts.md`](remaining-restricted-artifacts.md) |
| Applied license manifest | [`licensing-manifest.json`](licensing-manifest.json), root `LICENSING.md` / `LICENSE-*` / `NOTICE` |
| Confidentiality report | [`12-final-confidentiality-report.md`](12-final-confidentiality-report.md) |
| Package inventory (paths + hashes) | [`publication-package-inventory.json`](publication-package-inventory.json) |
| Integration prep | [`13-pr-integration-preparation.md`](13-pr-integration-preparation.md) |
| Release readiness | [`10-release-readiness-report.md`](10-release-readiness-report.md) |
