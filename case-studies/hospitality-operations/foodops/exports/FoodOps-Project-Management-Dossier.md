# FoodOps Project Management Dossier



---

# Business Case — FoodOps 365

> **Document ID:** FOPS-PM-001 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective / sensitivity model. **Not verified financial results.**  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Business Context

FoodOps 365 addresses operational recording fragmentation observed during direct immersion in a European hospitality environment (`EVID-FOPS-006`). The business case evaluates whether the investment in a unified F&B recording and control platform is justified by the operational improvements it could deliver.

**Critical disclaimer:** This business case is prospective. No financial benefits have been measured, no ROI has been achieved, and no budget authority has been confirmed. All figures below are hypothetical frameworks for evaluation, not results.

---

## 2. Value Hypotheses (Unverified)

Each hypothesis below describes a potential operational improvement. None has been measured in production.

### H-BIZ-01: Faster Exception Detection and Resolution

**Hypothesis:** By surfacing receipt shortfalls, invoice mismatches, and POS mapping failures at the moment of recording rather than during delayed reconciliation, the time from discrepancy occurrence to assignment and resolution will be materially shorter.

**Measurement required:** Before/after comparison of exception detection latency and resolution cycle time.  
**Classification:** `Proposed` — requires production baseline measurement.

### H-BIZ-02: Reduced Silent Stock Drift

**Hypothesis:** Atomic receipt posting with cumulative outstanding tracking and paired stock transfers with idempotency enforcement will reduce the gap between book stock and physical stock, as measured by count-day variance.

**Measurement required:** Physical count variance analysis before and after FoodOps adoption.  
**Classification:** `Proposed` — receipt atomicity is `Tested` in reference (`EVID-FOPS-001`), but stock drift reduction requires production data.

### H-BIZ-03: Improved Breakfast Preparation Accuracy

**Hypothesis:** Dynamic breakfast forecasting from PMS cover aggregates with multi-occupancy adjustment and cancellation filtering will reduce breakfast over-preparation waste and under-preparation service friction compared to static printout-based planning.

**Measurement required:** Waste log comparison and service satisfaction assessment.  
**Classification:** `Proposed` — forecast isolation is `Tested` (`EVID-FOPS-003`), but waste reduction requires production measurement.

### H-BIZ-04: Streamlined Invoice Processing

**Hypothesis:** Three-way matching with structured exception handling and staged approval will reduce the time and effort required for supplier invoice reconciliation.

**Measurement required:** Invoice processing time and dispute resolution cycle measurement.  
**Classification:** `Proposed` — match integrity is `Tested` (`EVID-FOPS-004`), but processing time reduction requires production measurement.

---

## 3. Cost Categories

### 3.1 Investment Cost Framework

| Category | Type | Description | Illustrative Range (EUR) | Status |
|----------|------|-----------|--------------------------|--------|
| Power Platform licensing | OPEX | Per-user or per-flow licensing for Power Apps + Dataverse | 4 800 – 12 000 /year | `Pending` vendor pricing |
| Dataverse storage | OPEX | Base capacity + per-GB overage for transaction data | 480 – 2 400 /year | `Pending` data volume assessment |
| Integration development | CAPEX | PMS connector + POS webhook + optional OCR | 15 000 – 45 000 (one-time) | `Pending` vendor capability |
| Change management | CAPEX | Staff training, process documentation, champion program | 3 000 – 8 000 (one-time) | `Pending` organizational capacity |
| Ongoing maintenance | OPEX | Bug fixes, platform updates, minor enhancements | 2 400 – 6 000 /year | `Pending` operational model |
| Local reference maintenance | OPEX | Portfolio engineering time (covered by existing allocation) | 0 (absorbed) | Active |

> **WARNING:** All figures are **SYNTHETIC ILLUSTRATIONS** based on publicly available Microsoft list pricing and industry estimates. They are not vendor quotes, organizational budget allocations, or committed costs.

### 3.2 Cost Comparison Against Alternatives

| Alternative | Estimated Annual Cost | Capability Level |
|------------|----------------------|-----------------|
| A: Status quo | €0 incremental | No improvement — existing friction continues |
| B: Spreadsheet augmentation | ~€2 000 (staff time) | Partial — no integration, no audit trail |
| C: Custom development | €25 000–€80 000 (year 1) | Full — but requires dedicated development team |
| D: Microsoft Power Platform | €22 000–€67 000 (year 1) | Full — leverages existing M365 ecosystem |

See [Feasibility Study](../documents/06-feasibility-study.md) §2 for detailed alternative analysis.

---

## 4. ROI Sensitivity

### 4.1 ROI Framework

ROI is **not claimed**. The framework below defines how ROI would be calculated once production measurements are available.

```
ROI = (Measured Annual Benefit − Annual Cost) / Total Investment × 100%

Where:
  Measured Annual Benefit = Σ (H-BIZ-01 through H-BIZ-04 measured savings)
  Annual Cost = Licensing + Storage + Maintenance
  Total Investment = Integration Development + Change Management + Year 1 Annual Cost
```

### 4.2 Break-Even Sensitivity

If measured annual benefit = €0, then ROI < 0 regardless of licensing discounts. The investment is justified **only if** production measurement demonstrates material operational improvement.

If integration development costs exceed the illustrative range (vendor complications, custom connector requirements), TCO rises linearly and the break-even benefit threshold increases proportionally.

### 4.3 Decision Rule

**Do not approve scale-out or multi-property deployment without Gate 5–6 measurements.** This repository does not contain those measurements. See [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) for detailed scenario tables and formulas.

---

## 5. Strategic Value (Non-Financial)

Beyond measurable financial ROI, the FoodOps program may deliver non-financial value:

| Value | Description | Measurability |
|-------|------------|--------------|
| Operational transparency | Real-time visibility into exception status and stock movements | Observable (qualitative) |
| Audit compliance | Traceable approval workflows with accountability | Observable |
| Knowledge codification | Explicit process documentation and training materials | Observable |
| Digital maturity | Organizational capability for further digitization | Qualitative assessment |
| Staff satisfaction | Reduced repetitive manual work | Survey-based |

These non-financial values are real but difficult to quantify. They should be considered alongside financial analysis but not used to substitute for missing financial measurements.

---

## 6. Recommendation

Proceed with pilot planning (Gate 0) using the following decision framework:

1. **Before Gate 0:** Confirm management sponsorship and budget range tolerance.
2. **At Gate 1:** Complete licensing assessment with actual Microsoft pricing.
3. **At Gate 5:** Conduct measured baseline vs. pilot comparison on a single property.
4. **At Gate 6:** Evaluate ROI with actual costs and measured benefits before any scale decision.

**Do not present this business case as evidence of achieved savings.** It is an evaluation framework.

---

## 7. Limitations

- All cost and benefit figures are illustrative, not measured or committed.
- Value hypotheses are informed by operational observation but not empirically validated.
- The analysis assumes a Microsoft Power Platform target; alternative platforms may have different cost profiles.
- Non-financial benefits are qualitative assessments, not metrics.

---

*Document FOPS-PM-001. Governance: GOV-002, GOV-005, GOV-006.*



---

# Project Charter — FoodOps 365

> **Document ID:** FOPS-PM-002 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective plan + retrospective reconstruction of October 2026 initiative framing.  
> **Approvals:** Pending — no forged signatures. Organizational approval requires separate authority.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Problem Statement

Food and beverage operational work within the observed hospitality environment depends on fragmented recording across PMS reservation aggregates, POS sales transactions, supplier documents, and stock movement logs. This fragmentation creates manual handoffs between systems and delays exception detection — the gap between when a discrepancy occurs and when it is identified, assigned, and resolved.

**Evidence basis:** `EVID-FOPS-006` — operational immersion origin (Directly Observed, qualitative).  
**What is not claimed:** Exact error rates, measured time loss, financial impact of discrepancies, or formal management diagnosis.

---

## 2. Business Objective

Enable the operational cycle: **Perform → Record correctly → Detect deviation → Assign ownership → Resolve → Learn** — while preserving PMS, POS, and accounting systems as authoritative systems of record.

The objective is to reduce the time and friction in the "Detect → Assign → Resolve" segment of this cycle by providing structured, integrated recording with real-time exception surfacing.

---

## 3. Scope

### 3.1 In Scope

