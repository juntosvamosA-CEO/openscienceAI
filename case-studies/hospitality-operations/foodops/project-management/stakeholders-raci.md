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
