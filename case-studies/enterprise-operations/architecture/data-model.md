# Data Model — Synthetic Enterprise Operations

**Scope:** Logical entities for E01–E16. Physical storage in portfolio will be in-memory + JSON fixtures until prototype lands.

---

## Core entities

| Entity | Key fields | Tenancy |
|--------|------------|---------|
| `Tenant` | `tenant_id`, `display_name`, `policy_pack_id` | Platform |
| `Operator` | `operator_id`, `role`, `home_tenant` | Per tenant |
| `Queue` | `queue_id`, `channel`, `language`, `knowledge_domain_id` | Per tenant |
| `WorkItem` | `work_item_id`, `queue_id`, `state`, `priority` | Per tenant |
| `Interaction` | `interaction_id`, `work_item_id`, `started_at` | Per tenant |
| `AssistSuggestion` | `suggestion_id`, `level`, `payload_ref`, `citations[]` | Per tenant |
| `KnowledgeArticle` | `article_id`, `version`, `effective_from`, `tags[]` | Partitioned corpus |
| `IntegrationCall` | `call_id`, `product`, `latency_ms`, `outcome` | Per tenant |
| `PreparedMutation` | `draft_id`, `schema`, `idempotency_key` | L3 |
| `Approval` | `approval_id`, `draft_id`, `approver`, `consumed` | L4 |
| `OperationalEvent` | `event_id`, `type`, `marco_version`, `correlation_id` | Analytics |

Synthetic tenants:

- `TEN-AURORA` — retail consumer support pattern.  
- `TEN-BOREALIS` — utilities field-service coordination pattern.

---

## Relationships

```mermaid
erDiagram
  Tenant ||--o{ Queue : owns
  Queue ||--o{ WorkItem : receives
  WorkItem ||--o{ Interaction : contains
  Interaction ||--o{ AssistSuggestion : generates
  Tenant ||--o{ KnowledgeArticle : publishes
  WorkItem ||--o{ IntegrationCall : triggers
  PreparedMutation ||--o| Approval : requires
  IntegrationCall }o--|| PreparedMutation : may_wrap
  OperationalEvent }o--|| Interaction : derives
```

---

## Event envelope (analytics-ready)

```json
{
  "event_id": "evt_synthetic",
  "tenant_id": "TEN-AURORA",
  "correlation_id": "corr_uuid",
  "type": "assist.suggestion.accepted",
  "marco_version": "3",
  "autonomy_level": "L2",
  "occurred_at": "2026-07-15T10:00:00Z",
  "payload_minimal": {}
}
```

SDP (**TARGET**) may strip `payload_minimal` fields before BigQuery insert in a real deployment.

---

## Dictionary

See [`../data/data-dictionary.md`](../data/data-dictionary.md).