| Area | Modules | Description |
|------|---------|-------------|
| F&B master data governance | F02 | Products, units, suppliers, prices, recipes, POS mappings |
| Procurement cycle | F03, F04 | Multi-line PO → cumulative goods receipt → exception on shortfall |
| Inventory management | F05, F06, F07 | Stock transfer (paired, idempotent), physical count (session, once-approve), waste recording |
| POS integration | F08 | Sale/cancel events → recipe-versioned theoretical consumption |
| Invoice matching | F09 | Three-way match (PO × GR × invoice) → staged approval |
| Breakfast forecasting | F10 | PMS cover aggregate → versioned standards → preparation suggestions |
| Exception management | F11 | Structured lifecycle: open → acknowledged → in_progress → resolved → closed |
| Analytics | F12 | Formula-based metrics with honest availability |
| Integration operations | F13 | Inbox/outbox, replay, quarantine, migration |
| Governance simulation | F14 | Audit trail, simulated role-based access |
| Operations control | F01 | Prioritized queues: shortcuts, deliveries, approvals, exceptions |

### 3.2 Out of Scope

- Guest invoice requests, billing, folio management.
- Parking, housekeeping, maintenance operations.
- Live bank payment or accounts-payable payment execution.
- Live Microsoft 365 / Dataverse tenant deployment.
- Real PMS, POS, OCR, or payment gateway integrations.
- Production security (Entra ID, Dataverse security roles, network isolation).
- Measured operational benefits or financial savings.
- Multi-property deployment or scale-out decisions.

---

## 4. Constraints and Assumptions

### 4.1 Constraints

| Constraint | Impact |
|-----------|--------|
| Synthetic data only in public/private portfolio repository | No production data can be committed |
| No organizational budget authority | Reference prototype only; production requires separate approval |
| Anonymization requirement | No real client names, addresses, or proprietary details |
| Portfolio governance (GOV-001–011) | All changes must follow established governance rules |

### 4.2 Assumptions

| Assumption | Risk if Invalid |
|-----------|----------------|
| Microsoft Power Platform is the proposed target platform | Alternative platform evaluation required |
| PMS and POS vendors provide API or webhook access | Manual data entry fallback needed |
| Organizational IT can provision Dataverse tenant | Infrastructure blocker |
| Staff can adopt Power Apps canvas applications | Training investment needed |
| Reference prototype localStorage is single-writer | Not a production limitation (Dataverse provides multi-user) |

---

## 5. Success Criteria

### 5.1 Reference Acceptance (Achieved)

| Criterion | Status |
|-----------|--------|
| F01–F14 modules operable via forms (not dependent on scenario buttons) | Achieved — `EVID-FOPS-009` |
| Acceptance tests T01–T12 green | Achieved — Vitest CI |
| Invariant suite green | Achieved — `EVID-FOPS-007` |
| Playwright E2E passing (desktop + mobile) | Achieved — 24/24 executions |
| Scenarios A–F reproducible | Achieved — deterministic PRNG |
| Evidence register claims correctly classified | Achieved — schema-validated |
| Production gates explicitly marked Pending | Achieved — documented |

### 5.2 Pilot Acceptance (Prospective — Pending)

| Criterion | Measurement |
|-----------|------------|
| Single property operational ≥ 4 weeks | Calendar verification |
| At least F03, F04, F10 active | Module usage logs |
| Measured exception detection improvement | Before/after time comparison |
| User satisfaction ≥ 3.5/5.0 on structured survey | Survey instrument |
| No critical blocking exceptions | Exception register review |

### 5.3 Scale Acceptance (Prospective — Pending)

| Criterion | Measurement |
|-----------|------------|
| Pilot ROI positive or non-financial value confirmed | Financial analysis |
| Multi-property architecture validated | Technical review |
| IT security review passed | Security assessment |
| Executive go/no-go approved | Management decision record |

---

## 6. Authority and Governance

**Reference prototype:** Portfolio owner authorizes reference implementation, documentation, and evidence classification within the OpenscienceAI repository.

**Production deployment:** Requires separate organizational authority:
- Budget approval from organizational leadership.
- IT infrastructure approval for Microsoft tenant provisioning.
- Data protection approval (DPIA if required).
- Operational approval from F&B and finance leadership.

No production authority is claimed or simulated in this repository.

---

## 7. Stakeholder Summary

Detailed register and RACI: [`stakeholders-raci.md`](stakeholders-raci.md)

| Stakeholder Group | Interest | Reference Role |
|-------------------|---------|---------------|
| F&B Leadership | Operational control, cost visibility | Consulted (pilot sponsor Pending) |
| Procurement | Order accuracy, supplier management | Consulted |
| Finance / AP | Invoice accuracy, approval controls | Consulted |
| Front Office / Breakfast | Cover accuracy, preparation planning | Consulted |
| IT / Platform | Integration, security, infrastructure | Informed (production blocker owner Pending) |
| Portfolio Engineering | Reference fidelity, evidence integrity | Accountable / Responsible |

---

## 8. Key Deliverables

| Deliverable | Location | Status |
|------------|----------|--------|
| Project charter | This document | Completed |
| Operational research report | [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md) | Completed |
| Architecture blueprint | [`../architecture/`](../architecture/) | Completed |
| Implementation playbook (17 chapters) | [`../implementation/playbook/`](../implementation/playbook/) | Completed |
| Reference workbench (F01–F14) | `src/features/hospitality/foodops/` | Completed + Tested |
| Validation results | [`../documents/13-validation-experimental-results.md`](../documents/13-validation-experimental-results.md) | Completed |
| Evidence register | [`../results/evidence.json`](../results/evidence.json) | Maintained |

---

*Document FOPS-PM-002. Governance: GOV-001, GOV-003, GOV-007, GOV-011.*



---

# Control Plan — FoodOps 365

> **Document ID:** FOPS-PM-008 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference controls + proposed production controls.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

The control plan defines the mechanisms that ensure FoodOps domain operations remain correct, consistent, and auditable over time. It maps each control domain from its reference implementation to its proposed production equivalent and identifies gaps that must be addressed before production deployment.

---

## 2. Control Matrix

| Control Domain | What It Prevents | Reference Mechanism | Production Mapping (Pending) | Evidence |
|---------------|-----------------|--------------------|-----------------------------|----------|
| **Atomic postings** | Partial writes creating phantom stock | Domain command all-or-nothing commit logic | Dataverse `ExecuteTransaction` for multi-entity atomic commits | `EVID-FOPS-001` |
| **Idempotency** | Duplicate event processing creating double entries | External ID + payload hash check; duplicate key rejected | Platform-level idempotency store (Azure Service Bus dedup or Dataverse unique constraint) | `EVID-FOPS-007`, T02 |
| **Outstanding enforcement** | Unauthorized over-receiving beyond PO authorization | Domain guard: receipt qty ≤ PO line remaining | Dataverse business rule or Power Automate pre-condition check | `EVID-FOPS-007` |
| **Role-based access** | Unauthorized operations (e.g., finance approval by kitchen staff) | Simulated role enum in UI — **not a security control** | Entra ID + Dataverse security roles per module (Row-level security for multi-property) | Simulated only |
| **Audit trail** | Untraced changes to operational state | In-memory `auditTrail` array with actor, action, timestamp | Dataverse native auditing + custom `AuditEntry` table | Architecture |
| **Three-way match** | Premature invoice approval for disputed deliveries | `approveInvoiceSimulated` blocked when open exceptions exist | Power Automate condition check in approval flow | `EVID-FOPS-004` |
| **Count double-post prevention** | Double stock adjustment from repeated approval | Status transition guard: submitted → approved_posted (once only) | Dataverse status field with business rule preventing re-approval | `EVID-FOPS-007` |
| **Outbox isolation** | Notification failure corrupting domain state | Domain commits before notification dispatch; outbox retry is independent | Async notification via Service Bus or Power Automate with dead-letter handling | `EVID-FOPS-005` |
| **Document quarantine** | Invalid supplier documents entering processing pipeline | Validation on ingest; failed documents get `DOCUMENT_ATTACHMENT_FAIL` exception | AI Builder validation + quarantine queue + manual review workflow | `EVID-FOPS-008` |
| **Analytics honesty** | Misleading KPIs from missing denominators | `computeFoodOpsAnalytics` returns "unavailable" when denominators are missing | Power BI measures with `IF ISBLANK` / `DIVIDE(x, y, BLANK())` patterns | `EVID-FOPS-010` |
| **Evidence integrity** | Inflated or misclassified claims | JSON SSOT (`evidence.json`) with CI schema validation | Organizational evidence governance process | CI-validated |
| **Privacy** | PII exposure in public artifacts | Zero PII in synthetic fixtures; automated privacy audit | GDPR-compliant data flows with PII minimization at integration boundary | `EVID-HOSP-009` |

