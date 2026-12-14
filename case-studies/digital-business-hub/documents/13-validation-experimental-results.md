# Validation & Experimental Results — Digital Business Operations Hub

> **Document ID:** DBH-DOC-013 · **Version:** 1.0 · **Date:** 2026-12-14

---

## 1. Scope of validation in this repository

Phase 10 delivers **architecture, ADRs, and documentation** for Client Helix. There is **no** clasp-deployed Apps Script project or Client Helix production tenant in this repo. **Local TypeScript reference logic** for reconciliation, lead dedup, KPIs, and attribution lives under `src/features/digital-business-hub/` and is **exercised in CI** (Vitest). Apps Script snippets remain **illustrative** — **pending Workspace validation**.

Validation here means:

1. **Documentation consistency** — baseline excludes Looker/BQ/Cloud Run; Sheets BI authoritative.  
2. **Evidence register accuracy** — claims classified in `evidence.json`.  
3. **Future client pilot** — acceptance criteria defined for when deployment occurs.

---

## 2. Phase 10 acceptance checklist (portfolio)

| Criterion | Status |
|-----------|--------|
| DBH-DOC-000 … 014 library present | Phase 10 deliverable |
| `architecture/` package cross-linked | Complete |
| ADR-HUB-001 … 004 published | Complete |
| Presentation slides 1–12 | Complete |
| Playbook chapters 1–8 | Complete |
| No measured savings in docs | Verified by editorial policy |
| WooCommerce stated as possible not fact | `integrations.md`, ADR-HUB-002 |

---

## 3. Pilot acceptance matrix (client tenant — Pending)

When Client Helix runs a pilot, suggested tests:

| Test ID | Scenario | Pass condition | Evidence artifact |
|---------|----------|----------------|-------------------|
| T-HUB-01 | Form submit valid lead | Row in `Leads`; log success | `Import logs` |
| T-HUB-02 | Form spam honeypot | No row / rejected | Log + count |
| T-HUB-03 | Store import new order | Upsert; production queued | Log + row spot check |
| T-HUB-04 | Partial store file | `partial` status; no deletes | Log |
| T-HUB-05 | Weekly job | PDF or snapshot in Drive | File timestamp |
| T-HUB-06 | Marketing CSV | Spend rows imported | Log |
| T-HUB-07 | Consent withdraw | `marketing_opt_in` false | Consent row |
| T-HUB-08 | AppSheet non-owner row | Filter hides other reps | UAT script |

**Benchmark tests** (lead alert latency, reporting duration) belong in pilot — **not** pre-filled in portfolio.

---

## 4. Automated CI in OpenscienceAI

| Check | Applies to DBH? |
|-------|----------------|
| `evidence-schema.test.ts` includes hub register | Yes — when evidence updated |
| Feature unit tests (`tests/features/digital-business-hub/`) | Yes — reference logic Tested |
| `npm run build` | Portfolio app unrelated to Script deploy |

---

## 5. Known limitations

- EVID-HUB-001 and briefing-derived claims are User-Reported; no retained inventory/time-motion in-repo.  
- EVID-HUB-002 design target not benchmarked in CI (local lead dedup logic tested; alert latency not).  
- EVID-HUB-008 / EVID-HUB-011: reconciliation and KPI reference logic Tested in CI — does not substitute for Client Helix UAT (**Pending**).  
- EVID-HUB-003 references vendor docs; Client Helix tenant config not shown.  
- Premium proposal not validated against live GCP billing.  
- No production sign-off.

---

## 6. Traceability

| Claim | Validation path |
|-------|-----------------|
| Workspace-first baseline | ADR-HUB-001; doc review |
| Sheets BI | ADR-HUB-004 |
| Meta CSV fallback | ADR-HUB-003 |
| Eight workflows | Playbook + workflows.md alignment review |

---

## 7. Related documents

- [`../results/evidence.json`](../results/evidence.json)  
- [03 Operational Research Report](03-operational-research-report.md)  
- [09 Project Management Plan](09-project-management-plan.md) Phase 4