# Publication Risk Register — Phase 12 update

**Supersedes status rows in** [`docs/audit/phase-11/09-publication-risk-register.md`](../../audit/phase-11/09-publication-risk-register.md) **for decision tracking.**  
**Severity:** P0 must-fix before public · P1 high · P2 medium · P3 low  
**Rule:** Do **not** declare READY while unresolved **P0** remain.

**Date:** 2026-12-14 · **Change ID:** GOV-CHG-023

---

## P0 — Publication blockers

| ID | Artifact | Evidence | Risk | Correction path | Decision-maker | Acceptance criterion | Status |
|----|----------|----------|------|-----------------|----------------|----------------------|--------|
| P0-IP-001 | EMP/CON narratives & mixed case studies | Rights register; ODR-001/002/007 | Publishing employment/consulting-derived content without rights clearance | Clear, withhold, or independently rewrite; then CLEARED | Owner (+ counsel as needed) | Written go/no-go per class + rights register update | **OPEN** (policy authorized; artifacts not CLEARED) |
| P0-IP-002 | Reference code + synthetic data licensing | Licensing manifest; ODR-003…005 | Public reuse without applied license / rights clarity | Confirm rights holder, then apply SPDX only to CLEARED paths | Owner | `appliedSpdx` set only for CLEARED; NOTICE ready | **OPEN** (architecture authorized; application pending) |
| P0-CONF-001 | Git/GitHub author & org metadata | ODR-008 deferred; Phase 11 strategy | Public flip of *this* history exposes linkage | Hosting decision + neutral export if chosen | Owner | Documented hosting plan executed only after go/no-go | **OPEN** (**DEFERRED** — no hosting decision) |
| P0-PKG-001 | Approved publication package | Candidate manifest | Uncleared artifacts entering “approved” export | Fail-closed validation gate | Maintainer / CI | `publicationEligible` empty of non-CLEARED; tests green | **OPEN** (gate implemented; package empty) |

---

## P1

| ID | Artifact | Evidence | Risk | Status |
|----|----------|----------|------|--------|
| P1-DOC-001 / P1-NAME-001 | FoodOps public naming | [04-naming-verification-report.md](04-naming-verification-report.md); ODR-006 | Trademark / commercial proximity | **OPEN** — preliminary screening done; residual risk; **final rename withheld** |
| P1-FID-001 | Sanitized historical derivatives | ODR-007; Phase 11.1 fidelity review | Over-claiming historical fidelity | **RESOLVED for portfolio governance** — accepted as reference documentation **without** certifying fidelity, corporate approval, production implementation, measured outcomes, or publication rights |
| P1-LIC-001 | Mixed-license application | Licensing manifest | Accidental blanket licensing | **OPEN** — root LICENSE withheld by design |
| P1-CITE-001 | CITATION.cff authorship | Citation guidance | Invented author metadata | **OPEN** — placeholders only |

---

## P2 / P3 (carry-forward)

| ID | Status | Notes |
|----|--------|-------|
| P2 technical fixes from Phase 11.1 | RESOLVED / FIXED | Evidence indexes, PDF regen, nav, etc. |
| P3-PDF-META | OPEN | Non-blocking |
| P3-LINT | OPEN | Non-blocking |
| P3-VENDOR-LINKS | OPEN | Spot-check; brand comfort before public |

---

## Counts (Phase 12)

| Severity | Open | Notes |
|----------|------|-------|
| **P0** | **4** | Rights clearance, license application, hosting deferred, empty approved package |
| **P1** | **3** | Naming residual risk; mixed-license application; citation authorship |
| **P2** | **0** new | Prior technical P2 closed in 11.1 |
| **P3** | **3** | Non-blocking carry-forward |

### Closed by Phase 12 owner decisions (limited)

| ID | Outcome |
|----|---------|
| P1-FID-001 | Accepted as reference documentation with explicit non-certifications (ODR-007) |
| License *architecture* choice | Authorized (does not close P0-IP-002 application) |
| Restrictive / artifact-level policy | Authorized (does not clear artifacts) |
