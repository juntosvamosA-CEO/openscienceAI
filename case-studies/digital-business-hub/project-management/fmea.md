# FMEA — Client Helix Hub (Selected Failure Modes)

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-008 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Scope** | Import failures, consent mishandling, concurrent writes, quota exhaustion |

---

## 1. Rating scales

| Severity (S) | 1–10 | 10 = regulatory breach / revenue halt |
| Occurrence (O) | 1–10 | 10 = expected weekly without controls |
| Detection (D) | 1–10 | 10 = no detection until customer/legal event |
| **RPN** | S × O × D | Prioritize RPN ≥ 200 |

---

## 2. Failure mode table

| ID | Process step | Failure mode | Potential effect | S | O | D | RPN | Current controls | Recommended actions | Owner |
|----|--------------|--------------|------------------|---|---|---|-----|------------------|----------------------|-------|
| FM-01 | E-commerce / Meta import | **Import job fails** (network, parse, schema drift) | Stale KPIs; wrong production decisions | 7 | 5 | 4 | 140 | `Import logs` status; email stub | Schema version row; alert on FAIL; agency change log | Ops Lead |
| FM-02 | Lead form → Script | **Duplicate or malformed leads** | Sales chases wrong contact; GDPR if wrong person emailed | 8 | 4 | 5 | 160 | Email regex; dedupe key design | Hard reject on invalid; daily duplicate report | Sales |
| FM-03 | Consent capture / update | **Consent mishandling** (outreach without flag) | GDPR complaint; ad platform policy strike | 9 | 3 | 6 | 162 | Consent table design | Mandatory consent check in Script before mail merge; Sales SOP | Owner |
| FM-04 | Sheet / AppSheet edit | **Concurrent writes** lose updates | Lost pipeline stage; production status rollback | 7 | 6 | 5 | 210 | `record_version` column | AppSheet-only edits on hot tables; conflict reviewer task | Ops Lead |
| FM-05 | Time-driven aggregation | **Quota exhaustion** (runtime, UrlFetch) | Sunday KPI job incomplete | 6 | 5 | 4 | 120 | Quota documentation | Chunk rows; resume token; stagger jobs | IT Admin |
| FM-06 | UrlFetch to store API | **Partial import** (timeout 6 min) | Under-reported revenue | 7 | 4 | 5 | 140 | Cursor bookmark in log | Pagination + continuation trigger | IT Admin |
| FM-07 | Drive sharing change | **Over-shared workbook** | Competitor pricing leak | 8 | 3 | 5 | 120 | Group-based access | Quarterly sharing audit; no "anyone with link" on master | IT Admin |
| FM-08 | Hidden row "security" | User assumes hidden = private | Unauthorized edit via copy or API | 7 | 5 | 7 | 245 | NFR documented | Train: hidden ≠ auth; enforce group permissions | IT Admin |
| FM-09 | CSV injection in agency file | Formula execution when opened | Account compromise | 9 | 2 | 6 | 108 | Import via Script values-only | Strip `=+-@` prefixes on ingest | IT Admin |
| FM-10 | Withdrawal not propagated | Marketing still emails opted-out contact | Regulatory + reputational | 9 | 3 | 5 | 135 | `Consent` withdrawal timestamp | Nightly suppression sync to mail tasks | Sales |

---

## 3. Priority actions (RPN ≥ 200)

| FM | Action | Due phase |
|----|--------|-----------|
| FM-04 | Enforce AppSheet as sole editor for `Leads`, `Opportunities`, `Production status` in pilot | 3 |
| FM-08 | Add UAT-SEC-04 "hidden row penetration" education module | 1 |

---

## 4. Monitoring hooks

| Failure mode | Detection signal | Log location |
|--------------|------------------|--------------|
| Import failures | `status = FAILED` | `Import logs` tab |
| Quota exhaustion | Script execution error rate | Apps Script → Executions |
| Concurrent write | `record_version` mismatch on save | AppSheet sync errors / manual audit |
| Consent | Outreach without `lawful_basis` | Pre-send Script check + sample audit |

---

## 5. References

- [`risk-register.md`](risk-register.md) · [`control-plan.md`](control-plan.md)  
- [`../architecture/data-model.md`](../architecture/data-model.md)  
- [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) (accessed 2026-12-14)