# FinOps Model

**TARGET billing surfaces** — illustrative allocation dimensions for multi-tenant operations.

---

## Cost allocation tags

| Tag | Example values |
|-----|----------------|
| `tenant_id` | TEN-AURORA, TEN-BOREALIS |
| `marco_version` | 0–7 |
| `queue_id` | AUR-RET-CHAT-EN |
| `model_tier` | flash / pro (conceptual) |
| `integration_product` | read_account_context |

---

## Unit economics (structural)

| Meter | Driver |
|-------|--------|
| CCAI agent-minute | Voice/chat handle time |
| Gemini tokens | Grounded completions per suggestion |
| BigQuery bytes scanned | Dashboard + eval queries |
| Cloud Run request | Gateway + ADK tool calls |
| Apigee transactions | SoR API throughput |

---

## Governance

- Monthly tenant showback report (internal sponsor).  
- Anomaly alerts on token spike per queue.  
- No committed budget figures in OpenscienceAI docs.

Module **E15** will surface synthetic meters for training workshops.