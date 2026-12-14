# Handover & Hypercare — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-013 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Transfer operational ownership from implementation to **Ops Lead** (steady-state) with a defined hypercare window and artifact inventory.

---

## 2. Handover artifacts

| Artifact | Location / system | Custodian |
|----------|-------------------|-----------|
| Master workbook | Client Helix Drive shared drive | Ops Lead |
| Apps Script project(s) | Bound to workbook + library project | IT Admin |
| AppSheet apps | Helix Leads, Production, Fulfillment, Exceptions | Ops Lead |
| Google Sites portal | Executive hub URL | Ops Lead |
| Service accounts / GCP project | IT credential vault | IT Admin |
| Architecture & data model | This case-study repo + client copy in Drive | Ops Lead |
| Runbooks | Drive `Hub/Runbooks/` | Ops Lead |
| Control plan | [`control-plan.md`](control-plan.md) | Ops Lead |
| Risk register | [`risk-register.md`](risk-register.md) | Ops Lead |

---

## 3. Hypercare (proposed 4 weeks post go-live)

| Week | Focus | Support model |
|------|-------|---------------|
| 1 | Import stability, lead alerts | Daily standup 15 min |
| 2 | Sales AppSheet adoption | Twice-weekly clinic |
| 3 | KPI narrative with Finance | Single review session |
| 4 | Control plan ownership | Handoff to steady-state cadence |

Delivery consulting role transitions from **Responsible** to **Informed** unless change order.

---

## 4. Steady-state RACI pointer

See steady-state table in [`stakeholders-raci.md`](stakeholders-raci.md).

---

## 5. Handover checklist

| # | Item | Status |
|---|------|--------|
| 1 | UAT sign-off archived | Pending pilot |
| 2 | Admin groups match RACI | Pending |
| 3 | Script trigger schedule documented | Pending |
| 4 | Agency CSV SLA signed | Pending |
| 5 | DPIA screening filed | See governance |
| 6 | Training recordings published | Pending |
| 7 | Break-glass: Script disable procedure | Pending |
| 8 | Owner accepts known limitations doc | [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |

---

## 6. Known limitations at handover

- Sheets is not ACID; concurrent editing risk remains mitigated not eliminated.
- Marketing attribution is **approximate** unless UTM discipline enforced on store.
- No Looker/BigQuery — heavy analytics requires Option D change program.
- Discovery workshop was **proposed but not completed** at documentation time — confirm KPI baselines separately.

---

## 7. References

- [`change-adoption.md`](change-adoption.md) · [`uat-plan.md`](uat-plan.md)