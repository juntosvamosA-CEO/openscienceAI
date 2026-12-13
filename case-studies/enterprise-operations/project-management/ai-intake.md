# AI Intake — New Use Case Checklist

Before adding an assist or agent capability to scope:

| # | Question | Pass criteria |
|---|----------|---------------|
| 1 | Which tenant and queue? | Explicit `tenant_id` + `queue_id` |
| 2 | Maximum autonomy level? | ≤ Marco current cap |
| 3 | Grounding source? | Approved corpus partition |
| 4 | SoR mutation? | If yes → L3/L4 path only |
| 5 | PII exposure in logs? | SDP path defined (TARGET) |
| 6 | Evaluation method? | E13 protocol linked |
| 7 | FinOps dimension? | E15 metric named |
| 8 | Responsible-AI review? | workforce surveillance? must be No |
| 9 | Client SoR owner sign-off? | Required for production |
| 10 | Inflated outcome language? | must be No (EVID-EO-010) |

Rejected intakes: autonomous outbound email, cross-tenant training blends, unapproved HR analytics.