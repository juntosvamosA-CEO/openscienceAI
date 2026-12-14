# Risk Register — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-007 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Review cadence** | Bi-weekly in build; monthly steady-state |

---

## 1. Scoring

| Impact (I) | 1 Negligible | 2 Minor | 3 Moderate | 4 Major | 5 Severe |
|------------|--------------|---------|------------|---------|----------|
| **Likelihood (L)** | | | | | |
| 1 Rare | Low | Low | Low | Med | Med |
| 2 Unlikely | Low | Low | Med | Med | High |
| 3 Possible | Low | Med | Med | High | High |
| 4 Likely | Med | Med | High | High | Critical |
| 5 Almost certain | Med | High | High | Critical | Critical |

---

## 2. Risk log

| ID | Risk description | I | L | Score | Owner | Response | Status |
|----|------------------|---|---|-------|-------|----------|--------|
| R-HUB-01 | Discovery workshop delayed — KPI/SoR misalignment | 4 | 3 | High | Owner | Schedule 60–90 min workshop or document waiver | **Open** — workshop **not done** |
| R-HUB-02 | Sheets concurrent edits corrupt pipeline data | 4 | 3 | High | Ops Lead | AppSheet for edits; `record_version`; training | Open |
| R-HUB-03 | Apps Script quota exhaustion blocks imports | 3 | 3 | Med | IT Admin | Batch splitting, off-peak schedules, fmea controls | Open |
| R-HUB-04 | Import mapping wrong → incorrect ROAS | 4 | 2 | Med | Finance | Reconciliation exceptions; sample audits | Open |
| R-HUB-05 | Consent mishandling → GDPR complaint | 5 | 2 | High | Owner | Consent registry, DPIA, sales training | Open |
| R-HUB-06 | Marketing agency late CSV → stale dashboards | 3 | 4 | High | Ops Lead | SLA in folder contract; alerts on missing file | Open |
| R-HUB-07 | AppSheet filter misconfiguration exposes PII | 5 | 2 | High | IT Admin | Security review checklist; UAT-SEC-03 | Open |
| R-HUB-08 | E-commerce API change breaks sync | 4 | 2 | Med | IT Admin | Versioned connector; CSV fallback | Open |
| R-HUB-09 | User bypass — shadow spreadsheets return | 3 | 4 | High | Ops Lead | Change adoption; executive mandate | Open |
| R-HUB-10 | Credential stored in cell or script property leak | 5 | 2 | High | IT Admin | Secret hygiene; admin audit | Open |
| R-HUB-11 | Transaction volume exceeds Sheets design | 4 | 1 | Low | Owner | Archival policy; Option D trigger review | Monitor |
| R-HUB-12 | Over-trust in hidden rows for security | 4 | 3 | High | IT Admin | Document NFR-HUB-005; group-based sharing | Open |

---

## 3. Top risks — treatment summary

### R-HUB-01 (Discovery gap)

Without the proposed workshop, Finance and Sales may not align on KPI numerators/denominators. **Mitigation:** Hold workshop before G2; interim written KPI memo from Finance.

### R-HUB-05 / R-HUB-12 (Privacy & access)

Workspace sharing and AppSheet filters are **not** database RBAC. **Mitigation:** [`security-privacy.md`](security-privacy.md), [`../governance/gdpr-dpia-screening.md`](../governance/gdpr-dpia-screening.md).

### R-HUB-03 (Quotas)

Documented in [`fmea.md`](fmea.md) with detection via `Import logs` and Admin execution transcripts.

---

## 4. Escalation

| Score | Action |
|-------|--------|
| Critical | Owner notified within 24h; delivery pause if security-related |
| High | Steering agenda item |
| Med | Ops Lead tracks mitigation |
| Low | Monitor in control plan |

---

## 5. References

- [`fmea.md`](fmea.md) · [`control-plan.md`](control-plan.md)  
- [`../results/results-and-limitations.md`](../results/results-and-limitations.md)