# Owner Decision Register — Phase 12

**Document ID:** PUB-ODR-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Machine-readable twin:** [`owner-decisions.json`](owner-decisions.json)  
**Baseline:** v0.9.1 · Audit head `1014823` · PR #8

**Disclaimer:** Governance record of owner authorization scope. **Not a legal opinion.** Policy approval is **not** confirmation of copyright ownership.

---

## Decision table

| Decision ID | Title | Status | Exact authorization scope | Restrictions | Applicable artifacts | Related risk | Acceptance criteria | Remaining dependencies |
|-------------|-------|--------|---------------------------|--------------|----------------------|--------------|---------------------|------------------------|
| **ODR-001** | Restrictive publication policy | AUTHORIZED | Fail-closed publication: only artifacts with documented rights clearance and explicit publication eligibility may enter an approved package | Uncertain materials must not export as approved; anonymization ≠ rights; rewrite ≠ automatic contractual clearance | ALL | P0-IP-001, P0-IP-002, P0-PKG-001 | Candidate manifest separates statuses; validation rejects uncleared from approved set | Per-artifact clearance; hosting (ODR-008) |
| **ODR-002** | Artifact-level publication rights verification | AUTHORIZED | Maintain machine-readable rights register with CLEARED / PENDING / REWRITE_REQUIRED / EXCLUDED / THIRD_PARTY | Never auto-CLEARED for EMP/CON; uncertain → PENDING; repo ownership ≠ copyright | ALL | P0-IP-001 | Register present + validated; EMP/CON stay PENDING or REWRITE_REQUIRED until recorded clearance | Owner go/no-go per EMP/CON class; counsel as needed |
| **ODR-003** | Apache-2.0 for eligible software | AUTHORIZED_ARCHITECTURE | When CLEARED + eligible reference software → Apache-2.0 | No apply to uncleared/EMP/CON/EXCLUDED/3P; no blanket root LICENSE; unresolved actions stay pending | ART-SW-* | P0-IP-002, P1-LIC-001 | Authentic text staged; appliedLicense null until clearance | Rights-holder confirmation; NOTICE approval |
| **ODR-004** | CC-BY-4.0 for eligible documentation | AUTHORIZED_ARCHITECTURE | When CLEARED + eligible documentation → CC-BY-4.0 | No license EMP/CON/restricted without clearance; no relicense of third-party docs | ART-DOC-* (cleared only) | P0-IP-002, P1-LIC-001 | Authentic text staged; restricted/uncleared excluded from applied CC-BY-4.0 | Per-doc/class clearance |
| **ODR-005** | CC0-1.0 for eligible synthetic datasets | AUTHORIZED_ARCHITECTURE | When CLEARED + eligible synthetic data → CC0-1.0 | Exclude non-synthetic residue; synthetic generation alone may not clear contractual limits | ART-DATA-* | P0-IP-002, P1-LIC-001 | Authentic text staged; file allowlist before dedication | Synthetic allowlist; fixture-generator rights review |
| **ODR-006** | F&B Operations Intelligence naming | CONDITIONAL | Proposed public replacement for FoodOps, conditional on naming verification; preserve working titles in restricted/provenance records; do not break stable IDs | Screening ≠ formal legal clearance; withhold final rename while residual risk open; no mass path/ID rename in Phase 12 | ART-CASE-FOODOPS, UI labels | P1-DOC-001, P1-NAME-001 | Naming report done; migration package prepared without irreversible rename; IDs stable | Residual risk acceptance or counsel clearance |
| **ODR-007** | Sanitized historical derivatives as reference docs | AUTHORIZED_WITH_LIMITS | Accept sanitized derivatives as portfolio reference documentation | Does **not** certify: exact historical fidelity, corporate approval, production implementation, measured outcomes, or publication rights | Immersion / SRC / blueprint / consulting derivatives | P1-FID-001, P0-IP-001 | Fidelity acceptance recorded; provenance preserved; rights status independent | Separate rights clearance before public export |
| **ODR-008** | Public hosting / repository strategy | DEFERRED | No hosting decision in Phase 12; prior strategy remains proposal only | No public repo; no visibility change; no release; no approved export pretending hosting is decided | ALL | P0-CONF-001 | Hosting explicitly undecided in risk + readiness | Future go/no-go after rights/licensing |
| **ODR-009** | Non-authorization boundary | BINDING_RESTRICTION | Owner has **not** authorized public release, visibility changes, public-repo creation, or licensing of uncertain-rights materials | No Phase 13; NOT READY while P0 open | ALL | P0-* | No visibility/public remote/applied license on uncleared; verdict NOT READY | — |

---

## Interpretation rules for maintainers

1. **AUTHORIZED_ARCHITECTURE** licenses may be *prepared* and mapped, but **applied** only to artifacts with status **CLEARED** and documented supporting authorization.
2. **ODR-007** closes the *fidelity acceptance* P1 for portfolio governance; it does **not** clear publication rights.
3. **ODR-006** authorizes preparation and verification, not final public rename execution while residual naming risk remains.
4. **ODR-008** keeps P0-CONF-001 open.

---

## Linkage

- Rights register: [02-publication-rights-register.md](02-publication-rights-register.md)  
- Risk register: [09-publication-risk-register.md](09-publication-risk-register.md)  
- Governance decision log entries: DEC-006 … DEC-010 (see `docs/governance/decision-log.md`)  