---

## 3. Control Verification Schedule

| Control | Verification Method | Frequency | Responsible |
|---------|-------------------|-----------|-------------|
| Atomic postings | Vitest T03 (failure injection) | Every CI run | Automated |
| Idempotency | Vitest T02 (replay) | Every CI run | Automated |
| Outstanding enforcement | Vitest invariants (cumulative outstanding) | Every CI run | Automated |
| Three-way match | Vitest T01 (shortfall + match) | Every CI run | Automated |
| Count double-post | Vitest invariants (double-approve) | Every CI run | Automated |
| Outbox isolation | Vitest T12 (notification failure) | Every CI run | Automated |
| Document quarantine | Vitest T09 (invalid document) | Every CI run | Automated |
| Analytics honesty | Vitest + Playwright WF11 | Every CI run | Automated |
| Privacy | Privacy audit test suite | Every CI run | Automated |
| Evidence integrity | Evidence schema validation | Every CI run | Automated |
| Role-based access | Manual review (reference is simulated only) | Per release | Portfolio engineering |

---

## 4. Gap Analysis: Reference → Production

| Control | Reference Status | Production Gap | Priority |
|---------|:----------------:|---------------|:--------:|
| Atomic postings | Implemented + Tested | Dataverse transaction wrapping required | High |
| Idempotency | Implemented + Tested | Platform-level dedup store required | High |
| Role-based access | **Simulated only** | Full Entra ID + Dataverse security implementation | **Critical** |
| Audit trail | Implemented (in-memory) | Persistent Dataverse audit configuration | High |
| Data encryption | None (browser local) | Dataverse managed encryption + TLS 1.3 | **Critical** |
| Network security | None (local app) | Virtual network integration + firewall rules | High |
| Backup / DR | None (ephemeral demo) | Dataverse backup + geo-redundancy | High |

---

## 5. Limitations

- Reference controls verify domain logic correctness, not production infrastructure security.
- Production control mappings are proposed, not implemented or tested.
- Control verification in the reference is fully automated; production may require both automated and manual verification.
- The gap analysis identifies what must be built for production but does not estimate effort or timeline.

---

*Document FOPS-PM-008. Governance: GOV-005, GOV-009, GOV-010.*



---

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



---

# Lessons Learned (Reference Delivery)

**Retrospective of portfolio Phase 7 / 7.1 — not hotel production retrospective.**

1. Scaffold documentation files ≠ completed playbook chapters.
2. Scenario buttons are not a substitute for operable module forms.
3. Acceptance test IDs must preserve original intent (T09 ≠ snapshot schema).
4. Multi-status requirement matrices prevent over-claiming “Implemented”.
5. Persistence hydration (id sequences) is easy to miss until import/reload tests exist.



---

# Requirements Traceability Matrix — FoodOps 365

> **Document ID:** FOPS-PM-009 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference traceability — statuses are independent per dimension.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

This Requirements Traceability Matrix (RTM) tracks each FoodOps requirement from its source through domain implementation, UI delivery, test verification, reference acceptance, and production readiness. Statuses are **independent** — a module having a UI implementation does not imply it is Accepted; a test passing does not imply production readiness.

Full multi-status matrix with E2E case inventory: [`../results/implementation-matrix.md`](../results/implementation-matrix.md)

---

## 2. Module Requirements Traceability

| Req ID | Source | Module | Documented | Domain | UI | Tested | Accepted (Ref) | Production | Key Evidence |
|--------|--------|--------|:----------:|:------:|:--:|:------:|:--------------:|:----------:|-------------|
| RQ-F01 | Phase 7 §7 | F01 Operations Center | Yes | Yes | Queues + nav | SMOKE01 | Yes | `Pending` | Module panels |
| RQ-F02 | Phase 7 §7 | F02 Master Data | Yes (ch.5) | upsert commands | Tabs: products/suppliers/prices/recipes/POS | WF/unit | Yes | `Pending` | F02 tabs |
| RQ-F03 | Phase 7 §7 | F03 Procurement | Yes (ch.9) | Multi-line PO + supplier | Draft lines + supplier select | **WF01** | Yes | `Pending` | createPurchaseOrder |
| RQ-F04 | Phase 7 §7 | F04 Receiving | Yes (ch.9) | Cumulative outstanding | Select PO + accept/reject | **WF01** | Yes | `Pending` | `EVID-FOPS-001` |
| RQ-F05 | Phase 7 §7 | F05 Stock/Transfer | Yes (ch.11) | Paired + idempotent | Transfer form + ledger | **WF02** | Yes | `Pending` | `EVID-FOPS-007` |
| RQ-F06 | Phase 7 §7 | F06 Physical Count | Yes (ch.11) | Sync/offline/once | Location + product select | **WF03** | Yes | `Pending` | `EVID-FOPS-007` |
| RQ-F07 | Phase 7 §7 | F07 Waste | Yes (ch.11) | Cost/evidence | Full form | **WF04** | Yes | `Pending` | postWaste |
| RQ-F08 | Phase 7 §7 | F08 POS/Recipes | Yes (ch.7) | Cancel/quarantine | Sale/cancel forms | **WF05** | Yes | `Pending` | `EVID-FOPS-002` |
| RQ-F09 | Phase 7 §7 | F09 Invoices | Yes (ch.10) | Select PO/GR + edit lines | Editable match UI | **WF06** | Yes | `Pending` | `EVID-FOPS-004` |
| RQ-F10 | Phase 7 §7 | F10 Breakfast | Yes (ch.8/12) | Standards + service date | Configurable standards | **WF07** | Yes | `Pending` | `EVID-FOPS-003` |
| RQ-F11 | Phase 7 §7 | F11 Exceptions | Yes (ch.13) | Owner/evidence/lifecycle | Assign + resolve + evidence | **WF08** | Yes | `Pending` | Exception FSM |
| RQ-F12 | Phase 7 §7 | F12 Analytics | Yes (ch.14) | Honest availability | Formulas + n/a | **WF11** + unit | Yes | `Pending` | `EVID-FOPS-010` |
| RQ-F13 | Phase 7 §7 | F13 Integration | Yes (ch.16) | Replay/reconcile | Inbox controls | T09/T12 | Yes | `Pending` | `EVID-FOPS-005`, `EVID-FOPS-008` |
| RQ-F14 | Phase 7 §7 | F14 Governance | Yes (ch.15) | Audit + sim roles | Banners + audit | SMOKE | Yes | `Pending` | Audit trail |

---

## 3. Acceptance Test Traceability

| Test ID | Requirement | Hypothesis | Domain Command(s) | E2E Coverage | Evidence |
|---------|------------|-----------|-------------------|:------------:|----------|
| T01 | RQ-F03, RQ-F04, RQ-F09 | H4 (three-way match) | createPO, postGoodsReceipt, threeWayMatch, approveInvoice | WF01, WF06 | `EVID-FOPS-004` |
| T02 | RQ-F05 | Idempotency | transferStock (replay) | — | `EVID-FOPS-007` |
| T03 | RQ-F04 | H1 (atomic receipt) | postGoodsReceipt (failure injection) | — | `EVID-FOPS-001` |
| T04 | RQ-F08 | H2 (cancel reversal) | applyPosSale (cancel) | WF05 | `EVID-FOPS-002` |
| T05 | RQ-F08 | Quarantine | applyPosSale (unmapped) | — | FM-09 |
| T06 | RQ-F08 | H2 (version retention) | applyPosSale (cancel + version check) | — | `EVID-FOPS-002` |
| T07 | RQ-F05 | Transfer guards | transferStock (qty + auth) | WF02 | `EVID-FOPS-007` |
| T08 | RQ-F06 | Count integrity | createCount, submitCount, approveCount | WF03 | `EVID-FOPS-007` |
| T09 | RQ-F13 | Document quarantine | ingestSupplierDocument | — | `EVID-FOPS-008` |
| T10 | RQ-F14 | Tenant isolation | cross-property operation | — | Domain guard |
| T11 | RQ-F10 | H3 (read-only forecast) | forecastBreakfast | WF07 | `EVID-FOPS-003` |
| T12 | RQ-F13 | H5 (outbox isolation) | domain action + notification failure | — | `EVID-FOPS-005` |

---

## 4. Cross-Cutting Requirements

