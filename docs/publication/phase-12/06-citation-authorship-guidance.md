# Citation and Authorship Guidance — Phase 12

**Document ID:** PUB-CITE-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Machine metadata:** root [`CITATION.cff`](../../../CITATION.cff)

---

## Rules

Do **not** invent:

- Author names  
- Institutional affiliations  
- ORCID identifiers  
- DOIs  
- Publication dates for a public release that has not occurred  

Leave publication-dependent metadata **pending** until the owner confirms values in writing.

---

## CITATION.cff posture (Phase 12)

| Field | Value |
|-------|-------|
| `title` | openscienceAI |
| `version` | 0.9.1 |
| `license` | NOASSERTION |
| `authors` | PENDING placeholders only |
| `doi` / identifiers | Omitted |
| `date-released` | Omitted (no public release) |
| `repository-code` | Current private GitHub URL (hosting strategy deferred; URL is not a publication authorization) |

---

## How to cite the portfolio (until authorship confirmed)

Use a provisional form that does not fabricate personal names:

```
openscienceAI (version 0.9.1). Applied Engineering & Open Research.
Independent engineering and applied-research portfolio.
GitHub repository (private; publication pending owner authorization).
```

When the owner authorizes authorship fields, replace the provisional form with CITATION.cff-generated citation output (`cffconvert` or GitHub citation UI).

---

## How to cite individual case studies

Cite the case-study title + parent portfolio + version, without inventing DOIs:

| Case study | Provisional citation label |
|------------|----------------------------|
| Hospitality Operations Intelligence | openscienceAI — Hospitality Operations Intelligence (v0.9.1) |
| FoodOps / proposed F&B Operations Intelligence | openscienceAI — FoodOps 365 working title; proposed public label F&B Operations Intelligence (v0.9.1; rename withheld) |
| AI-Augmented Warehouse Operations | openscienceAI — AI-Augmented Warehouse Operations (v0.9.1) |
| AI-Native Enterprise Operations | openscienceAI — AI-Native Enterprise Operations (v0.9.1) |
| Digital Business Operations Hub | openscienceAI — Digital Business Operations Hub (v0.9.1) |

Always note evidence classifications and that synthetic laboratories are not production measurements.

---

## Authorship confirmation checklist (owner)

- [ ] Confirm legal author name(s) for CITATION.cff  
- [ ] Confirm whether any affiliation string is authorized  
- [ ] Confirm ORCID (or explicitly decline)  
- [ ] Confirm whether a DOI will be minted post-publication  
- [ ] Confirm public release date only after actual publication  
