# Versioning Policy

**Document ID:** GOV-DOC-007  
**Version:** 1.0  
**Date:** 2026-12-13  
**Change Reference:** GOV-CHG-007  
**Status:** Active

---

## Purpose

Keep `package.json` version, `CHANGELOG.md`, and Git history aligned without implying a public npm or GitHub Release.

## Rules

1. **SemVer for the portfolio package** (`MAJOR.MINOR.PATCH`) recorded in `package.json` and mirrored by Keep-a-Changelog sections in `CHANGELOG.md`.
2. **Changelog is authoritative for narrative history.** Every meaningful change gets a CHANGELOG entry with a GOV change ID (GOV-001).
3. **Git tags and GitHub Releases require explicit owner authorization.** v1.0.0 is that authorization (ODR-013). Do not publish other tags automatically.
4. **Do not publish to npm.** `"private": true` remains mandatory. A GitHub Release is not an npm release.
5. **Bump policy:**
   - `PATCH` — documentation, CI, validation, or non-behavioral fixes.
   - `MINOR` — structural refactors, new case-study docs, additive evidence IDs, non-breaking module layout.
   - `MAJOR` — breaking public API of feature barrels, evidence schema incompatibilities, or deliberate maturity resets.
6. **Verification claims** (test counts, build timings, audit results) must either:
   - instruct the reader to re-run commands (`npm test`, CI), or
   - cite a specific commit SHA and/or CI run URL.

Baseline at Phase 6 information architecture: `0.5.0`.  
Current package version: see `labs/package.json` (must match latest CHANGELOG section).
