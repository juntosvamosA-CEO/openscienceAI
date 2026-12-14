# Control Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-011 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Define **ongoing controls** after go-live to sustain data quality, security, and process compliance (DMAIC **Control** phase).

---

## 2. Control matrix

| Control ID | Control | Type | Frequency | Owner | Evidence |
|------------|---------|------|-----------|-------|----------|
| CTL-01 | Review `Import logs` for FAIL/PARTIAL | Detect | Daily (business days) | Ops Lead | Log tab + email |
| CTL-02 | Reconciliation exceptions aging | Detect | Weekly | Finance | Exceptions report |
| CTL-03 | Drive sharing audit (no public links on master) | Prevent | Monthly | IT Admin | Admin audit export |
| CTL-04 | AppSheet security filter review | Prevent | Quarterly | IT Admin | Screenshot + sign-off |
| CTL-05 | Consent withdrawal processing SLA | Correct | Daily | Sales | Consent tab |
| CTL-06 | Script execution quota headroom | Detect | Weekly | IT Admin | Executions dashboard |
| CTL-07 | KPI definition change control | Prevent | Per change | Finance | RTM + version note |
| CTL-08 | Schema column change | Prevent | Per change | Ops Lead | Data model doc update |
| CTL-09 | Agency CSV column contract match | Detect | Per import | Ops Lead | Validation errors |
| CTL-10 | Backup / archive cold data | Correct | Monthly | IT Admin | Archive workbook ID |
| CTL-11 | User offboarding (hub groups) | Prevent | Per HR event | IT Admin | Group membership |
| CTL-12 | 2SV compliance | Prevent | Monthly | IT Admin | Admin console report |

---

## 3. Key metrics (SPC-style — pilot baselines Pending)

| Metric | Chart type | Reaction plan |
|--------|------------|---------------|
| Import success rate | p-chart | If &lt; 95% over 7d → IT spike |
| Duplicate lead rate | u-chart | If spikes → dedupe rule review |
| Exception backlog | Run chart | If &gt; 20 open → Finance war room |

---

## 4. Escalation

| Trigger | Escalate to |
|---------|-------------|
| Suspected data breach | Owner + IT Admin within 4h |
| 3 consecutive failed KPI jobs | Owner steering |
| Consent complaint | Owner same day |

---

## 5. References

- [`fmea.md`](fmea.md) · [`risk-register.md`](risk-register.md)  
- [`security-privacy.md`](security-privacy.md)