# Evaluation Plan

**Companion:** [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md), E13 module.

---

## Layers

| Layer | Method | Data |
|-------|--------|------|
| Unit | Vitest on gateway, tenancy, approvals | Synthetic fixtures (Pending) |
| Integration | Mock Apigee products | Record/replay JSON |
| Offline | Golden transcripts | Sanitized synthetic dialogs |
| Shadow | Assist visible; no auto-send | Pilot only (external) |
| UAT | Coach sign-off rubric | [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md) |

---

## Metrics (non-outcome)

Allowed: citation rate, policy-block rate, integration error rate, approval turnaround, suggestion override rate.

**Not allowed without baseline:** “% AHT improvement”, CSAT delta, cost savings.

---

## Promotion (Marco 6)

Require: offline leaderboard stability **and** coach shadow acceptance trend agreed by sponsor — thresholds **TBD**, not numerically invented here.