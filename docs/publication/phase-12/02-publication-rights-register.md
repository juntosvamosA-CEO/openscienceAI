# Artifact-Level Publication Rights Register — Phase 12

**Document ID:** PUB-RIGHTS-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Machine-readable twin:** [`publication-rights-register.json`](publication-rights-register.json)

**Disclaimer:** Not a legal opinion. Repository ownership ≠ copyright ownership. Anonymization ≠ publication rights. Rewriting confidential material does not automatically remove contractual restrictions.

---

## Status vocabulary

| Status | Meaning | May enter approved publication package? |
|--------|---------|-----------------------------------------|
| **CLEARED** | Documented rights clearance + supporting authorization | Yes (fail-closed still requires manifest inclusion) |
| **PENDING** | Uncertain or rights-holder unconfirmed | **No** |
| **REWRITE_REQUIRED** | EMP/CON or contested derivative; clear / withhold / rewrite | **No** until rewritten and re-cleared |
| **EXCLUDED** | Must never publish | **No** |
| **THIRD_PARTY** | External rights; cite/notice only; do not relicense | Only with explicit exception + notices |

**Default:** uncertain → **PENDING**.  
**Hard rule:** EMP / CON never auto-**CLEARED**.

---

## Counts (Phase 12 intake)

| Status | Count |
|--------|------:|
| CLEARED | **0** |
| PENDING | 18 |
| REWRITE_REQUIRED | 5 |
| EXCLUDED | 4 |
| THIRD_PARTY | 3 |

Zero CLEARED artifacts is intentional under ODR-001 / ODR-002 / ODR-009: owner approved *policy and license architecture*, not per-artifact copyright clearance.

---

## Summary by class

| Artifact ID | Path | Class | Status | Proposed license | Eligibility |
|-------------|------|-------|--------|------------------|-------------|
| ART-SW-SRC | `src/` | IA | PENDING | Apache-2.0 | false |
| ART-SW-TESTS | `tests/` | IA | PENDING | Apache-2.0 | false |
| ART-SW-E2E | `e2e/` | IA | PENDING | Apache-2.0 | false |
| ART-SW-SCRIPTS | `scripts/` | IA | PENDING | Apache-2.0 | false |
| ART-SW-BUILD | build configs | IA | PENDING | Apache-2.0 | false |
| ART-DOC-GOV | `docs/governance/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-METHOD | `docs/methodology/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-ADR | `docs/decisions/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-SECURITY | `docs/security/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-PHASE11-SANITIZED | `docs/audit/phase-11/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-PHASE12 | `docs/publication/phase-12/` | IA | PENDING | CC-BY-4.0 | false |
| ART-DOC-ROOT | root docs | IA | PENDING | CC-BY-4.0 | false |
| ART-DATA-SYNTH-HUB | Hub synthetic CSV | IA | PENDING | CC0-1.0 | false |
| ART-DATA-FIXTURES | feature fixtures | IA | PENDING | CC0-1.0 | false |
| ART-EVID-JSON | evidence.json SSOT | IA | PENDING | CC-BY-4.0 | false |
| ART-CASE-HOSP-CORE | hospitality case study | MIXED | PENDING | CC-BY-4.0 | false |
| ART-CASE-WH | warehouse case study | MIXED | PENDING | CC-BY-4.0 | false |
| ART-CASE-EO | enterprise case study | MIXED | PENDING | CC-BY-4.0 | false |
| ART-DOC-HOSP-IMMERSION | immersion narrative | EMP | REWRITE_REQUIRED | — | false |
| ART-DOC-FOPS-SRC-DERIV | FoodOps SRC derivatives | EMP | REWRITE_REQUIRED | — | false |
| ART-DOC-WH-IMMERSION | warehouse immersion | EMP | REWRITE_REQUIRED | — | false |
| ART-DOC-EO-BLUEPRINT | strategic blueprint reconstr. | EMP | REWRITE_REQUIRED | — | false |
| ART-DOC-HUB-CONSULTING | Hub / Client Helix | CON | REWRITE_REQUIRED | — | false |
| ART-EXCL-PHASE11-RESTRICTED | phase-11 restricted | EXCL | EXCLUDED | — | false |
| ART-EXCL-GIT-METADATA | `.git/` history | EXCL | EXCLUDED | — | false |
| ART-EXCL-ENV | secrets | EXCL | EXCLUDED | — | false |
| ART-EXCL-UNRELATED | out-of-scope | EXCL | EXCLUDED | — | false |
| ART-3P-VENDOR-DOCS | vendor TARGET citations | 3P | THIRD_PARTY | — | false |
| ART-3P-NPM | npm dependencies | 3P | THIRD_PARTY | — | false |
| ART-3P-LICENSE-TEXTS | staged official license texts | 3P | THIRD_PARTY | — | false |

---

## Required fields (per JSON record)

Each artifact record includes: artifact ID, path, material classification, origin, provenance, rights holder (if confirmed), supporting authorization, proposed license, publication eligibility, outstanding restrictions, and decision history.

---

## Owner actions still required for any CLEARED status

1. Confirm rights holder in writing for IA software, docs, and synthetic data.  
2. Clear / withhold / independently rewrite each EMP/CON class.  
3. Only then set `status: CLEARED`, `publicationEligibility: true`, and allow licensing manifest to set `appliedLicense`.  
