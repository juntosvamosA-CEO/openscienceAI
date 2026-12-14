# As-Is / To-Be Process Comparison — Client Helix

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Executive summary

Client Helix runs made-to-order e-commerce on a **WordPress-class** stack with **no CRM**. Operations rely on **decentralized Google Sheets**, email, and ad-platform UIs. The to-be state introduces a **Workspace-first hub** (Option B) that coordinates workflows and reporting while preserving e-commerce as order system of record.

**Unsupported metrics** (reporting hours, lead delay) remain **hypotheses** until measured.

---

## 2. Lead management

| Dimension | As-is | To-be (Option B) |
|-----------|-------|------------------|
| Intake | Web form → legacy Sheet / email | Google Form → Apps Script → `Leads` |
| Ownership | Unclear; multi-day lag (**hypothesis**) | Assigned owner + task with due date |
| Data quality | Duplicate emails, free-text chaos | Normalized email, dedupe keys, validation errors logged |
| Alerting | Manual inbox monitoring | Coordinator alert (design &lt; 2 min) |
| Mobile | Phone browser on Sheet | AppSheet Leads app |
| Consent | Ad-hoc | `Consent` registry before outbound |

**Gap to close:** Discovery workshop (**not completed**) to confirm SLA and assignment rules.

---

## 3. Pipeline & CRM

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Tooling | None — tabs in personal Sheets | Hub `Contacts`, `Organizations`, `Opportunities` |
| Forecast | Owner asks verbally | Pipeline stages in workbook + Sites chart |
| History | Email threads | Activity notes linked to `HUB-*` IDs |

---

## 4. Orders & production

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Order truth | E-commerce admin only | Nightly/hourly import to hub |
| Production board | Whiteboard / separate Sheet | AppSheet Production app |
| Status conflicts | Multiple Sheet versions | Single master + `record_version` |
| Exceptions | Slack/email | `Reconciliation exceptions` + tasks |

---

## 5. Marketing performance

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Spend data | Meta/Google UIs only | CSV/API → hub tables (ADR-HUB-003) |
| Revenue tie-in | Manual VLOOKUP across files | Keyed joins + exception queue |
| Reporting | Agency PDF + manual slides | Sites + locked KPI tab |

---

## 6. Weekly executive reporting

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Effort | ~6–8 h coordinator (**Pending** verification) | Automated roll-up; target &lt; 15 min review |
| Trust | Formula errors in local copies | Protected ranges, Finance-owned definitions |
| BI stack | Ad hoc charts | Sheets + Sites (**no Looker** per ADR-HUB-004) |

---

## 7. Governance & security

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Sharing | Open links reported on pricing | Group-based Drive; no public master |
| Authorization | Hidden rows | AppSheet filters + training (**hidden ≠ secure**) |
| Audit | Minimal | Import logs, version history, admin audit |

---

## 8. Deliberately not changing (baseline)

- E-commerce checkout and payment flows  
- Physical production craftsmanship process  
- Agency creative production (only data handoff standardizes)

---

## 9. References

- [`sipoc.md`](sipoc.md) · [`bpmn.md`](bpmn.md)  
- [`../project-management/scope-baseline.md`](../project-management/scope-baseline.md)