| Requirement | Mechanism | Test | Status |
|-------------|----------|------|--------|
| Integer-cent arithmetic | `src/lib/currency.ts` (ADR-0001) | `EVID-HOSP-002` | Tested |
| Deterministic synthetic data | PRNG Seed = 42 (ADR-0002) | `EVID-HOSP-005` | Tested |
| Zero PII in fixtures | Anonymization + privacy audit | `EVID-HOSP-009` | Tested |
| Human-in-the-loop for financial actions | ADR-0003 | Approval simulation | Tested (reference) |
| Evidence classification accuracy | JSON schema + CI validation | Schema enforcement | Tested |

---

## 5. Traceability Gap: Reference → Production

| Requirement Area | Reference Coverage | Production Gap |
|-----------------|:------------------:|---------------|
| Functional modules F01–F14 | Full (domain + UI + E2E) | Power Apps canvas app development required |
| Domain invariants | Full (Vitest + Playwright) | Re-verification on Dataverse + Power Automate |
| Authentication / authorization | Simulated only | Entra ID + Dataverse roles — full implementation |
| Live integrations (PMS/POS/OCR) | Synthetic adapters | Vendor connector development — `Pending` |
| Performance / scale | Not tested | Load testing with production-volume data |
| Data migration | Not applicable | Master data migration plan |

---

## 6. Limitations

- Statuses are assessed independently per dimension; "Implemented in UI" does not imply "Tested" or "Accepted."
- Production column is uniformly `Pending` — no production deployment has occurred.
- Traceability to original requirements uses Phase 7 section references; a formal requirements management tool is not in use.
- E2E coverage column indicates Playwright test case coverage, not exhaustive path coverage.

---

*Document FOPS-PM-009. Governance: GOV-003, GOV-010.*



---

# Risk Register — FoodOps 365

> **Document ID:** FOPS-PM-004 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference + prospective risk assessment.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Risk Assessment Methodology

Risks are assessed on two dimensions:

- **Likelihood:** Low (unlikely in normal operations), Medium (plausible under common conditions), High (expected or already observed).
- **Impact:** Low (minor inconvenience), Medium (operational disruption, recoverable), High (significant operational or financial damage), Critical (irreversible harm, legal exposure, or reputation damage).

**Risk Level** is derived from the intersection of likelihood and impact. Risks with High or Critical impact receive active response strategies regardless of likelihood.

---

## 2. Risk Register

| ID | Risk Description | Category | Likelihood | Impact | Risk Level | Response Strategy | Owner | Status |
|----|-----------------|----------|-----------|--------|-----------|------------------|-------|--------|
| R1 | Reference prototype mistaken for production system by external reviewer or recruiter | Reputational | Medium | High | **High** | Classification banners on every page and UI; evidence categories enforce distinction; documentation clearly labels "Implemented in Prototype" vs. production. Regular review of all public-facing text. | Portfolio engineering | Mitigated (ongoing) |
| R2 | Confidentiality leak of real client data in repository | Legal / Compliance | Low | Critical | **High** | Full anonymization; synthetic data only (Seed = 42); automated privacy audit in CI (`EVID-HOSP-009`); no real names, addresses, brands, or endpoints. Manual review before any public release. | Portfolio engineering | Mitigated |
| R3 | Integration assumptions prove incorrect when engaging with real PMS/POS vendors | Technical | High | High | **High** | All integrations explicitly marked `Pending`; no live endpoints committed; fallback manual-entry paths designed for every integration point; adapter pattern allows swapping connectors without domain model changes. | Portfolio eng + IT (Pending) | Accepted — requires production validation |
| R4 | localStorage data loss in reference prototype (browser storage cleared or corrupted) | Technical | Medium | Medium | **Medium** | Export/import functionality with schema validation; documented limitation; production deployment uses Dataverse persistence with backup. Users are informed that reference data is ephemeral. | Portfolio engineering | Accepted |
| R5 | Scope creep into front-office, housekeeping, or other non-F&B domains | Project | Medium | Medium | **Medium** | Explicit out-of-scope list in charter; scope change control process defined; all additions require documented justification and evidence register update. | Portfolio engineering | Mitigated |
| R6 | Pilot fails to demonstrate measurable operational benefit after investment | Business | Medium | High | **High** | Define measurable success criteria before pilot (not after); conduct baseline measurement; set minimum acceptable improvement threshold; build abort criteria into Gate 5–6 decision framework. | F&B leadership (Pending) | Open — requires production baseline |
| R7 | Licensing cost exceeds organizational budget appetite or expected range | Financial | Medium | High | **High** | Conduct TCO analysis with actual vendor pricing (not illustrative figures); compare against status quo and alternatives; require formal budget approval before procurement commitment. | Finance / IT (Pending) | Open — requires pricing assessment |
| R8 | Organizational change resistance during staff adoption of new processes | Organizational | Medium | Medium | **Medium** | Incremental module rollout (not big-bang); identify and empower operational champions; start with early-win modules (breakfast planning — most visible improvement); provide adequate training time. | F&B leadership (Pending) | Open — production planning phase |
| R9 | Dataverse storage limits constrain operational history retention | Technical | Low | Medium | **Low** | Archive strategies for historical data beyond retention period; monitor storage consumption proactively; Dataverse capacity planning in Gate 1 assessment. | IT (Pending) | Open — production planning phase |
| R10 | Key personnel dependency — portfolio owner as single knowledge holder | Organizational | Medium | High | **High** | Comprehensive documentation (this document library); playbook and dossier enable knowledge transfer; open-science reproducibility principles ensure anyone can rebuild from source; `npm test` and `npm run build` as verification gates. | Portfolio engineering | Mitigated (documentation) |

---

## 3. Risk Response Tracking

| ID | Last Reviewed | Response Effectiveness | Next Action |
|----|:------------:|----------------------|-------------|
| R1 | 2026-12-13 | Effective — banners and evidence classifications in place | Continue monitoring public-facing text |
| R2 | 2026-12-13 | Effective — CI privacy audit passing | Maintain automated checks |
| R3 | 2026-12-13 | N/A — no production validation yet | Activate when vendor engagement begins |
| R4 | 2026-12-13 | Adequate — export/import functional | No change needed for reference |
| R5 | 2026-12-13 | Effective — scope controlled through charter | Review if new features requested |
| R6 | 2026-12-13 | N/A — no pilot initiated | Define success criteria before Gate 0 approval |
| R7 | 2026-12-13 | N/A — no pricing assessment conducted | Initiate with vendor pricing when Gate 0 approved |
| R8 | 2026-12-13 | N/A — no adoption attempted | Plan champion program when pilot approved |
| R9 | 2026-12-13 | N/A — no Dataverse environment | Include in Gate 1 capacity planning |
| R10 | 2026-12-13 | Partially effective — documentation extensive but untested by another engineer | Consider knowledge transfer session |

---

## 4. Risk Heat Map

```
              Low Impact     Medium Impact     High Impact     Critical
High L.       —              —                 R3              —
Medium L.     —              R4, R5, R8, R9    R1, R6, R7, R10 R2(Low L.)
Low L.        —              —                 —               —
```

---

## 5. Limitations

- Risk ratings are based on expert judgment within the reference program context.
- Production risks (R6–R9) have not been validated through organizational engagement.
- Likelihood and impact may change as the program progresses toward production.
- This register does not replace a formal organizational risk management process.

---

*Document FOPS-PM-004. Governance: GOV-005, GOV-006, GOV-009.*



---

# Stakeholder Register & RACI — FoodOps 365

> **Document ID:** FOPS-PM-007 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective / anonymized. No real personal names or organizational positions.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Stakeholder Register

Stakeholders are identified by functional role, not by name or specific organizational position. This register applies to both the reference delivery (completed) and the prospective production deployment.

