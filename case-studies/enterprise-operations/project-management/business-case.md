# Business Case — Logic Without Invented ROI

**Constraint (EVID-EO-010):** This document structures **how** a sponsor would evaluate economics—it does **not** assert achieved savings, CSAT movement, or deployment approval.

---

## Value hypothesis (qualitative)

| Driver | Mechanism | Evidence class |
|--------|-----------|----------------|
| Reduced swivel-chair | Unified read-only context card | Proposed / H-EO-01 |
| Fewer policy mis-citations | Versioned corpus + queue binding | Proposed / H-EO-02 |
| Lower rework | L3 validated drafts | Proposed / H-EO-03 |
| Governance confidence | L4 audit trail | Proposed / H-EO-04 |

---

## Cost drivers (platform)

| Category | TARGET components | Notes |
|----------|-------------------|-------|
| Real-time minutes | CCAI Platform | Per-tenant metering |
| Model inference | Gemini | Tier selection per task |
| Integration ops | Apigee, Application Integration | Per-client products |
| Analytics storage | BigQuery | Partition + retention policy |
| Compute | Cloud Run gateway | Scale-to-zero in lab |

Detail: [`finops-model.md`](finops-model.md), [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md).

---

## Decision gates for a real sponsor

1. Pilot charter signed with **one** integration scope (EVID-EO-006).  
2. Baseline instrumentation agreed (GAP-EO-001).  
3. Legal review of logging and QA use (GAP-EO-003).  
4. Marco 6 evaluation promotion criteria defined **before** scale-out.

---

## Explicit non-claims

- No “payback in N months” figure.  
- No customer satisfaction percentage.  
- No “already live for X agents” statement.