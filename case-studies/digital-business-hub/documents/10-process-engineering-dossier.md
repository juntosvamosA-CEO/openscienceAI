# Process Engineering Dossier — Digital Business Operations Hub

> **Document ID:** DBH-DOC-010 · **Version:** 1.0 · **Date:** 2026-12-14

---

## 1. Purpose

Document how process-engineering methods structure Client Helix hub design: boundaries, flows, failure modes, and improvement themes — without claiming formal DMAIC tollgates were executed with client sponsors in repo.

---

## 2. SIPOC — weekly executive reporting (as-is theme)

| **S**uppliers | Marketing exports, store reports, coordinators |
| **I**nputs | CSVs, ad platform screenshots, manual tallies |
| **P**rocess | Copy-paste → reconcile in head → build deck/sheet |
| **O**utputs | Weekly leadership summary |
| **C**ustomers | Executive team |

**Waste themes (Lean):** overprocessing (duplicate cleaning), waiting (late exports), defects (version mismatch). Numeric time estimates **Pending** artifact (EVID-HUB-001 narrative).

**To-be (hub):** time-driven Script snapshots `Management_Summary_Weekly` per workflow §7.

---

## 3. SIPOC — lead intake (to-be)

| **S** | Web visitor, Form |
| **I** | Form fields, UTM params |
| **P** | Normalize → `Contacts`/`Leads` → alert → qualify |
| **O** | Qualified opportunity or disqualified reason |
| **C** | Sales, leadership pipeline view |

Reference: [`../architecture/workflows.md`](../architecture/workflows.md) §1–3.

---

## 4. BPMN-style flow — order to production

```mermaid
flowchart TD
  A[Store order paid] --> B[Import job]
  B --> C{Valid rows?}
  C -->|yes| D[Upsert Orders]
  C -->|partial| E[Import logs partial]
  D --> F[Init production queued]
  F --> G[AppSheet status updates]
  G --> H[Fulfillment]
  E --> I[Exception queue]
```

---

## 5. Process–capability map

| Capability # | Process name | Primary owner | Automation |
|--------------|--------------|---------------|------------|
| 1 | Lead capture | Sales coordinator | Apps Script |
| 2 | Dedup | Sales lead | Nightly Script |
| 3 | Pipeline assignment | Account owners | Script + manual |
| 4 | Order ingestion | Ops manager | Scheduled Script |
| 5 | Production / ship | Shop floor | AppSheet |
| 6 | Post-purchase comms | CS / store | Store SoR + hub ops templates |
| 7 | Weekly pack | Finance reviewer | Time-driven Script |
| 8 | Marketing reconcile | Marketing lead | Daily Script |

---

## 6. FMEA themes (selected)

| Process step | Failure mode | Effect | Mitigation (design) |
|--------------|--------------|--------|---------------------|
| Store import | Duplicate order ids | Inflated revenue | Upsert key on `store_order_id` |
| Store import | Script timeout | Stale orders | Checkpoint resume |
| Lead form | Spam submits | Noise | Honeypot + validation |
| Dedup | Wrong merge | Lost history | Auto-merge only exact store id |
| Weekly job | Partial marketing data | Misleading ROAS | Degraded report flag |
| AppSheet edit | Stale concurrency | Wrong status | `record_version` check |
| Consent | Marketing to opted-out | Compliance risk | Suppression list + purpose gate |

Expanded risk register: [11 Risk Assessment](11-risk-security-compliance-assessment.md).

---

## 7. Methodology confidence tags

| Method | Tag | Notes |
|--------|-----|-------|
| SIPOC | M | Applied to documented workflows |
| BPMN (Mermaid) | M | Not BPMN 2.0 validated |
| Lean waste identification | M | Qualitative discovery |
| FMEA | M | Prospective, not production calibrated |
| ADR | H | Artifacts in `adr/` |

---

## 8. References

- [`../architecture/workflows.md`](../architecture/workflows.md)  
- [14 Methodology Register](14-references-methodology-register.md)