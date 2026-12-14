# Decision Log

**Document ID:** GOV-DOC-005  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## Purpose

This log records portfolio-level decisions that are not covered by individual Architecture Decision Records (ADRs). ADRs cover specific technical choices; this log covers governance, scope, boundary, and publication decisions.

---

## Decision Entries

---

### DEC-001 — Establish OpenscienceAI as an Independent Engineering Portfolio

| Field | Value |
|-------|-------|
| **Date** | 2026-10-24 |
| **Decision** | Create a standalone GitHub repository for the OpenscienceAI portfolio, independent of any other project. |
| **Context** | The portfolio owner operates in multiple engineering contexts and required a dedicated, public-facing demonstration of engineering capabilities, methodologies, and applied research. |
| **Rationale** | A dedicated repository enables clear project identity, professional presentation, and open-science publication without mixing unrelated work. |
| **Alternatives Considered** | Publishing within a monorepo shared with other projects — rejected due to identity confusion and publication risk. |
| **Status** | Implemented |
| **Commit** | `78b6b7b` |

---

### DEC-002 — Hospitality Operations Intelligence as the Flagship Case Study

| Field | Value |
|-------|-------|
| **Date** | 2026-10-24 |
| **Decision** | Make the Hospitality Operations Intelligence case study the primary portfolio demonstrator. |
| **Context** | The portfolio owner was directly involved in hospitality operations during 2026 Q3–Q4, providing genuine operational observations and context unavailable in purely theoretical projects. |
| **Rationale** | Grounding the portfolio in a real operational environment (even anonymized) provides greater credibility and technical depth than a fictional case study. |
| **Status** | Implemented |
| **Evidence** | `EVID-HOSP-001` — Direct operational observation. |

---

### DEC-003 — Strict Standalone Portfolio Scope

| Field | Value |
|-------|-------|
| **Date** | 2026-10-29 |
| **Decision** | OpenscienceAI must remain a completely standalone and independent engineering portfolio. Any unrelated external or proprietary project content must remain excluded. |
| **Context** | Mixing unrelated external SaaS products into the portfolio creates identity confusion, scope drift, and publication risk. |
| **Rationale** | Maintaining a strict standalone portfolio boundary protects project clarity and ensures every case study aligns with the OpenscienceAI mission. |
| **Impact** | Scoped the active portfolio exclusively to Hospitality Operations Intelligence, Digital Business Operations Hub, and the reusable project template. |
| **Status** | Implemented |
| **Change Reference** | GOV-CHG-003 |

---

### DEC-004 — Private GitHub Repository Until Explicit Public Authorization

| Field | Value |
|-------|-------|
| **Date** | 2026-10-29 |
| **Decision** | The GitHub repository `openscienceAI` is created as **private** and must remain private until the portfolio owner explicitly authorizes public release. |
| **Context** | Pre-publication security, anonymization, and governance verification must be completed before any public exposure. |
| **Rationale** | A private repository enables CI validation, structured collaboration, and clean version control while final publication readiness checks are completed. |
| **Status** | Active policy |

---

### DEC-005 — Isolated Clean Publication History Policy

| Field | Value |
|-------|-------|
| **Date** | 2026-12-11 |
| **Decision** | Publish `openscienceAI` from an isolated clean root commit (`publication-root` → `origin/main`) and never merge archived pre-sanitization local history into the published branch. |
| **Context** | Prior local archival commits contained out-of-scope content; destructive history rewriting on the local archive was avoided to preserve local traceability. |
| **Rationale** | Creating a zero-parent root commit from the sanitized tree guarantees a clean published history while preserving the local archive untouched. |
| **Status** | Implemented |

---

### DEC-006 — Restrictive Publication Policy (Phase 12)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Adopt fail-closed publication: only artifacts with documented rights clearance may enter an approved publication package (ODR-001). |
| **Context** | Phase 11 identified P0 publication-rights blockers; owner authorized restrictive policy without authorizing public release. |
| **Rationale** | Prevents uncertain EMP/CON and uncleared IA materials from being treated as publishable by implication. |
| **Status** | Active policy |
| **Change Reference** | GOV-CHG-023 |
| **Owner Decision IDs** | ODR-001, ODR-002, ODR-009 |

---

### DEC-007 — Licensing Architecture for Eligible Cleared Artifacts (Phase 12)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Approve Apache-2.0 (software), CC-BY-4.0 (documentation), CC0-1.0 (synthetic datasets) for *eligible CLEARED* artifacts only; withhold blanket root LICENSE (ODR-003…005, ODR-009). |
| **Context** | Owner authorized license architecture while forbidding licensing of uncertain-rights materials. |
| **Rationale** | Separates preparation from application; policy approval ≠ copyright ownership confirmation. |
| **Status** | Architecture authorized; application pending clearance |
| **Change Reference** | GOV-CHG-023 |

