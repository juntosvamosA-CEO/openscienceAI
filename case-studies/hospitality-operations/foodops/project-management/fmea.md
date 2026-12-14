# FMEA — FoodOps 365

> **Document ID:** FOPS-PM-005 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective failure mode analysis — ratings are expert estimates within the reference context.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

This Failure Mode and Effects Analysis (FMEA) identifies potential failure modes in FoodOps domain operations, assesses their severity, occurrence likelihood, and detectability, and documents the mitigations implemented in the reference prototype and those required for production deployment.

**Methodology tag:** M (Medium confidence) — severity, occurrence, and detection ratings are expert estimates, not statistically calibrated from production data.

---

## 2. Rating Scales

| Rating | Severity | Occurrence | Detection |
|--------|----------|-----------|-----------|
| 1 | Negligible — no operational impact | Extremely rare — once per year or less | Certain — always detected before impact |
| 2–3 | Minor — slight inconvenience, easily corrected | Rare — once per quarter | High — almost always detected |
| 4–5 | Moderate — operational disruption, manual workaround needed | Occasional — once per month | Moderate — sometimes detected |
| 6–7 | Significant — material financial or operational impact | Frequent — once per week | Low — rarely detected before impact |
| 8–9 | Critical — major financial loss or compliance failure | Very frequent — daily or more | Very low — detection unlikely |
| 10 | Catastrophic — irreversible harm, legal exposure | Continuous — inherent in process | None — no detection mechanism |

**RPN** (Risk Priority Number) = Severity × Occurrence × Detection. Maximum: 1 000. Priority action threshold: RPN ≥ 80.

---

## 3. FMEA Table

| ID | Failure Mode | Effect on Operations | Root Cause | S | O | D | **RPN** | Mitigation (Reference) | Mitigation (Production — Pending) | Evidence |
|----|-------------|---------------------|-----------|:-:|:-:|:-:|:-------:|----------------------|----------------------------------|----------|
| FM-01 | Partial goods-receipt write (mid-command crash) | Inflated stock balance; phantom inventory that does not physically exist | Application crash or timeout during multi-line receipt posting | 9 | 3 | 2 | **54** | Atomic commit — all lines succeed or all roll back to zero | Dataverse `ExecuteTransaction` for multi-entity atomic commit | `EVID-FOPS-001` |
| FM-02 | Duplicate POS consumption posting (event replay) | Double-counted theoretical consumption; stock appears lower than actual | POS system resends event without idempotency key; network retry | 7 | 4 | 2 | **56** | Idempotent `externalId` check — same key+payload accepted, same key+different payload rejected | Platform-level event deduplication + idempotency store | `EVID-FOPS-007`, T02 |
| FM-03 | Invalid supplier document accepted into pipeline | Corrupt or incomplete data in invoice matching; incorrect financial records | Missing file format validation or schema check | 8 | 3 | 2 | **48** | Quarantine with `DOCUMENT_ATTACHMENT_FAIL` exception — invalid documents are not marked processed | AI Builder validation + quarantine flow + manual review | `EVID-FOPS-008` |
| FM-04 | Over-receive beyond authorized PO quantity | Unauthorized stock increase; potential for procurement fraud or error | Receiving officer accepts more than ordered without system check | 8 | 3 | 2 | **48** | Domain guard: receipt qty ≤ PO line outstanding; excess rejected | Dataverse business rule + Power Automate validation | `EVID-FOPS-007` |
| FM-05 | Auto-generated PO from forecast without human review | Unwanted procurement commitment; incorrect supplier orders | Automated workflow bypasses approval gate | 7 | 2 | 3 | **42** | No auto-PO command exists — forecast produces suggestions only; procurement requires explicit human action | Power Automate flow with mandatory approval step before PO creation | `EVID-FOPS-003` |
| FM-06 | Invoice approved with unresolved receipt exception | Premature payment for disputed delivery; financial loss | Finance approval flow does not check exception status | 9 | 3 | 2 | **54** | Finance approval command checks for open exceptions; blocks approval if unresolved | Power Automate condition: abort approval flow if related exceptions exist | `EVID-FOPS-004` |
| FM-07 | Physical count session approved twice | Double stock adjustment; book-to-physical divergence amplified | Missing post-approval status guard | 8 | 2 | 2 | **32** | Domain command rejects duplicate approval — status must be `submitted`, not `approved_posted` | Dataverse status field transition rule + business rule | `EVID-FOPS-007` |
| FM-08 | Notification failure corrupts domain state | Inventory balance inconsistency; audit trail gap | Tight coupling: domain commit waits for notification success | 8 | 3 | 2 | **48** | Outbox pattern: domain commits before notification dispatch; notification retry affects outbox only | Async notification via Service Bus or Power Automate with retry policy | `EVID-FOPS-005` |
| FM-09 | Unmapped POS item silently dropped | Invisible consumption gap; stock shows higher than actual because sale consumption was not recorded | Missing quarantine for items without recipe mapping | 7 | 4 | 3 | **84** | Unmapped items create `POS_UNMAPPED_ITEM` exception — quarantined for review, not silently ignored | POS mapping validation in connector + exception creation flow | T05 |
| FM-10 | Stale breakfast forecast served to kitchen | Over-preparation (waste) or under-preparation (service friction) | PMS data feed cached or delayed; forecast uses outdated cover counts | 6 | 4 | 4 | **96** | Reference: synthetic adapter returns fresh data per call. Production: near-real-time PMS feed required | Scheduled PMS pull with freshness timestamp check; alert on stale data | `Hypothesis` |

---

## 4. Prioritized Action Items

Sorted by RPN (highest priority first):

| Priority | ID | RPN | Key Action |
|:--------:|:---:|:---:|-----------|
| 1 | FM-10 | 96 | Define PMS data freshness SLA in production connector design; implement staleness alert |
| 2 | FM-09 | 84 | Ensure POS mapping coverage is monitored; alert on unmapped item frequency |
| 3 | FM-02 | 56 | Verify idempotency store in production event pipeline; test with simulated replays |
| 4 | FM-01 | 54 | Confirm Dataverse `ExecuteTransaction` covers all receipt posting entities |
| 5 | FM-06 | 54 | Verify Power Automate approval flow includes exception status check |
| 6 | FM-03 | 48 | Define document validation rules for production OCR pipeline |
| 7 | FM-04 | 48 | Confirm Dataverse business rule enforces outstanding check on receipt |
| 8 | FM-08 | 48 | Configure notification retry policy with dead-letter handling |
| 9 | FM-05 | 42 | Confirm no automated PO creation flow exists in production |
| 10 | FM-07 | 32 | Verify status transition guard in Dataverse count entity |

---

## 5. Limitations

- Severity, occurrence, and detection ratings are expert estimates within the reference program context. Production calibration requires operational data collection over a representative period.
- RPN scores are relative prioritization tools, not absolute risk measures.
- The FMEA covers domain-level failure modes. Infrastructure-level failures (network outages, Dataverse unavailability, identity provider failures) are not included and require separate assessment.
- Production mitigations are proposed, not implemented. Their effectiveness must be verified during pilot deployment.

---

*Document FOPS-PM-005. Governance: GOV-005, GOV-006, GOV-010.*
