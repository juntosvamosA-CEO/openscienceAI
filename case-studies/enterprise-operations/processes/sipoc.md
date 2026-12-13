# SIPOC — Pilot Queue (One Integration)

| SIPOC | Detail |
|-------|--------|
| **Suppliers** | Client policy owners; integration team; corpus curators |
| **Inputs** | Work items; CRM/ITSM read APIs; approved articles; operator SSO |
| **Process** | Route → assemble context → L1–L2 assist → agent acts → optional L3–L4 → close |
| **Outputs** | Resolved work items; operational events; QA samples |
| **Customers** | End customers (via agent); client account managers; provider ops leadership |

**Scope locks (pilot design):** one `tenant_id`, one `queue_id`, one `language`, one `knowledge_domain_id`.