| ID | Stakeholder Role | Interest Area | Influence | Current Engagement Level | Desired Engagement (Production) |
|----|-----------------|--------------|-----------|------------------------|---------------------------------|
| SH-01 | Property F&B Leadership | Operational control, cost visibility, exception resolution | High | Consulted (operational discovery) | Pilot sponsor — Accountable |
| SH-02 | Procurement Team | Order accuracy, supplier management, delivery efficiency | High | Consulted (domain requirements) | Process owner for F03–F04, F09 |
| SH-03 | Finance / Accounts Payable | Invoice accuracy, approval controls, payment readiness | High | Consulted (domain requirements) | Control owner for F09, F14 |
| SH-04 | Front Office / Breakfast Team | Cover accuracy, preparation planning, guest satisfaction | Medium | Consulted (operational discovery) | Data consumer for F10; feedback provider |
| SH-05 | IT / Platform Team | Integration, security, infrastructure, compliance | High | Informed | Production blocker owner — Responsible for infrastructure |
| SH-06 | Executive Sponsor (Pending) | Strategic alignment, budget authority, go/no-go decisions | Very High | Not engaged | Decision maker at Gates 0 and 6 |
| SH-07 | Portfolio Engineering | Reference fidelity, evidence integrity, documentation quality | Medium | Accountable / Responsible | Advisory / knowledge transfer |
| SH-08 | Kitchen / Service Staff | Daily operational use of breakfast suggestions, waste recording | Low-Medium | Informed (via observations) | End user — training recipient |
| SH-09 | External Suppliers | Delivery accuracy, invoice processing | Low | Not engaged | Indirect — impacted by improved receiving accuracy |

---

## 2. Stakeholder Engagement Analysis

```mermaid
quadrantChart
    title Stakeholder Influence vs Interest
    x-axis Low Interest --> High Interest
    y-axis Low Influence --> High Influence
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor
    quadrant-4 Keep Informed
    SH-06 Executive Sponsor: [0.7, 0.95]
    SH-01 F&B Leadership: [0.85, 0.8]
    SH-05 IT Platform: [0.5, 0.75]
    SH-02 Procurement: [0.8, 0.65]
    SH-03 Finance: [0.75, 0.65]
    SH-04 Front Office: [0.6, 0.4]
    SH-07 Portfolio Eng: [0.9, 0.35]
    SH-08 Kitchen Staff: [0.5, 0.2]
    SH-09 Suppliers: [0.2, 0.15]
```

---

## 3. RACI Matrix — Reference Delivery (Completed)

| Activity | Portfolio Eng (SH-07) | F&B Leadership (SH-01) | Procurement (SH-02) | Finance (SH-03) | IT (SH-05) |
|----------|:----:|:----:|:----:|:----:|:----:|
| Operational discovery & charter | **A/R** | C | C | C | I |
| Domain model design | **A/R** | C | C | C | I |
| UI workbench development | **R** | C | C | C | I |
| Test suite development | **A/R** | I | I | I | I |
| Evidence classification | **A/R** | C | I | I | I |
| Documentation & playbook | **A/R** | C | C | C | I |
| PDF export & presentation | **R** | C | I | I | I |

**A** = Accountable | **R** = Responsible | **C** = Consulted | **I** = Informed

---

## 4. RACI Matrix — Production Deployment (Prospective)

| Activity | Portfolio Eng (SH-07) | F&B Leadership (SH-01) | Procurement (SH-02) | Finance (SH-03) | IT (SH-05) | Executive (SH-06) |
|----------|:----:|:----:|:----:|:----:|:----:|:----:|
| Gate 0: Project approval | I | C | C | C | C | **A** |
| Gate 1: Infrastructure provisioning | C | I | I | I | **A/R** | I |
| Gate 2–4: Integration development | C | C | C | C | **A/R** | I |
| Pilot deployment | C | **A** | C | C | **R** | I |
| Baseline measurement | C | **A/R** | C | C | I | I |
| Pilot evaluation | C | **R** | C | C | C | **A** |
| Gate 6: Scale decision | I | C | C | C | C | **A** |
| Knowledge transfer | **R** | I | I | I | C | I |

---

## 5. Communication Protocol

| Stakeholder | Communication Method | Frequency | Content |
|-------------|---------------------|-----------|---------|
| Executive Sponsor | Formal presentation | Per gate milestone | Gate readiness, risks, go/no-go inputs |
| F&B Leadership | Working session | Bi-weekly during pilot | Module adoption, user feedback, issue triage |
| IT / Platform | Technical review | As needed | Integration design, security review, infrastructure |
| Procurement / Finance | Process workshop | Monthly during build | Workflow validation, exception handling rules |
| Kitchen / Service Staff | Training session | Pre-pilot + refresher | Module usage, waste recording, breakfast planning |
| Portfolio (reference) | Documentation updates | Per release | Evidence register, validation results, documentation |

---

## 6. Limitations

- All stakeholder roles are anonymized — no real names or organizational positions are disclosed.
- Engagement levels for production stakeholders are desired states, not confirmed commitments.
- The RACI matrix for production is a proposed framework; organizational confirmation is required.
- Communication protocol assumes standard organizational processes; actual communication channels depend on organizational norms.

---

*Document FOPS-PM-007. Governance: GOV-007, GOV-011.*



---

# TCO & ROI Sensitivity Model — FoodOps 365

> **Document ID:** FOPS-PM-003 | **Version:** 1.1 | **Date:** 2026-12-14  
> **Classification:** Illustrative financial model — **ALL FIGURES ARE SYNTHETIC**. No measured savings, actual vendor pricing, or organizational budget commitments.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)  
> **Verification:** `node scripts/verify-financial-models.mjs` (Phase 9.3)

---

## 1. Purpose

This document provides transparent CAPEX/OPEX/TCO formulas and three-scenario sensitivity tables for evaluating the FoodOps 365 investment. Figures are **SYNTHETIC illustrative euros** that demonstrate methodology — not achieved results.

**Decision rule:** Do not approve scale-out without Gate 5–6 measurements. This repository does not contain those measurements.

---

## 2. Cost Categories and Formulas

### 2.1 CAPEX (One-Time Investment)

```
CAPEX_total = Integration_dev + Change_mgmt

Where:
  Integration_dev = PMS_connector + POS_connector + OCR_optional + Testing_QA
  Change_mgmt     = Training_design + Training_delivery + Process_documentation
```

### 2.2 OPEX (Annual Recurring)

```
OPEX_annual = Licensing + Storage + Maintenance

Where:
  Licensing   = Seats × Price_per_seat_annual
  Storage     = Base_capacity_cost + max(0, (Data_volume_GB - Included_GB)) × Per_GB_overage
  Maintenance = Support_hours × Blended_rate
```

### 2.3 TCO Formula

```
TCO(n years) = CAPEX_total + (OPEX_annual × n)
```

OPEX is assumed flat across years unless a known escalation is introduced.

### 2.4 ROI Formula (Same Evaluation Horizon)

Benefits and costs are evaluated over the **same** horizon `n` years:

```
Total_benefits(n) = Annual_gross_benefit × n
Total_costs(n)    = CAPEX_total + (OPEX_annual × n)
ROI(n)            = (Total_benefits(n) − Total_costs(n)) / Total_costs(n) × 100%
```

### 2.5 Simple Payback (Initial Investment vs Recurring Net Cash)

```
Net_annual_cash   = Annual_gross_benefit − OPEX_annual
Payback_months    = CAPEX_total / (Net_annual_cash / 12)   if Net_annual_cash > 0
Payback_months    = Never (no finite payback)              if Net_annual_cash ≤ 0
```

Payback uses **initial CAPEX only** (not Year-1 TCO) and **recurring net** cash after OPEX. When recurring net benefit is zero or negative, report **Never** — do not divide by a non-positive cash flow.

> **CRITICAL:** `Annual_gross_benefit` is UNKNOWN. Gate 5–6 measurement is required. Scenario tables below use SYNTHETIC ILLUSTRATIVE benefits only.

---

## 3. CAPEX Scenario Tables

All figures in euros (€). **SYNTHETIC — not vendor quotes or organizational budgets.**

### 3.1 Integration Development

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| PMS connector (cover aggregates) | 18 000 | 12 000 | 6 000 | Vendor API availability: poor / standard / excellent |
| POS connector (webhooks + HMAC) | 15 000 | 10 000 | 5 000 | POS vendor cooperation and event schema maturity |
| OCR / AI Builder (optional) | 12 000 | 6 000 | 0 | Optional; manual entry fallback always available |
| Testing & QA | 8 000 | 5 000 | 3 000 | Proportional to integration complexity |
| **Integration subtotal** | **53 000** | **33 000** | **14 000** | |

### 3.2 Change Management

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Training material design | 4 000 | 2 500 | 1 500 | Complexity of training curriculum |
| Training delivery (10 staff) | 3 000 | 2 000 | 1 000 | 2–4 sessions × facilitator cost |
| Process documentation update | 1 500 | 1 000 | 500 | Operational SOP revision |
| **Change mgmt subtotal** | **8 500** | **5 500** | **3 000** | |

### 3.3 Total CAPEX

