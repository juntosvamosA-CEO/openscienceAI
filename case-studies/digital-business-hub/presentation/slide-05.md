# Slide 5 — Systems of record

| Domain | Authority | Hub role |
|--------|-----------|----------|
| Paid orders, refunds | **E-commerce store** | Import + reconcile only |
| Pipeline, tasks | Governed **Sheets** | CRM-lite |
| Production status | Sheets + **AppSheet** | Operational updates |
| Ad metrics | Ad platforms | CSV/API import |
| Consent | **Consent records** tab | Marketing gate |

WooCommerce REST is a **plausible** connector — production stack **not verified** (ADR-HUB-002).