---

### DEC-008 — FoodOps Proposed Public Name Conditional (Phase 12)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Propose **F&B Operations Intelligence** as public replacement for FoodOps, conditional on naming verification; withhold final rename while residual risk remains (ODR-006). |
| **Context** | Preliminary screening found no exact mark but adjacent commercial “operations intelligence” usage. |
| **Rationale** | Distinguishes preliminary screening from formal legal clearance; preserves stable evidence IDs and paths. |
| **Status** | Conditional — rename withheld |
| **Change Reference** | GOV-CHG-023 |

---

### DEC-009 — Sanitized Derivatives as Reference Documentation (Phase 12)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Accept sanitized historical derivatives as portfolio reference documentation without certifying historical fidelity, corporate approval, production implementation, measured outcomes, or publication rights (ODR-007). |
| **Context** | Phase 11.1 fidelity review could not certify line-level fidelity to unavailable originals. |
| **Rationale** | Enables portfolio governance truth while preserving evidence limitations and independent rights review. |
| **Status** | Accepted with limits |
| **Change Reference** | GOV-CHG-023 |

---

### DEC-010 — Public Hosting Strategy Deferred (Phase 12)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Defer public hosting and repository strategy; do not create a public repository or change visibility (ODR-008, ODR-009). |
| **Context** | P0-CONF-001 remains open; Phase 11.1 drafted neutral-repo strategy only. |
| **Rationale** | Hosting is independent of rights/licensing preparation and remains an owner go/no-go. |
| **Status** | **Superseded by DEC-011** |
| **Change Reference** | GOV-CHG-023 |

---

### DEC-011 — Existing Repository Hosting + Independent Development Clearance (Phase 12.1)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Select the existing GitHub repository as the definitive publication location (preserve history; no new repo). Confirm independent development of the four projects’ software, architectures, presentations, and documentation without incorporating proprietary source/internal corporate documents. Apply path-scoped Apache-2.0 / CC-BY-4.0 / CC0-1.0 to CLEARED artifacts only. Do **not** authorize immediate public release or visibility change. |
| **Context** | Phase 12 prepared registers with zero CLEARED artifacts; owner provided Phase 12.1 confirmations. |
| **Rationale** | Aligns publication location with retained engineering record; enables rights/licensing closure for eligible materials while keeping release authorization separate. |
| **Status** | Active — clearance/licensing applied; release still blocked |
| **Change Reference** | GOV-CHG-024 |
| **Owner Decision IDs** | ODR-008, ODR-009, ODR-010, ODR-011 |

---

### DEC-012 — v1.0.0 Authorship, Public Naming, and Package Readiness

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Finalize citation authorship as Luiz Paulo Estevez Todeschini; finalize public display name F&B Operations Intelligence with accepted residual naming risk; declare v1.0.0 package READY while keeping the repository private until explicit final publication authorization. |
| **Status** | Active — package readiness. Visibility authorization is DEC-013. |
| **Change Reference** | GOV-CHG-025 |
| **Owner Decision IDs** | ODR-006, ODR-012, ODR-009 |

---

### DEC-013 — Public release of openscienceAI v1.0.0

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Authorize public release of the existing repository at v1.0.0 after confidentiality, inventory, licensing, and CI gates pass. Standard merge, fast-forward `publication/main`, change visibility to public, tag `v1.0.0`, and publish the GitHub Release. Stop if any mandatory gate fails. |
| **Context** | ODR-009 required an explicit authorization before visibility could change. This record is that authorization (ODR-013). |
| **Rationale** | The four flagship libraries, path-scoped licenses, and publication inventory are in place. Release uses the existing history rather than a new repository. |
| **Status** | Authorized — execution is conditional on the gates in ODR-013 |
| **Change Reference** | GOV-CHG-025 |
| **Owner Decision IDs** | ODR-013 |

---

### DEC-014 — Repository organization under labs/ (v1.0.1)

| Field | Value |
|-------|-------|
| **Date** | 2026-12-14 |
| **Decision** | Relocate the executable laboratory toolchain under `labs/`, archive historical audits under `docs/archive/`, remove unused favicon and `.env.example`, and publish maintenance release v1.0.1 without rewriting history or changing v1.0.0. |
| **Context** | Public v1.0.0 presented frontend configuration at the repository root ahead of the portfolio libraries. |
| **Rationale** | Documentation-first information architecture for a research and engineering portfolio, with reproducible laboratories kept intact as a secondary surface. |
| **Status** | Active |
| **Change Reference** | GOV-CHG-026 |