| Scenario | Integration | Change Mgmt | **Total CAPEX** |
|----------|:-----------:|:-----------:|:---------------:|
| Conservative | 53 000 | 8 500 | **61 500** |
| Base | 33 000 | 5 500 | **38 500** |
| Optimistic | 14 000 | 3 000 | **17 000** |

---

## 4. OPEX Scenario Tables (Annual)

All figures in euros per year (€/yr). **SYNTHETIC — based on published list pricing patterns.**

### 4.1 Licensing

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Power Apps per-user (10 seats) | 12 000 | 8 400 | 4 800 | €100/€70/€40 per user per month (illustrative tiers) |
| Power Automate (included or add-on) | 2 400 | 1 200 | 0 | Included in some license tiers |
| **Licensing subtotal** | **14 400** | **9 600** | **4 800** | |

### 4.2 Storage

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Dataverse base capacity | 1 200 | 960 | 480 | Included capacity varies by plan |
| Overage (transaction growth) | 1 200 | 480 | 0 | Depends on transaction volume |
| **Storage subtotal** | **2 400** | **1 440** | **480** | |

### 4.3 Maintenance

| Component | Conservative | Base | Optimistic | Basis |
|-----------|:-----------:|:----:|:----------:|-------|
| Support & minor enhancements | 6 000 | 3 600 | 2 400 | 10–25 hours/month × blended rate |
| Platform updates & patches | 1 200 | 600 | 0 | Managed platform reduces patching |
| **Maintenance subtotal** | **7 200** | **4 200** | **2 400** | |

### 4.4 Total Annual OPEX

| Scenario | Licensing | Storage | Maintenance | **Total OPEX** |
|----------|:---------:|:-------:|:-----------:|:--------------:|
| Conservative | 14 400 | 2 400 | 7 200 | **24 000** |
| Base | 9 600 | 1 440 | 4 200 | **15 240** |
| Optimistic | 4 800 | 480 | 2 400 | **7 680** |

---

## 5. TCO Projections

### 5.1 Year 1 TCO (CAPEX + first year OPEX)

| Scenario | CAPEX | OPEX Y1 | **TCO Year 1** |
|----------|:-----:|:-------:|:--------------:|
| Conservative | 61 500 | 24 000 | **85 500** |
| Base | 38 500 | 15 240 | **53 740** |
| Optimistic | 17 000 | 7 680 | **24 680** |

### 5.2 3-Year TCO

| Scenario | CAPEX | OPEX × 3 | **TCO 3-Year** |
|----------|:-----:|:--------:|:--------------:|
| Conservative | 61 500 | 72 000 | **133 500** |
| Base | 38 500 | 45 720 | **84 220** |
| Optimistic | 17 000 | 23 040 | **40 040** |

### 5.3 5-Year TCO

| Scenario | CAPEX | OPEX × 5 | **TCO 5-Year** |
|----------|:-----:|:--------:|:--------------:|
| Conservative | 61 500 | 120 000 | **181 500** |
| Base | 38 500 | 76 200 | **114 700** |
| Optimistic | 17 000 | 38 400 | **55 400** |

---

## 6. ROI Sensitivity (Illustrative)

### 6.1 Break-Even Conditions

**Year-1 ROI ≥ 0%** requires `Annual_gross_benefit ≥ TCO(1)`:

| Scenario | Year 1 TCO | Required Annual Gross Benefit |
|----------|:----------:|:-----------------------------:|
| Conservative | 85 500 | ≥ €85 500 |
| Base | 53 740 | ≥ €53 740 |
| Optimistic | 24 680 | ≥ €24 680 |

**Finite payback** requires `Annual_gross_benefit > OPEX_annual` (positive recurring net cash):

| Scenario | Annual OPEX | Minimum Gross Benefit for Finite Payback |
|----------|:----------:|:----------------------------------------:|
| Conservative | 24 000 | > €24 000 |
| Base | 15 240 | > €15 240 |
| Optimistic | 7 680 | > €7 680 |

### 6.2 Base Scenario — Recalculated Year-1 Table

**WARNING: Benefit figures are SYNTHETIC ILLUSTRATIONS — not measured outcomes.**

Constants: CAPEX = €38 500 · OPEX = €15 240 · TCO(1) = €53 740.

| Annual Gross Benefit (SYNTHETIC) | Total Costs Y1 | ROI(1) | Net Annual Cash | Payback (months) |
|:--------------------------------:|:--------------:|:------:|:---------------:|:----------------:|
| €0 | 53 740 | **−100%** | −15 240 | **Never** |
| €15 000 | 53 740 | **−72%** | −240 | **Never** |
| €30 000 | 53 740 | **−44%** | 14 760 | **31** |
| €54 000 | 53 740 | **+0%** | 38 760 | **12** |
| €80 000 | 53 740 | **+49%** | 64 760 | **7** |

Notes:

- ROI(1) = `(Benefit − 53 740) / 53 740`.
- Payback = `38 500 / (Net_annual / 12)` when Net_annual > 0; otherwise **Never**.
- Prior revision incorrectly implied a finite payback at €15 000 despite negative net cash — corrected in Phase 9.3.

### 6.3 Multi-Horizon ROI at €80 000 Synthetic Annual Benefit (Base Costs)

| Horizon | Total Benefits | Total Costs | ROI(n) |
|:-------:|:--------------:|:-----------:|:------:|
| 1 year | 80 000 | 53 740 | **+49%** |
| 3 years | 240 000 | 84 220 | **+185%** |
| 5 years | 400 000 | 114 700 | **+249%** |

### 6.4 Sensitivity Observations

1. **If measured benefit = €0**, ROI is −100% at Year 1 and payback is Never.
2. **If benefit ≤ OPEX**, payback is Never even if Year-1 ROI appears less negative than −100%.
3. **If integration costs double**, base CAPEX rises to ~€71 500 and TCO(1) to ~€86 740; break-even benefit rises accordingly.
4. **Same-horizon discipline** prevents mixing one-year benefits with multi-year costs (or the reverse).

---

## 7. Decision Framework

| Decision Point | Gate | Condition | Action |
|---------------|------|-----------|--------|
| Proceed to pilot? | 0 | Sponsorship + budget range tolerance | Authorize Gate 1 infrastructure |
| Commit integration spend? | 1 | Licensing assessment with actual pricing | Authorize connector development |
| Continue pilot? | 3 | ≥2 integrations functional + no critical blockers | Continue to measurement |
| Scale decision? | 5–6 | Measured net annual cash > 0 and ROI(n) acceptable to sponsor | Authorize multi-property planning |
| Abort? | Any | Measured benefit ≪ OPEX or critical adoption failure | Document lessons; preserve reference |

---

## 8. Limitations

- **All figures are synthetic illustrations.** No vendor quotes, organizational budgets, or measured outcomes.
- **Benefit assumptions are hypothetical.** Production measurement is mandatory.
- **OPEX assumed flat.** Real costs may escalate.
- **Single-property model.** Multi-property TCO needs separate analysis.
- **No discount rate / NPV.** Organizational WACC would be required for discounted cash flow.
- **Verification:** run `node scripts/verify-financial-models.mjs` after edits.

---

*Document FOPS-PM-003 v1.1. Governance: GOV-002, GOV-005, GOV-006. Never present these figures as achieved results.*



---

# Scope, WBS & Implementation Roadmap — FoodOps 365

> **Document ID:** FOPS-PM-006 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective plan aligned to Phase 7 delivery waves and production gate model.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Work Breakdown Structure

### 1.1 Reference Delivery (Completed)

