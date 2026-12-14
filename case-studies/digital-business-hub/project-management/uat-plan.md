# UAT Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-012 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Environment** | Client Helix pilot Workspace tenant (not portfolio repo) |

---

## 1. Objectives

Verify in-scope requirements ([`requirements-traceability.md`](requirements-traceability.md)) with business stakeholders before go-live. UAT proves **fit for Client Helix process**, not generic Google feature availability.

---

## 2. Entry criteria

| Criterion | Owner |
|-----------|-------|
| Phase 3 build complete in pilot tenant | Ops Lead |
| Test data sanitized or synthetic copy | IT Admin |
| Training T-01–T-05 delivered | Ops Lead |
| Security checklist drafted | IT Admin |
| Discovery workshop held **or** Owner waiver for KPI definitions | Owner |

**Note:** Discovery workshop remains **proposed, not completed** — KPI UAT may be **blocked** until resolved.

---

## 3. Roles

| Role | Responsibility |
|------|----------------|
| UAT lead | Ops Lead |
| Testers | Sales, Finance, Ops, IT Admin (scenario owners) |
| Defect triage | Ops Lead + delivery |
| Sign-off | Owner (A), Ops Lead (R), Finance & IT (C) |

---

## 4. Test scenarios (sample)

| UAT ID | Scenario | Steps (summary) | Expected | Req |
|--------|----------|-----------------|----------|-----|
| UAT-CRM-01 | New lead via Form | Submit form → row in Leads → task created | Valid row; no duplicate on re-submit | REQ-HUB-004 |
| UAT-CRM-02 | Lead alert | Submit form → coordinator notified | Within design 2 min target (measure) | REQ-HUB-005 |
| UAT-INT-01 | Order import | Run import → orders appear | Count matches sample export | REQ-HUB-003 |
| UAT-INT-02 | Failed import visible | Break CSV → run job | `Import logs` = FAILED; alert sent | REQ-HUB-014 |
| UAT-MKT-01 | Meta CSV | Drop agency file | Campaign rows typed correctly | REQ-HUB-009 |
| UAT-RPT-01 | Weekly KPI job | Trigger Sunday job | Summary tab locked; formulas match Finance sheet | REQ-HUB-010 |
| UAT-RPT-02 | Sites portal | Exec opens Sites | Charts load; no edit links exposed | REQ-HUB-011 |
| UAT-FIN-01 | Reconciliation | Inject key mismatch | Exception row + task | REQ-HUB-012 |
| UAT-PRI-01 | Consent gate | Lead without marketing consent | Mail task blocked | REQ-HUB-013 |
| UAT-SEC-01 | Sales cannot open finance tab | Sales account attempts direct URL | Denied | NFR-HUB-001 |
| UAT-SEC-03 | AppSheet slice | Sales user opens Leads app | Sees only assigned | REQ-HUB-006 |
| UAT-SEC-04 | Hidden rows | User copies "hidden" region | Training acknowledges risk; group blocks export where possible | NFR-HUB-005 |
| UAT-DM-03 | Concurrent edit | Two users bump `record_version` | Second save rejected or conflict task | REQ-HUB-015 |

Full technical tests: [`../validation/test-plan.md`](../validation/test-plan.md).

---

## 5. Defect severity

| Sev | Definition | Release blocker? |
|-----|------------|------------------|
| S1 | Data loss, privacy breach, wrong financial KPI | Yes |
| S2 | Core workflow blocked | Yes |
| S3 | Workaround exists | No — fix in hypercare |
| S4 | Cosmetic | No |

---

## 6. Exit criteria

| Criterion | Threshold |
|-----------|-----------|
| All Must (M) requirements pass | 100% |
| S1/S2 defects | 0 open |
| Owner written sign-off | Received |
| Handover checklist started | [`handover.md`](handover.md) |

---

## 7. References

- [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)  
- [`control-plan.md`](control-plan.md)