# Source Provenance — Client Helix Discovery & Design Artifacts

**Scope:** What this repository can and cannot substantiate about the Digital Business Operations Hub engagement.  
**Governance:** GOV-005 (evidence-based engineering), GOV-006 (scientific transparency).

---

## Provenance classes used in this case study

| Class | Meaning in Client Helix docs |
|-------|------------------------------|
| **Directly Observed** | Consultant directly witnessed condition during authorized discovery (no numeric embellishment). |
| **User-Reported** | Client staff statement recorded in engagement notes — not reproduced verbatim here without artifact. |
| **Publicly Documented** | Vendor platform documentation (Google Workspace / AppSheet). |
| **Proposed** | Target architecture, ADRs, KPI specs — not deployed in OpenscienceAI code. |
| **Not Verified** | Former draft claims retired pending owner-supplied evidence (`EVID-HUB-010`). |
| **Inferred** | Logical consequence of stated architecture — labeled sparingly. |

This repository does **not** contain client exports, Drive inventories, production Apps Script projects, or AppSheet apps for Client Helix.

---

## Established inputs (retained as facts)

| Input | Provenance | Evidence ID |
|-------|------------|-------------|
| Absence of a centralized operational information hub | Discovery walkthrough | `EVID-HUB-001` |
| No dedicated CRM in use at engagement start | Tooling review | `EVID-HUB-004` |
| WordPress-class public website / order channel | Observed stack | `EVID-HUB-005` |
| Made-to-order production model | Operations interview | `EVID-HUB-006` |

---

## Retired inputs (must not reappear as facts without artifacts)

| Former claim | Why retired | Where preserved |
|--------------|-------------|-----------------|
| `12+` disconnected spreadsheets | No inventory in repo | H-HUB-01, `EVID-HUB-010` |
| `6–8 hours/week` manual reporting | No time-motion log | H-HUB-02, `EVID-HUB-010` |
| `24–48 hour` lead routing delay | No timestamp audit | H-HUB-03, `EVID-HUB-010` |
| Conflicting product codes | No crosswalk audit | H-HUB-04, `EVID-HUB-010` |
| Open-link sensitive pricing exposure | No permissions audit | H-HUB-05, `EVID-HUB-010` |
| `>24h` → `<2 min` paired latency claim | Baseline unverified; target stays Proposed | `EVID-HUB-002`, OVR-006 |
| Looker Studio as Layer E BI | Contradicts ADR-HUB-004 | `EVID-HUB-009` |

Phase 10 resolution narrative: [`docs/archive/phase10-ovr-004-006-resolution.md`](../../../docs/archive/phase10-ovr-004-006-resolution.md).

---

## Authoritative design artifacts **in this repository**

| Artifact | Path | Epistemic role |
|----------|------|----------------|
| Case study README | `case-studies/digital-business-hub/README.md` | Narrative + scope |
| Evidence register | `case-studies/digital-business-hub/results/evidence.json` | Claim SSOT |
| Architecture overview | `architecture/overview.md` | Target topology |
| ADR-HUB-001 … 004 | `adr/` | Decisions |
| KPI formulas | `architecture/kpi-formulas.md` | Proposed definitions |
| Workflows | `architecture/workflows.md` | Proposed automation |
| Portfolio UI excerpt | `src/content/caseStudiesData.ts` (hub entry only) | Presentation layer |

**Portfolio UI is derivative:** It must stay consistent with `evidence.json`; claim text is not duplicated in TypeScript.

---

## External references (public)

| Reference | Use |
|-----------|-----|
| [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) | Runtime and UrlFetch limits cited in `architecture/overview.md` |
| Google AppSheet security docs | Supports `EVID-HUB-003` |
| GDPR Regulation (EU) 2016/679 | Governance capability placeholders — full DPIA not in repo |

Access dates for quota citations: **2026-12-14** (see architecture overview).

---

## Synthetic data boundary

OpenscienceAI does **not** ship Client Helix production data. Any future reference prototype must use deterministic synthetic fixtures with explicit contracts (SEED policy per AGENTS.md) and must not reintroduce retired numeric discovery baselines as fixture “facts.”

---

## Owner artifact wish list (to upgrade hypotheses)

1. Anonymized Drive file inventory (counts, modified dates, owners).  
2. Redacted weekly reporting checklist with duration notes.  
3. Lead timestamp sample (form → assignment).  
4. SKU / product crosswalk or exception log export.  
5. Workspace Admin sharing audit for pricing workbooks.

Until supplied, hypotheses remain in [`hypotheses.md`](hypotheses.md) and `EVID-HUB-010` stays **Not Verified**.