```
1.0 Reference Delivery
├── 1.1 Discovery & Charter
│   ├── 1.1.1 Operational immersion and direct observation (EVID-FOPS-006)
│   ├── 1.1.2 Stakeholder consultation (anonymized roles)
│   ├── 1.1.3 Problem statement formulation
│   ├── 1.1.4 Charter drafting (charter.md)
│   ├── 1.1.5 Scope definition (in/out boundaries)
│   └── 1.1.6 SIPOC boundary analysis (sipoc.md)
├── 1.2 Domain Model & Fixtures
│   ├── 1.2.1 Entity design (types.ts — ~30 entity types)
│   ├── 1.2.2 Seed data generation (PRNG Seed = 42, EVID-HOSP-005)
│   ├── 1.2.3 Module manifest definition (module-manifest.json)
│   ├── 1.2.4 Data dictionary (data-dictionary.md)
│   └── 1.2.5 Unit conversion and micro-unit conventions
├── 1.3 Core Operations (Waves A–D)
│   ├── 1.3.1 Procurement: createPurchaseOrder, submitPO, approvePO
│   ├── 1.3.2 Receiving: postGoodsReceipt (atomic, cumulative outstanding)
│   ├── 1.3.3 Stock: transferStock (paired, idempotent)
│   ├── 1.3.4 Counts: createCountSession, submitCount, approveCount
│   ├── 1.3.5 Waste: postWaste (cost attribution, evidence)
│   ├── 1.3.6 POS: applyPosSale, handleCancel, quarantineUnmapped
│   ├── 1.3.7 Invoices: threeWayMatchInvoice, approveInvoiceSimulated
│   ├── 1.3.8 Breakfast: forecastBreakfast (read-only, standards-driven)
│   ├── 1.3.9 Exceptions: createException, assignOwner, resolve, close
│   └── 1.3.10 Analytics: computeFoodOpsAnalytics (honest availability)
├── 1.4 Workbench UI (Wave E)
│   ├── 1.4.1 Module panels F01–F14 with form/table interaction
│   ├── 1.4.2 Input validation and user feedback
│   ├── 1.4.3 Role simulation (UI convenience, not security)
│   └── 1.4.4 Persistence: save/reload/import with schema validation
├── 1.5 Documentation (Wave F)
│   ├── 1.5.1 Technical playbook chapters 1–17
│   ├── 1.5.2 Executive presentation slides 1–12
│   ├── 1.5.3 Project management dossier documents
│   ├── 1.5.4 Process models (SIPOC, BPMN, as-is/to-be, exception FSM)
│   └── 1.5.5 PDF export scripts (export-foodops-pdfs.mjs)
├── 1.6 Verification (Wave G / Phase 7.1)
│   ├── 1.6.1 Acceptance tests T01–T12 (acceptance.test.ts)
│   ├── 1.6.2 Invariant suite (invariants.test.ts, EVID-FOPS-007)
│   ├── 1.6.3 Playwright E2E: 12 cases × 2 viewports (EVID-FOPS-009)
│   ├── 1.6.4 Multi-status implementation matrix
│   ├── 1.6.5 Phase 7.1 gap analysis and resolution
│   └── 1.6.6 Evidence register classification and schema validation
└── 1.7 Documentation Polish (Phase 9.2)
    ├── 1.7.1 Document library creation (documents/ directory)
    ├── 1.7.2 Existing document expansion to professional substance
    └── 1.7.3 Navigation and cross-referencing updates
```

### 1.2 Production Deployment (Prospective — All Pending)

```
2.0 Production Deployment
├── 2.1 Gate 0: Management Approval & Budget
│   ├── 2.1.1 Formal project sponsorship
│   ├── 2.1.2 Budget range approval (see TCO sensitivity)
│   └── 2.1.3 Pilot property selection
├── 2.2 Gate 1: Infrastructure Provisioning
│   ├── 2.2.1 Microsoft 365 licensing assessment
│   ├── 2.2.2 Dataverse tenant provisioning (dev/test/prod)
│   ├── 2.2.3 Entra ID configuration (users, roles, MFA)
│   └── 2.2.4 ALM: solution packaging, CI/CD, source control
├── 2.3 Gate 2–4: Integration & Build
│   ├── 2.3.1 PMS connector: cover aggregate API or webhook
│   ├── 2.3.2 POS connector: sale/cancel webhook + HMAC
│   ├── 2.3.3 Invoice OCR (optional AI Builder)
│   ├── 2.3.4 Power Apps canvas app development (F01–F14)
│   ├── 2.3.5 Power Automate flow implementation (FL-01–FL-10)
│   └── 2.3.6 Integration testing with production-like data
├── 2.4 Gate 5: Pilot Measurement
│   ├── 2.4.1 Baseline metric collection (before state)
│   ├── 2.4.2 Single-property pilot deployment (≥ 4 weeks)
│   ├── 2.4.3 Before/after comparison (exception time, stock variance)
│   ├── 2.4.4 User acceptance testing (5+ operational users)
│   └── 2.4.5 Pilot results report
└── 2.5 Gate 6: Scale Decision
    ├── 2.5.1 Pilot results evaluation (ROI, adoption, satisfaction)
    ├── 2.5.2 Multi-property readiness assessment
    └── 2.5.3 Executive go/no-go decision
```

---

## 2. Delivery Waves (Reference — Completed)

| Wave | Outcome | Modules Delivered | Status |
|------|---------|-------------------|--------|
| A | Baseline: charter, domain model, seed fixtures | Setup | Completed |
| B | Schema: entity types, storage pattern, command structure | F02 (master data foundation) | Completed |
| C | Core operations: procurement, receiving, inventory | F03, F04, F05, F06, F07 | Completed |
| D | Integration: POS, PMS, invoices, exceptions | F08, F09, F10, F11, F13 | Completed |
| E | Usable UI: module panels with forms | F01–F14 workbench | Completed |
| F | Documentation: playbook, slides, PM dossier | All documentation | Completed |
| G / 7.1 | Verification: tests, E2E, matrix, evidence | T01–T12, invariants, E2E | Completed |

---

## 3. Stage Gate Model

| Gate | Intent | Reference Status | Production Status | Decision Owner |
|------|--------|:----------------:|:-----------------:|---------------|
| 0 | Discovery / charter / management approval | Documented | `Pending` organizational approval | F&B leadership + executive sponsor |
| 1 | Master data readiness + infrastructure | Seed fixtures verified | `Pending` Dataverse provisioning | IT + portfolio engineering |
| 2 | Core stock operations functional | Domain + UI + E2E | `Pending` production deployment | Operations + IT |
| 3 | POS/exception integration functional | Domain + UI (synthetic) | `Pending` live POS connector | IT + POS vendor |
| 4 | Buying/documents functional | Domain + UI (synthetic) | `Pending` live supplier integration | Procurement + IT |
| 5 | Breakfast/reporting + pilot measurement | Domain + UI + analytics | `Pending` live PMS + measurement | F&B leadership + portfolio engineering |
| 6 | Go/no-go for scale | Reference acceptance achieved | `Pending` pilot results + executive decision | Executive sponsor |

**Single-property acceptance is required before any multi-property scale narrative.**

Gate criteria details: [`../validation/pilot-gates.md`](../validation/pilot-gates.md)  
UAT criteria: [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md)

---

## 4. Dependencies

### 4.1 Reference Dependencies (Resolved)

| Dependency | Required By | Resolution |
|-----------|------------|-----------|
| TypeScript domain types stable | All commands and UI | Stable since Wave B |
| Seed fixtures deterministic | All tests and scenarios | PRNG Seed = 42 (`EVID-HOSP-005`) |
| Evidence register schema defined | Documentation and CI | Defined and CI-validated |

### 4.2 Production Dependencies (Open)

| Dependency | Required By | Status | Blocking Gate |
|-----------|------------|--------|:------------:|
| Microsoft 365 tenant license | All production work | `Pending` | 1 |
| Dataverse environment (dev/test/prod) | Data persistence | `Pending` | 1 |
| Entra ID user provisioning | Authentication | `Pending` | 1 |
| PMS vendor API documentation | Breakfast forecasting | `Pending` | 5 |
| POS vendor webhook capability | Sales/cancel integration | `Pending` | 3 |
| Organizational budget approval | Integration development | `Pending` | 0 |
| Operational baseline measurements | Pilot evaluation | `Pending` | 5 |

---

## 5. Limitations

- Reference delivery waves are retrospectively documented; they were not managed through formal wave-gate ceremonies.
- Production WBS and gates are prospective frameworks; they depend on organizational decisions not within the portfolio owner's authority.
- Timeline durations are not specified — they depend on organizational capacity and vendor engagement timelines.
- The gate model assumes sequential progression; some gates may be parallelized depending on organizational capacity.

---

*Document FOPS-PM-006. Governance: GOV-001, GOV-003.*



---

# SIPOC — F&B Daily Recording

| Suppliers | Inputs | Process | Outputs | Customers |
|-----------|--------|---------|---------|-----------|
| PMS (aggregate) | Covers | Forecast | Suggestions | F&B / procurement |
| POS | Sales/cancels | Map→consume | Theoretical use | Inventory control |
| Suppliers | Deliveries/invoices | Receive/match | Stock + exceptions | Finance / store |
| Crew | Counts/waste | Post adjustments | Ledger | Manager |



---

# AS-IS / TO-BE

