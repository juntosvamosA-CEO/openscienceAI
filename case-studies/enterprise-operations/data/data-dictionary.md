# Data Dictionary — Enterprise Operations (Synthetic)

**Seed:** Future `SEED = 42` in `src/features/enterprise/fixtures` (Pending).  
**Tenants:** `TEN-AURORA`, `TEN-BOREALIS`.

---

## Tenant

| Field | Type | Description |
|-------|------|-------------|
| `tenant_id` | string | Stable key (`TEN-*`) |
| `display_name` | string | UI label (Client Aurora / Borealis) |
| `policy_pack_id` | string | Bundle of rubrics and retention rules |

## Queue

| Field | Type | Description |
|-------|------|-------------|
| `queue_id` | string | Unique per tenant |
| `channel` | enum | `voice`, `chat`, `async` |
| `language` | string | BCP-47 (`en-US` in pilot design) |
| `knowledge_domain_id` | string | Corpus partition binding |

## WorkItem

| Field | Type | Description |
|-------|------|-------------|
| `work_item_id` | string | Case/ticket surrogate |
| `state` | enum | `new`, `active`, `escalated`, `resolved`, `closed` |
| `priority` | int | 1 (highest) – 5 |

## AssistSuggestion

| Field | Type | Description |
|-------|------|-------------|
| `level` | enum | `L1`, `L2`, `L3` (display only until gateway) |
| `citations` | array | `{article_id, version}` |
| `grounding_status` | enum | `grounded`, `insufficient`, `blocked` |

## PreparedMutation (L3)

| Field | Type | Description |
|-------|------|-------------|
| `idempotency_key` | string | Prevents duplicate SoR writes |
| `schema` | string | e.g. `itsm.ticket.update.v1` |
| `payload` | object | Validated against JSON schema |

## Approval (L4)

| Field | Type | Description |
|-------|------|-------------|
| `approval_id` | string | UUID |
| `consumed` | boolean | Single-use enforcement |
| `approver_role` | enum | `coach`, `team_lead` |

## OperationalEvent

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Dot notation (`assist.suggestion.shown`) |
| `marco_version` | string | Roadmap phase marker |
| `correlation_id` | string | Cross-service trace |

---

## Sample queue IDs (illustrative)

| tenant_id | queue_id | Purpose |
|-----------|----------|---------|
| TEN-AURORA | `AUR-RET-CHAT-EN` | Retail chat support |
| TEN-BOREALIS | `BOR-FLD-VOICE-EN` | Field-service voice |

Full contracts will ship with prototype code; this dictionary governs documentation consistency in Phase 9.