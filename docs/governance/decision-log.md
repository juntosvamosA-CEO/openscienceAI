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