## AS-IS (qualitative, owner-reported / observed)
Fragmented recording; delayed mismatch detection; weak document-to-receipt linkage.

## TO-BE (reference)
Unified command-backed recording with exceptions, three-way match staging, breakfast suggestions, audit trail — locally simulated.

## TO-BE (production)
Same process intent on approved Microsoft stack — **Pending production validation**.



---

# BPMN (Mermaid) — Core F&B Recording Flows

**Document class:** Prospective process model for reference orchestration.

## Purchase → Receive → Match
```mermaid
flowchart TD
  draft[DraftPO] --> submit[Submit]
  submit --> approve{Approve?}
  approve -->|yes| send[SimulateSend]
  approve -->|no| reject[Rejected]
  send --> receive[PostGoodsReceipt]
  receive --> shortfall{Shortfall?}
  shortfall -->|yes| exc[ExceptionOPEN]
  shortfall -->|no| close[POClosed]
  receive --> invoice[ThreeWayMatch]
  invoice --> fin{Matched and clear?}
  fin -->|yes| staged[Staged]
  fin -->|no| invExc[InvoiceException]
  staged --> finApp[FinanceApproveSimulated]
```

## Exception lifecycle
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> IN_PROGRESS
  IN_PROGRESS --> WAITING_EXTERNAL
  IN_PROGRESS --> RESOLVED
  WAITING_EXTERNAL --> RESOLVED
  RESOLVED --> CLOSED
  CLOSED --> REOPENED
  REOPENED --> IN_PROGRESS
```



---

# DMAIC Roadmap — FoodOps 365

> **Document ID:** FOPS-RES-003 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Prospective methodology application — not a completed Six Sigma certification project.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Purpose

DMAIC (Define–Measure–Analyze–Improve–Control) provides a structured improvement framework for the FoodOps reference program. This document maps DMAIC phases to the actual work performed and explicitly notes where the methodology was applied prospectively versus where formal tollgate reviews would be required in a production Six Sigma context.

**Methodology tag:** M (Medium confidence) — applied as a structuring framework, not as a formally governed Six Sigma project with organizational sponsors, Black Belt certification, or statistical process control.

---

## Define Phase

**Objective:** Establish the problem statement, program scope, stakeholders, and success criteria.

| Activity | Artifact | Status |
|----------|----------|--------|
| Operational immersion and direct observation | [`operational-discovery.md`](operational-discovery.md) | Completed — `EVID-FOPS-006` |
| Problem statement formulation | [`../project-management/charter.md`](../project-management/charter.md) | Completed |
| Scope definition (in/out) | Charter §Scope | Completed |
| SIPOC boundary definition | [`../processes/sipoc.md`](../processes/sipoc.md) | Completed |
| Stakeholder identification (anonymized) | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) | Completed |
| Research questions formulated | [`hypotheses.md`](hypotheses.md) | Completed |

**Define gap:** No formal project sponsor tollgate review was conducted. Management expressed interest (`EVID-FOPS-006`) but no formal Define-phase sign-off is recorded.

---

## Measure Phase

**Objective:** Establish baseline measurements and define the metrics that will evaluate improvement.

| Activity | Artifact | Status |
|----------|----------|--------|
| Synthetic data fixtures (Seed = 42) | `src/features/hospitality/foodops/domain/seed.ts` | Completed — `EVID-HOSP-005` |
| Scenario definitions (A–F) | Acceptance test scenarios | Completed |
| Analytics metric definitions (F12) | `src/features/hospitality/foodops/application/analytics.ts` | Completed — `EVID-FOPS-010` |
| Data dictionary | [`../data/data-dictionary.md`](../data/data-dictionary.md) | Completed |
| Module manifest | [`../data/module-manifest.json`](../data/module-manifest.json) | Completed |

**Measure gap:** The Measure phase in a production DMAIC context would require baseline measurements from the actual operational environment — exception frequency, cycle times, error rates, waste quantities. These are `Pending`. The reference prototype establishes the measurement framework (what to measure and how) but not the baseline values.

---

## Analyze Phase

**Objective:** Identify root causes of operational bottlenecks and prioritize improvement opportunities.

| Activity | Artifact | Status |
|----------|----------|--------|
| Bottleneck identification (3 primary) | [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md) §2 | Completed (qualitative) |
| Exception pattern analysis | Exception types in domain model | Completed (reference design) |
| FMEA — failure mode identification | [`../project-management/fmea.md`](../project-management/fmea.md) | Completed (prospective) |
| Variance analysis framework | Analytics with honest availability | Completed (`EVID-FOPS-010`) |
| BPMN process flow analysis | [`../processes/bpmn.md`](../processes/bpmn.md) | Completed |

**Analyze gap:** Root cause analysis in the reference is based on qualitative observations and expert assessment, not statistical analysis of production data. FMEA severity and occurrence ratings are estimates.

---

## Improve Phase

**Objective:** Implement solutions that address identified root causes.

| Activity | Artifact | Status |
|----------|----------|--------|
| Domain commands with invariant enforcement | `src/features/hospitality/foodops/domain/commands.ts` | Implemented + Tested — `EVID-FOPS-007` |
| Atomic receipt posting | T03 — `EVID-FOPS-001` | Tested |
| Three-way match with approval guard | T01 — `EVID-FOPS-004` | Tested |
| Exception lifecycle (ownership, escalation) | F11 — WF08 | Tested |
| Read-only breakfast forecast | T11 — `EVID-FOPS-003` | Tested |
| UI workbench (F01–F14 form-based modules) | FoodOps Workbench | Tested (E2E) — `EVID-FOPS-009` |
| Outbox pattern for notification isolation | T12 — `EVID-FOPS-005` | Tested |

**Improve gap:** Improvements are implemented in the reference prototype only. Production implementation on Microsoft Power Platform is `Pending`.

---

## Control Phase

**Objective:** Establish mechanisms to sustain improvements and prevent regression.

| Activity | Artifact | Status |
|----------|----------|--------|
| Vitest acceptance suite (T01–T12) | `tests/features/hospitality/foodops/acceptance.test.ts` | Active in CI |
| Invariant suite | `tests/features/hospitality/foodops/invariants.test.ts` | Active in CI |
| Playwright E2E suite (12 cases × 2 viewports) | `e2e/foodops-workflows.spec.ts` | Active in CI |
| Evidence schema validation | CI validation job | Active in CI |
| Privacy audit | `tests/security/privacy-audit.test.ts` | Active in CI — `EVID-HOSP-009` |
| Control plan (reference → production mapping) | [`../project-management/control-plan.md`](../project-management/control-plan.md) | Documented |
| Multi-status implementation matrix | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) | Maintained |

**Control gap:** Control mechanisms in the reference are automated test suites. Production control requires organizational process controls — SPC charts, regular audits, management reviews — that are outside the reference scope.

---

## DMAIC Maturity Summary

| Phase | Reference Maturity | Production Maturity |
|-------|-------------------|-------------------|
| Define | Completed (charter, SIPOC, stakeholders, hypotheses) | `Pending` formal sponsor approval |
| Measure | Framework established (metrics, fixtures) | `Pending` baseline measurement |
| Analyze | Qualitative analysis completed (bottlenecks, FMEA) | `Pending` statistical analysis |
| Improve | Implemented and tested in reference prototype | `Pending` production deployment |
| Control | Automated test suites in CI | `Pending` organizational process controls |

---

*Document FOPS-RES-003. Governance: GOV-004, GOV-006. DMAIC applied prospectively — not a claim of completed Six Sigma certification.*



---

# Pilot Gates 0–6

| Gate | Intent | Reference status | Production |
|------|--------|------------------|------------|
| 0 | Discovery / charter | Documented | Pending |
| 1 | Master data readiness | Seed fixtures | Pending |
| 2 | Core stock ops | Domain+UI | Pending |
| 3 | POS/exception | Domain+UI | Pending |
| 4 | Buying/documents | Domain+UI | Pending |
| 5 | Breakfast/reporting | Domain+UI | Pending |
| 6 | Go/no-go scale | Not claimed | Pending |

Single-property acceptance required before any scale narrative.



---

# UAT & Acceptance Gates (Reference)

## Reference UAT checklist
- [ ] F01–F14 operable without scenario buttons
- [ ] T01–T12 green
- [ ] Invariant suite green
- [ ] Persistence reload + invalid import
- [ ] Browser E2E form path PO→receive
- [ ] Evidence categories accurate

## Production UAT
Pending organizational tenant, integrations, and measured benefits — out of reference scope.
