# Requirements Traceability Matrix (RTM) — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-006 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Legend

| Column | Meaning |
|--------|---------|
| **Priority** | MoSCoW: M = Must, S = Should, C = Could, W = Won't (baseline) |
| **Status** | Proposed → Designed → Pilot → Verified |
| **Evidence** | [`../results/evidence.json`](../results/evidence.json) where applicable |

---

## 2. Functional requirements

| Req ID | Requirement | Priority | Design artifact | Test / UAT | Status |
|--------|-------------|----------|-----------------|------------|--------|
| REQ-HUB-001 | Single master workbook with logical tables per data model | M | [`../architecture/data-model.md`](../architecture/data-model.md) | UAT-DM-01 | Designed |
| REQ-HUB-002 | Hub-native IDs (`HUB-*`) for CRM entities | M | data-model § identifier policy | UAT-DM-02 | Designed |
| REQ-HUB-003 | E-commerce orders imported without becoming checkout SoR | M | ADR-HUB-002, integrations | UAT-INT-01 | Designed |
| REQ-HUB-004 | Lead form submit → validation → `Leads` row | M | workflows § lead intake | UAT-CRM-01 | Proposed |
| REQ-HUB-005 | Coordinator alert within 2 min of lead (design target) | S | workflows, EVID-HUB-002 | UAT-CRM-02 | Proposed |
| REQ-HUB-006 | AppSheet role filters for Sales vs Ops vs Finance slices | M | sites-and-appsheet | UAT-SEC-03 | Designed |
| REQ-HUB-007 | Production status updates via AppSheet | M | workflows | UAT-OPS-01 | Proposed |
| REQ-HUB-008 | Fulfillment status linked to order headers | M | data-model `Fulfillment` | UAT-OPS-02 | Proposed |
| REQ-HUB-009 | Meta spend import via CSV fallback | M | ADR-HUB-003 | UAT-MKT-01 | Designed |
| REQ-HUB-010 | Weekly KPI snapshot with locked summary tab | M | kpi-formulas, workflows | UAT-RPT-01 | Designed |
| REQ-HUB-011 | Executive portal via Google Sites (no Looker) | M | ADR-HUB-004, sites-and-appsheet | UAT-RPT-02 | Designed |
| REQ-HUB-012 | Reconciliation exceptions queue + tasks | S | data-model `Reconciliation` | UAT-FIN-01 | Designed |
| REQ-HUB-013 | Consent registry with withdrawal timestamps | M | data-model `Consent` | UAT-PRI-01 | Proposed |
| REQ-HUB-014 | Import log row per batch with status | M | data-model `Import logs` | UAT-INT-02 | Designed |
| REQ-HUB-015 | Optimistic concurrency (`record_version`) on editable rows | S | data-model | UAT-DM-03 | Designed |

---

## 3. Non-functional requirements

| Req ID | Requirement | Priority | Design / PM artifact | Test | Status |
|--------|-------------|----------|----------------------|------|--------|
| NFR-HUB-001 | Least-privilege Workspace groups | M | security-privacy § RBAC | UAT-SEC-01 | Proposed |
| NFR-HUB-002 | No secrets in Sheet cells | M | security-privacy | UAT-SEC-02 | Proposed |
| NFR-HUB-003 | Apps Script batching within 6 min execution | M | integrations, fmea | UAT-INT-03 | Designed |
| NFR-HUB-004 | GDPR-oriented consent and retention | M | security-privacy, gdpr-dpia | UAT-PRI-02 | Proposed |
| NFR-HUB-005 | Hidden rows ≠ authorization (documented) | M | security-privacy | UAT-SEC-04 | Proposed |
| NFR-HUB-006 | Audit trail: Drive versions + import logs | S | control-plan | UAT-GOV-01 | Proposed |
| NFR-HUB-007 | Synthetic portfolio demo — no real PII | M | AGENTS.md | N/A (repo) | Verified (portfolio) |

---

## 4. Excluded requirements (Won't — baseline)

| Req ID | Excluded capability | Rationale | Future option |
|--------|---------------------|-----------|---------------|
| EX-HUB-001 | Looker Studio dashboards | ADR-HUB-004 | Option D |
| EX-HUB-002 | BigQuery warehouse | scope-baseline | Option D |
| EX-HUB-003 | Cloud Run services | scope-baseline | Option D |
| EX-HUB-004 | Standalone CRM SaaS | ADR-HUB-001 | Option C |
| EX-HUB-005 | Paid iPaaS middleware | ADR-HUB-001 | Change order |
| EX-HUB-006 | Replace WordPress storefront | ADR-HUB-002 | Out of program |

---

## 5. Traceability to phases

| Phase | Requirement IDs (primary) |
|-------|----------------------------|
| 0 | REQ-HUB-010 (KPI defs), NFR-HUB-004 |
| 1 | NFR-HUB-001, REQ-HUB-001 |
| 2 | REQ-HUB-003, 009, 010, 011, 014 |
| 3 | REQ-HUB-004–008, 012, 013 |
| 4 | NFR-HUB-003, 006; governed AI (see responsible-ai) |

---

## 6. Open gaps

| Gap | Owner | Action |
|-----|-------|--------|
| Discovery workshop not held | Owner | Schedule 60–90 min or waive G0 |
| Weekly reporting baseline | Finance | Time-motion sample |
| Production WooCommerce plugin verification | IT Admin | Technical spike |

---

## 7. References

- [`uat-plan.md`](uat-plan.md) · [`../validation/test-plan.md`](../validation/test-plan.md)  
- [`acceptance-matrix.md`](../results/acceptance-matrix.md)