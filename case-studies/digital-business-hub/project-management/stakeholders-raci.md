# Stakeholder Analysis & RACI — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-005 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Classification** | Anonymized functional roles — no personal names |

---

## 1. Stakeholder register

| ID | Role | Interest | Influence | Engagement (current) | Target engagement |
|----|------|----------|-----------|----------------------|-------------------|
| SH-O | **Owner** | Revenue, brand, strategic vendor decisions | Very high | Consulted | **Accountable** for go-live |
| SH-OPS | **Ops Lead** | Daily coordination, production, hub config | High | **Responsible** (delivery) | **Accountable** for operations adoption |
| SH-MKT | **Marketing Agency** | Campaign performance, creative, ad spend | Medium–high | Informed / partial data feed | **Consulted** — timely exports |
| SH-FIN | **Finance** | Margin, fees, KPI truth, reconciliation | High | Consulted | **Accountable** for KPI sign-off |
| SH-IT | **IT Admin** | Workspace security, APIs, service accounts | High | **Responsible** (admin) | **Accountable** for security controls |
| SH-SLS | **Sales** | Pipeline, lead response, customer comms | High | Consulted | **Responsible** for CRM data quality |

Portfolio / consulting engineering appears as **Consulted** on design artifacts only — not production operator.

---

## 2. Influence / interest matrix

```mermaid
quadrantChart
    title Client Helix Stakeholders
    x-axis Low Interest --> High Interest
    y-axis Low Influence --> High Influence
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor
    quadrant-4 Keep Informed
    Owner: [0.85, 0.95]
    Ops Lead: [0.95, 0.8]
    IT Admin: [0.7, 0.85]
    Finance: [0.8, 0.7]
    Sales: [0.9, 0.65]
    Marketing Agency: [0.75, 0.45]
```

---

## 3. RACI — program delivery

| Activity | Owner | Ops Lead | Marketing Agency | Finance | IT Admin | Sales |
|----------|:-----:|:--------:|:----------------:|:-------:|:--------:|:-----:|
| Charter & scope approval | **A** | R | I | C | C | C |
| Discovery workshop (proposed) | **A** | R | C | C | C | C |
| Workspace groups & sharing policy | I | C | I | I | **A/R** | I |
| Master workbook schema | C | **A/R** | I | C | C | C |
| E-commerce import jobs | I | R | I | C | **A** | I |
| KPI formulas & targets | C | C | C | **A/R** | I | I |
| Meta / Ads data supply | I | C | **R** | I | C | I |
| Leads & pipeline AppSheet | C | C | I | I | C | **A/R** |
| Production / fulfillment apps | C | **A/R** | I | I | C | C |
| Consent & privacy controls | **A** | C | C | I | **R** | R |
| UAT sign-off | **A** | R | C | R | R | R |
| Go-live decision | **A** | R | I | C | C | C |
| Handover to steady-state | C | **A/R** | I | C | C | C |

**A** = Accountable · **R** = Responsible · **C** = Consulted · **I** = Informed

---

## 4. RACI — steady-state operations (target)

| Activity | Owner | Ops Lead | Marketing Agency | Finance | IT Admin | Sales |
|----------|:-----:|:--------:|:----------------:|:-------:|:--------:|:-----:|
| Weekly KPI review | **A** | R | C | R | I | I |
| Import failure triage | I | **A/R** | C | C | R | I |
| Reconciliation exceptions | I | R | I | **A/R** | I | C |
| New user onboarding | I | C | I | I | **A/R** | C |
| Consent withdrawal processing | C | R | I | I | C | **A/R** |
| Schema change request | **A** | R | I | C | C | C |

---

## 5. Communication plan

| Audience | Channel | Cadence | Content |
|----------|---------|---------|---------|
| Owner | 30-min steering | Bi-weekly in build; monthly steady-state | Risks, scope, gate decisions |
| Ops + Sales | Working session | Weekly during Phase 3 | Pipeline hygiene, exceptions |
| Finance | KPI clinic | At G2 + monthly | Formula changes, reconciliation |
| IT Admin | Technical sync | As needed | Quotas, credentials, audit |
| Marketing agency | Email + shared folder SLA | Weekly (exports) | CSV delivery, column changes |

---

## 6. Limitations

- Engagement levels are **proposed** for Client Helix pilot — not contractual commitments.
- Discovery workshop (**60–90 min**) is **not completed**; RACI for KPI lock remains provisional.

---

## 7. References

- [`charter.md`](charter.md) · [`change-adoption.md`](change-adoption.md)