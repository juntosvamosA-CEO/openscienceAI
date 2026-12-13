# FoodOps 365 — Risk, Security & Compliance Assessment

> **Document ID:** FOPS-DOC-011 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference assessment — distinguishes prototype controls from production requirements.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This assessment consolidates the risk register, failure mode and effects analysis (FMEA), security posture, and compliance considerations for the FoodOps 365 program. It explicitly distinguishes between controls implemented in the reference prototype and controls required for production deployment. The reference prototype prioritizes domain logic correctness and evidence integrity; production security (authentication, authorization, encryption, network isolation) is `Pending`.

---

## 1. Risk Register

### 1.1 Risk Assessment Matrix

| ID | Risk Description | Likelihood | Impact | Risk Level | Response Strategy | Owner | Status |
|----|-----------------|-----------|--------|-----------|------------------|-------|--------|
| R1 | Reference prototype mistaken for production system | Medium | High | **High** | Classification banners on every page; evidence categories enforce distinction; documentation clearly labels prototype vs. production | Portfolio engineering | Mitigated (ongoing) |
| R2 | Confidentiality leak of real client data | Low | Critical | **High** | Full anonymization; synthetic data only (Seed = 42); automated privacy audit (`EVID-HOSP-009`); no real names, addresses, or endpoints | Portfolio engineering | Mitigated |
| R3 | Integration assumptions prove incorrect in production | High | High | **High** | All integrations marked `Pending`; no live endpoints committed; fallback manual-entry paths designed for every integration point | Portfolio engineering / IT | Accepted — requires production validation |
| R4 | localStorage data loss in reference prototype | Medium | Medium | **Medium** | Export/import functionality; documented limitation; production deployment uses Dataverse persistence | Portfolio engineering | Accepted |
| R5 | Scope creep into front-office or housekeeping domains | Medium | Medium | **Medium** | Explicit out-of-scope list in charter; scope change control process defined | Portfolio engineering | Mitigated |
| R6 | Pilot fails to demonstrate measurable operational benefit | Medium | High | **High** | Define measurable success criteria before pilot; conduct baseline measurement; set minimum threshold for go/no-go | F&B leadership (Pending) | Open — requires production baseline |
| R7 | Licensing cost exceeds organizational budget appetite | Medium | High | **High** | Conduct TCO analysis with actual vendor pricing; compare against status quo and alternatives; require budget approval before procurement | Finance / IT (Pending) | Open — requires pricing assessment |
| R8 | Organizational change resistance during adoption | Medium | Medium | **Medium** | Incremental module rollout; champion-based training; early-win modules (breakfast planning) first | F&B leadership (Pending) | Open — production planning phase |
| R9 | Dataverse storage limits constrain operational history | Low | Medium | **Low** | Archive strategies for historical data; monitor storage consumption; Dataverse capacity planning | IT (Pending) | Open — production planning phase |
| R10 | Key personnel dependency (portfolio owner) | Medium | High | **High** | Comprehensive documentation (this library); playbook and dossier enable knowledge transfer; open-science reproducibility | Portfolio engineering | Mitigated (documentation) |

### 1.2 Risk Heat Map

```
        Low Impact    Medium Impact    High Impact    Critical Impact
High    —             —                R3             —
Medium  —             R4, R5, R8, R9   R1, R6, R7,    R2
                                       R10
Low     —             —                —              —
```

---

## 2. Failure Mode and Effects Analysis (FMEA)

### 2.1 FMEA Purpose

The FMEA identifies potential failure modes in FoodOps domain operations, their effects on operational integrity, root causes, current detection mechanisms, and mitigations. Severity, occurrence, and detection ratings are on a 1–10 scale (10 = worst). RPN = Severity × Occurrence × Detection.

**Note:** Ratings are expert estimates within the reference context. Production calibration requires operational data.

### 2.2 FMEA Table

