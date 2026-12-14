# Acceptance Matrix — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-RES-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Map **requirements** to **acceptance tests** and **sign-off status** for go-live. Default status is **Pending** until Client Helix pilot executes UAT.

---

## 2. Matrix

| Req ID | Requirement (short) | UAT / test ID | Acceptance criterion | Sign-off role | Status |
|--------|---------------------|---------------|----------------------|---------------|--------|
| REQ-HUB-001 | Master workbook schema | UAT-DM-01 | All v1 tabs present | Ops Lead | Pending |
| REQ-HUB-002 | Hub-native IDs | UAT-DM-02 | Prefix pattern enforced | Ops Lead | Pending |
| REQ-HUB-003 | Order import (non-SoR) | UAT-INT-01 | Matches sample export | Finance | Pending |
| REQ-HUB-004 | Form → Leads | UAT-CRM-01 | Row + task | Sales | Pending |
| REQ-HUB-005 | Lead alert SLA | UAT-CRM-02 | Measured vs design target | Ops Lead | Pending |
| REQ-HUB-006 | AppSheet role filters | UAT-SEC-03 | No cross-role leakage | IT Admin | Pending |
| REQ-HUB-007 | Production app | UAT-OPS-01 | Stage transitions logged | Ops Lead | Pending |
| REQ-HUB-008 | Fulfillment linkage | UAT-OPS-02 | Order join intact | Ops Lead | Pending |
| REQ-HUB-009 | Meta CSV import | UAT-MKT-01 | Validated load | Marketing agency | Pending |
| REQ-HUB-010 | Weekly KPI lock | UAT-RPT-01 | Finance formula match | Finance | Pending |
| REQ-HUB-011 | Sites portal | UAT-RPT-02 | Exec read-only path | Owner | Pending |
| REQ-HUB-012 | Reconciliation queue | UAT-FIN-01 | Exception → task | Finance | Pending |
| REQ-HUB-013 | Consent registry | UAT-PRI-01 | Block without consent | Owner | Pending |
| REQ-HUB-014 | Import logs | UAT-INT-02 | FAIL visible | Ops Lead | Pending |
| REQ-HUB-015 | record_version | UAT-DM-03 | Conflict handling | Ops Lead | Pending |
| NFR-HUB-001 | Least privilege groups | UAT-SEC-01 | Denied access | IT Admin | Pending |
| NFR-HUB-002 | No secrets in cells | TC-NFR-S01 | Scanner clean | IT Admin | Pending |
| NFR-HUB-003 | Quota-safe imports | TC-NFR-Q01 | Chunked complete | IT Admin | Pending |
| NFR-HUB-004 | GDPR readiness | DPIA-01 | DPIA signed | Owner | Pending |
| NFR-HUB-005 | Hidden ≠ auth | UAT-SEC-04 | Training + groups | IT Admin | Pending |

---

## 3. Gate summary

| Gate | Must-pass count | Current pass | Ready? |
|------|-----------------|--------------|--------|
| G2 Reporting | REQ 009–011, 014 | 0 | **No** |
| G3 CRM | REQ 004–008, 013 | 0 | **No** |
| G4 Go-live | All M requirements | 0 | **No** |

---

## 4. Exclusions (accepted at baseline)

| EX ID | Exclusion | Accepted by |
|-------|-----------|-------------|
| EX-HUB-001 | Looker Studio | Owner (ADR-HUB-004) |
| EX-HUB-002 | BigQuery | Owner (ADR-HUB-001) |
| EX-HUB-003 | Cloud Run | Owner |
| EX-HUB-004 | Standalone CRM | Owner |
| EX-HUB-005 | Paid iPaaS | Owner |
| EX-HUB-006 | E-commerce replacement | Owner |

---

## 5. References

- [`../project-management/uat-plan.md`](../project-management/uat-plan.md)  
- [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md)  
- [`results-and-limitations.md`](results-and-limitations.md)