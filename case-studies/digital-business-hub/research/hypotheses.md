# Research Hypotheses — Client Helix Digital Business Operations Hub

**Engagement type:** Solution design and consulting architecture (docs-oriented in OpenscienceAI).  
**Canonical evidence:** [`../results/evidence.json`](../results/evidence.json)  
**Unverified bucket claim:** `EVID-HUB-010` (do not promote to factual README language without artifacts).

Verified discovery facts remain limited to centralization gap, no CRM, WordPress-class site, and made-to-order production — see [`../README.md`](../README.md).

---

## H-HUB-01 — Spreadsheet sprawl amplified reconciliation cost

**Statement:** Client Helix maintained many disconnected Google Sheets (historical drafts cited “12+”), and that sprawl materially increased weekly reconciliation effort and schema drift.

**Status:** **Not Verified** — requires anonymized file inventory or schema comparison export.  
**Falsification:** Inventory shows a small, governed set of sheets with stable keys and low manual merge work.  
**Related:** `EVID-HUB-010`, OVR-004 (resolved qualitatively in Phase 10).

---

## H-HUB-02 — Manual weekly reporting consumed multi-hour coordinator time

**Statement:** Administrative staff spent on the order of six to eight hours per week assembling executive reports from disparate sources.

**Status:** **Not Verified** — requires time-motion log or anonymized calendar study.  
**Falsification:** Measured cycle time consistently below one hour with existing tooling.  
**Related:** `EVID-HUB-010`, OVR-005 (numerical RAT baseline removed from portfolio UI).

---

## H-HUB-03 — Inbound leads experienced multi-day routing latency

**Statement:** Web inquiries waited roughly twenty-four to forty-eight hours before sales follow-up because monitoring relied on manual spreadsheet checks.

**Status:** **Not Verified** — requires timestamp sample (form submit → first CRM/hub assignment).  
**Falsification:** Median routing under four hours without automation.  
**Related:** `EVID-HUB-010`, OVR-005; contrast with **proposed** `EVID-HUB-002` (&lt;2 min **target**, not measured).

---

## H-HUB-04 — Conflicting product codes blocked reliable joins

**Statement:** Parallel SKU or product code lists in different sheets prevented reliable joins between marketing, sales, and production views.

**Status:** **Not Verified** — requires crosswalk audit.  
**Falsification:** Single authoritative SKU list or stable mapping table already enforced.

---

## H-HUB-05 — Open-link sharing exposed sensitive pricing to unauthorized editors

**Statement:** Financial or pricing workbooks were shared via broadly open links, increasing overwrite and confidentiality risk.

**Status:** **Not Verified** — requires Drive permissions audit sample.  
**Falsification:** Documented least-privilege sharing with no “anyone with link” on pricing masters.

---

## H-HUB-06 — Workspace-first hub reduces time-to-trusted weekly pack

**Statement:** After implementing governed imports and Sheets management dashboards, leadership can review a consolidated weekly pack with materially less manual assembly than the unverified H-HUB-02 baseline.

**Status:** **Proposed** — measurable only after pilot.  
**Falsification:** No reduction in coordinator touch time versus pre-hub baseline week.  
**Prototype path:** Local TypeScript reference modules in `src/features/digital-business-hub/` (Tested in CI); Client Helix pilot UAT Pending.

---

## H-HUB-07 — Sub-two-minute lead alerts improve qualified contact rate

**Statement:** `onFormSubmit` alerts within two minutes (`EVID-HUB-002`) improve speed-to-first-touch on qualified leads versus pre-automation behavior.

**Status:** **Proposed** — design target only (OVR-006).  
**Falsification:** No improvement in qualified lead contact rate or median first-response time in pilot metrics.

---

## H-HUB-08 — AppSheet row filters suffice for shop-floor updates without Sheet admin rights

**Statement:** Production staff can update assigned job rows in AppSheet without write access to revenue-bearing master tabs.

**Status:** **Proposed** — configuration hypothesis grounded in `EVID-HUB-003` platform docs.  
**Falsification:** Recurring need for direct Sheet edits or permission escalations that bypass filters.

---

## Verification agenda (owner actions)

| Hypothesis | Minimal artifact to upgrade claim |
|------------|-----------------------------------|
| H-HUB-01 | Anonymized Drive inventory with counts and owners |
| H-HUB-02 | One-week time study or ticket log of reporting tasks |
| H-HUB-03 | Sample of 30+ leads with submit → assign timestamps |
| H-HUB-04 | SKU crosswalk matrix and exception list |
| H-HUB-05 | Admin export of sharing flags on pricing workbooks |
| H-HUB-06 / H-HUB-07 | Pilot before/after dashboard with agreed KPIs |