| ID | Failure Mode | Effect | Root Cause | Severity | Occurrence | Detection | RPN | Mitigation in Reference | Production Mitigation (Pending) | Evidence |
|----|-------------|--------|-----------|----------|-----------|-----------|-----|------------------------|---------------------------------|----------|
| FM-01 | Partial goods-receipt write | Inflated stock balance; phantom inventory | Mid-command crash or timeout | 9 | 3 | 2 | **54** | Atomic commit — all-or-nothing posting | Dataverse ExecuteTransaction | `EVID-FOPS-001` |
| FM-02 | Duplicate POS consumption posting | Double-counted theoretical consumption | Event replay without idempotency | 7 | 4 | 2 | **56** | Idempotent externalId check; duplicate rejected | Platform idempotency store + event deduplication | T02 |
| FM-03 | Invalid supplier document accepted | Corrupt data in invoice pipeline | Missing file validation | 8 | 3 | 2 | **48** | Quarantine with DOCUMENT_ATTACHMENT_FAIL exception | AI Builder validation + quarantine flow | `EVID-FOPS-008` |
| FM-04 | Over-receive beyond authorized PO quantity | Unauthorized stock increase; potential fraud | Missing outstanding check | 8 | 3 | 2 | **48** | Domain guard: receipt qty ≤ PO outstanding | Dataverse business rule + Power Automate guard | `EVID-FOPS-007` |
| FM-05 | Auto-generated PO from forecast | Unwanted procurement commitment | Missing human approval gate | 7 | 2 | 3 | **42** | Forecast produces suggestions only; no auto-PO command exists | Power Automate flow with mandatory approval step | `EVID-FOPS-003` |
| FM-06 | Invoice approved with unresolved receipt exception | Premature payment for disputed delivery | Missing three-way match guard | 9 | 3 | 2 | **54** | Finance approval blocked when exceptions open | Power Automate condition check before approval flow | `EVID-FOPS-004` |
| FM-07 | Count session approved twice | Double stock adjustment | Missing post-approval guard | 8 | 2 | 2 | **32** | Domain command rejects duplicate approval | Dataverse status field + business rule | `EVID-FOPS-007` |
| FM-08 | Notification failure corrupts domain state | Inventory balance inconsistency after outbox failure | Tight coupling between commit and notification | 8 | 3 | 2 | **48** | Outbox pattern: domain commits before notification dispatch | Async notification via Service Bus / Power Automate | `EVID-FOPS-005` |
| FM-09 | Unmapped POS item silently dropped | Invisible consumption gap | Missing quarantine for unknown items | 7 | 4 | 3 | **84** | Unmapped items quarantined as exceptions, not ignored | POS mapping validation in Power Automate connector | T05 |
| FM-10 | Stale breakfast forecast served to kitchen | Over/under-preparation | Cached PMS data not refreshed | 6 | 4 | 4 | **96** | Synthetic adapter returns fresh data per call; production requires near-real-time PMS feed | Scheduled PMS pull or webhook with freshness check | Hypothesis |

### 2.3 FMEA Prioritization

Top-RPN failure modes requiring production attention:

1. **FM-10 (RPN 96):** Stale breakfast forecast — highest RPN because production PMS feed freshness is unknown.
2. **FM-09 (RPN 84):** Unmapped POS item drop — high occurrence likelihood in environments with frequently changing menus.
3. **FM-02 (RPN 56):** Duplicate POS consumption — requires reliable idempotency in production event pipeline.
4. **FM-01, FM-06 (RPN 54):** Partial write and premature approval — both mitigated in reference; production equivalents needed.

---

## 3. Security Assessment

### 3.1 Prototype Security Posture

The reference prototype is a local browser-based application with no network communication, no authentication, and no authorization enforcement. Security in the prototype is limited to:

| Control | Reference Implementation | Adequacy for Production |
|---------|------------------------|------------------------|
| Authentication | None — local browser application | **Inadequate** — requires Entra ID |
| Authorization | Simulated role enum (UI convenience) | **Inadequate** — requires Dataverse security roles |
| Data encryption at rest | None — localStorage in browser | **Inadequate** — requires Dataverse encryption |
| Data encryption in transit | None — no network calls | **Inadequate** — requires TLS 1.3 for all integrations |
| Audit trail | In-memory array with timestamps | **Partial** — logic correct; persistence inadequate |
| Input validation | Domain command guards | **Adequate** — logic transferable to production |
| PII handling | Zero PII in synthetic data (`EVID-HOSP-009`) | **Adequate for reference** — production requires GDPR controls |

### 3.2 Production Security Requirements

