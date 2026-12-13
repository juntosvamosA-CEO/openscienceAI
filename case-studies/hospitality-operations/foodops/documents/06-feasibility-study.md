# FoodOps 365 — Technical, Economic & Operational Feasibility Study

> **Document ID:** FOPS-DOC-006 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Prospective analysis — not a go-live authorization  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive summary

This study evaluates whether a governed F&B operations platform is **feasible** for a hospitality operator already running PMS, POS, and payment terminals as systems of record. Conclusion (portfolio scope):

| Dimension | Result | Confidence |
|-----------|--------|------------|
| Technical (reference prototype) | **Feasible** — F01–F14 domain logic Tested on synthetic data | High (lab) |
| Technical (production Microsoft TARGET) | **Conditionally feasible** — depends on connectors, ALM, Entra roles | Medium (Pending validation) |
| Economic | **Unresolved** — synthetic sensitivity shows optimistic-only payback under placeholder rates | Low until measured |
| Operational | **Conditionally feasible** — incremental adoption matches observed constraints; change load non-trivial | Medium |
| Organizational authority | **Pending** — portfolio owner authorizes reference only | Explicit non-claim |

**Go / no-go for production** remains a sponsor decision after Gate 5–6 evidence. This repository does **not** record a production go decision.

---

## 1. Alternatives considered

| Option | Description | Pros | Cons | Disposition |
|--------|-------------|------|------|-------------|
| A. Status quo | Manual handoffs, spreadsheets, static breakfast lists | No new CAPEX | Continues observed friction | Baseline |
| B. Spreadsheet hardening | Shared workbooks + macros | Fast | Fragile, poor audit, concurrency risk | Rejected for SoR path |
| C. Custom greenfield app | Bespoke cloud F&B suite | Full control | High build/ops burden; duplicates SoR risk | Deferred |
| D. Microsoft Power Platform TARGET | Dataverse + Apps + Automate + connectors | Aligns with common hotel Microsoft estates | License + integration complexity; Pending tenant | **Preferred TARGET** |
| E. Local synthetic reference (this repo) | React/TS laboratory | Reproducible, anonymized, CI-tested | Not production auth or multi-writer transactions | **Delivered** for research |

---

## 2. Technical feasibility

### 2.1 Dependencies

| Dependency | Reference status | Production status |
|------------|------------------|-------------------|
| Deterministic inventory / PO / receipt / transfer / count engines | Implemented / Tested | Must re-host on transactional store |
| PMS cover aggregates for breakfast | Synthetic adapter | Authorized read connector **Pending** |
| POS theoretical consumption | Synthetic events | Authorized connector **Pending** |
| Supplier invoice / OCR | Simulated match | OCR vendor + AP process **Pending** |
| Identity / AuthZ | Simulated role switch | Entra + Dataverse security roles **Pending** |
| Audit trail | Snapshot + domain events | Immutable store + retention **Pending** |

### 2.2 Integration complexity

Integrations are **read-mostly** toward PMS/POS with explicit outbox patterns for any write-back. Complexity drivers: vendor APIs, mapping drift, cutover windows, and exception ownership across departments. Estimate class: **medium–high** for a first property; multi-property multiplies mapping work.

### 2.3 Licensing assumptions (TARGET)

Power Platform / Dataverse seat and capacity costs are **assumed** in [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md). No quote is attached. Local reference has zero cloud license burn.

### 2.4 Architecture readiness

See [`07-architecture-blueprint.md`](07-architecture-blueprint.md) and [`../architecture/overview.md`](../architecture/overview.md). Six-layer hospitality architecture preserves SoR authority; FoodOps sits as an F&B control plane, not a PMS replacement.

---

## 3. Economic feasibility

Transparent formulas and synthetic bands: [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md).

| Finding | Statement |
|---------|-----------|
| CAPEX drivers | Integration build + change management dominate Year-0 |
| OPEX drivers | Licenses + ALM support |
| Benefit uncertainty | Exception hours and error costs are **unmeasured** |
| Sensitivity result | Under labeled placeholders, conservative/base nets are negative; optimistic barely positive |

**Economic verdict:** Not investment-ready without measured baselines. Feasibility is **conditional** on Gate 5–6 data.

---

## 4. Operational feasibility

| Factor | Assessment |
|--------|------------|
| Organizational readiness | Management interest in breakfast/F&B friction was **reported**; formal program charter approval **Pending** |
| Process change | Requires exception ownership discipline (F11) and count cadence — training mandatory |
| Operational impact | Positive if recording lag falls; negative if dual-entry during transition |
| Privacy / GDPR | Guest PII minimization required; FoodOps should prefer aggregates over guest identity ([`../../governance/gdpr-and-compliance.md`](../../governance/gdpr-and-compliance.md)) |

---

## 5. Risks to feasibility

| Risk | Impact | Mitigation |
|------|--------|------------|
| Connector slip | Schedule / TCO ↑ | Pilot single outlet + one PMS feed first |
| Dual-entry fatigue | Adoption failure | Time-box parallel run; exit criteria in UAT |
| Role simulation mistaken for security | False confidence | Explicit AuthZ redesign before tenant |
| Benefit overclaim | Governance breach | Keep synthetic labels; EVID non-claims |

Detail: [`11-risk-security-compliance-assessment.md`](11-risk-security-compliance-assessment.md).

---

## 6. Go / no-go criteria (production)

| Gate | Criteria | Status in repo |
|------|----------|----------------|
| G1 | Reference invariants + E2E green | Met (lab) |
| G2 | Documented architecture + RACI | Partial → expanding in Phase 9.2 |
| G3 | DPIA / security review for tenant | Pending |
| G4 | Authorized connector pilot on non-prod | Pending |
| G5 | Measured exception-hour baseline | Pending |
| G6 | Sponsor go/no-go with updated TCO inputs | Pending — **not claimed** |

**Portfolio go (docs + lab):** Yes — publish anonymized case study.  
**Production go:** Not authorized by this repository.

---

## 7. Limitations

- No vendor SOW, license quote, or property UAT packet included.  
- Observations are qualitative.  
- Microsoft TARGET is a mapping, not a contracted deployment.

---

## Revision history

| Ver | Date | Notes |
|-----|------|-------|
| 1.0 | 2026-12-13 | Phase 9.2 initial feasibility study |