| Requirement | Standard | Implementation Path | Status |
|-------------|---------|--------------------|----|
| Identity management | Entra ID with MFA | Power Platform native integration | `Pending` |
| Role-based access control | Dataverse security roles per module | F01–F14 role matrix design | `Pending` |
| Data encryption at rest | Dataverse managed encryption (AES-256) | Platform default | `Pending` |
| Data encryption in transit | TLS 1.3 for all endpoints | Platform + connector configuration | `Pending` |
| API authentication | OAuth 2.0 / client credentials for PMS/POS | Connector-specific configuration | `Pending` |
| Webhook integrity | HMAC-SHA256 signature verification | Power Automate custom connector | `Pending` |
| Audit logging | Dataverse native auditing + custom audit fields | Platform configuration | `Pending` |
| Network isolation | Virtual network integration for Dataverse | Environment configuration | `Pending` |
| Vulnerability management | Regular dependency updates + SAST/DAST | Organizational security process | `Pending` |

---

## 4. Compliance Assessment

### 4.1 GDPR (General Data Protection Regulation)

FoodOps processes operational F&B data (products, orders, deliveries, counts, waste). It does **not** directly process guest personal data in its core domain. However, compliance considerations arise at integration boundaries:

| GDPR Article | Relevance | FoodOps Approach |
|-------------|-----------|------------------|
| Art. 5 — Data minimization | PMS cover aggregates should contain counts, not guest identifiers | Integration adapter must strip PII before FoodOps ingestion |
| Art. 25 — Data protection by design | Architecture separates guest data (PMS) from operational data (FoodOps) | Six-layer architecture with Layer 1 (PMS) authority preserved |
| Art. 30 — Records of processing | Operational data processing activities should be documented | Audit trail and evidence register provide traceability |
| Art. 32 — Security of processing | Appropriate technical measures required | See §3.2 production security requirements |
| Art. 35 — DPIA | May be required if operational data can be linked back to individuals | Assessment `Pending` — depends on data flows in production |

### 4.2 Bundesmeldegesetz (German Registration Act)

§§ 29–30 require hospitality operators to maintain guest registration records. FoodOps does not access or process guest registration data. The PMS integration adapter receives only aggregate cover counts, not individual guest records. This boundary must be enforced in the integration connector design.

### 4.3 Reference Compliance Controls

| Control | Mechanism | Evidence |
|---------|----------|----------|
| Zero PII in reference data | Synthetic fixtures with deterministic PRNG | `EVID-HOSP-009` — automated privacy audit |
| Zero client identity | Anonymized throughout; no real names, addresses, or brands | Repository-wide policy |
| Zero external connections | 100% local browser execution | No network calls in reference |
| Evidence integrity | JSON SSOT with CI validation | `evidence.json` schema enforcement |

---

## 5. Prototype vs. Production Control Summary

| Control Domain | Prototype | Production Required | Gap |
|---------------|-----------|--------------------|----|
| Domain logic correctness | Tested (T01–T12 + invariants + E2E) | Same logic on Power Platform | Transfer validation needed |
| Authentication / authorization | Simulated | Entra ID + Dataverse roles | Full implementation needed |
| Data persistence | localStorage snapshot | Dataverse transactions | Full implementation needed |
| Integration security | None (synthetic adapters) | TLS + HMAC + OAuth | Full implementation needed |
| Audit trail | In-memory array | Dataverse native audit | Configuration needed |
| Privacy (PII) | Zero PII by design | GDPR-compliant data flows | DPIA assessment needed |
| Business continuity | Not applicable (local demo) | Backup, DR, failover | Full implementation needed |

---

## 6. Limitations

- Risk ratings are expert estimates, not statistically calibrated.
- FMEA RPN scores reflect reference context; production calibration requires operational data.
- Security assessment identifies gaps but does not constitute a formal penetration test or security audit.
- GDPR assessment is preliminary; a formal Data Protection Impact Assessment (DPIA) may be required in production.
- Compliance assessment covers GDPR and Bundesmeldegesetz only; other regulatory requirements (food safety, labor law) are out of scope.

---

*Document FOPS-DOC-011. Governance: GOV-005, GOV-006, GOV-009, GOV-010.*
