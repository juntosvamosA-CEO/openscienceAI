# FinOps Model — Multi-Tenant Cost Allocation

> **Document ID:** EO-PM-FIN · **Version:** 1.0 · **Date:** 2026-12-13  
> **Constraint:** TARGET billing surfaces only — illustrative allocation dimensions. No committed budget figures, negotiated pricing, or vendor quotes.

---

## 1. Purpose

This document defines the **cost allocation model** for a multi-tenant operational intelligence platform. It structures how platform costs would be attributed to tenants, queues, and capability tiers for FinOps governance.

Module **E15** surfaces synthetic meters for training workshops; this document provides the conceptual framework behind those meters.

---

## 2. Cost Allocation Tags

Every billable resource in the TARGET architecture carries allocation tags enabling per-tenant showback and chargeback:

| Tag | Description | Example Values |
|-----|-------------|----------------|
| `tenant_id` | Client tenant identifier | `TEN-AURORA`, `TEN-BOREALIS` |
| `marco_version` | Capability phase for cost trending | `0`–`7` |
| `queue_id` | Queue for granular allocation | `AUR-RET-CHAT-EN`, `BOR-UTL-VOICE-EN` |
| `model_tier` | Gemini model selection | `flash`, `pro` |
| `integration_product` | Apigee product for per-integration costing | `read_account_context`, `execute_case_update` |
| `autonomy_level` | L1–L4 for cost segmentation by capability | `L1`, `L2`, `L3`, `L4` |
| `environment` | Deployment environment | `lab`, `pilot`, `production` |

---

## 3. Unit Economics (Structural)

### 3.1 Per-Interaction Cost Components

| Meter | Driver | Scales With | TARGET Component |
|-------|--------|-------------|------------------|
| CCAI agent-minute | Voice/chat handle time duration | Interactions × AHT | CCAI Platform |
| Gemini tokens | Grounded completions per suggestion | Interactions × suggestions × tokens | Gemini API |
| BigQuery bytes scanned | Dashboard queries + evaluation replay | Query volume × data scanned | BigQuery |
| Cloud Run requests | Gateway + ADK tool calls | Interactions × (1 + integrations) | Cloud Run |
| Apigee transactions | SoR API throughput | Interactions × integration calls | Apigee |
| Storage (corpus) | Knowledge article count × versions | Tenant × articles × versions | Cloud Storage |
| Storage (events) | Operational event volume × retention | Events × payload size × months | BigQuery Storage |

### 3.2 Per-Tenant Fixed Components

| Component | Description | Allocation |
|-----------|-------------|------------|
| Apigee API product | Per-tenant product configuration | Per tenant onboarded |
| Integration adapter | Per-client SoR connector | Per tenant × SoR type |
| Corpus partition | Per-tenant knowledge domain setup | Per tenant |
| Identity group | Per-tenant workforce federation | Per tenant |
| Secret Manager entries | Per-tenant integration credentials | Per tenant × integration |

---

## 4. Allocation Models

### 4.1 Direct Attribution (Preferred)

Where resource tags allow, costs are attributed directly to the consuming tenant:

```
Tenant A variable cost = Σ (tagged resource usage where tenant_id = TEN-AURORA)
```

Directly attributable: CCAI minutes, Gemini tokens, Apigee calls, BigQuery scans with tenant filter, Cloud Run requests tagged per-tenant.

### 4.2 Shared Platform Allocation

Some costs are shared across tenants and allocated by agreed formula:

| Shared Cost | Allocation Method | Rationale |
|-------------|-------------------|-----------|
| Apigee organization fee | Equal split or interaction-weighted | Platform availability cost |
| VPC-SC perimeter | Equal split | Security baseline for all tenants |
| Monitoring/alerting | Interaction-weighted | Usage-proportional |
| Platform engineering labor | Negotiated per contract | Contract-dependent |

### 4.3 FinOps Maturity Levels

| Level | Capability | Pilot Status |
|-------|-----------|-------------|
| **Crawl** | Tag all resources; monthly aggregate report | Minimum for pilot |
| **Walk** | Per-tenant showback; model tier optimization | Target for Marco 7 |
| **Run** | Real-time cost dashboards; automated tier selection; chargeback | Post-pilot scale |

---

## 5. Cost Optimization Levers

| Lever | Mechanism | Impact |
|-------|-----------|--------|
| **Gemini tier selection** | Flash for simple suggestions; Pro for complex reasoning | 2–10× token cost difference |
| **BigQuery slot reservation** | Predictable workloads use flat-rate slots | Reduces per-query cost variance |
| **Cloud Run min-instances** | Zero for lab; non-zero for latency-sensitive pilot | Trade-off: cost vs cold-start latency |
| **Corpus deduplication** | Shared articles across queues (same tenant) | Reduces storage and indexing cost |
| **Suggestion caching** | Cache frequent grounded answers per queue | Reduces Gemini token volume |
| **Event retention tiering** | Hot (30d) → warm (90d) → cold (1y) | BigQuery storage cost optimization |
| **Apigee caching** | Cache read-only context responses | Reduces client SoR API call volume |

---

## 6. Governance Framework

### 6.1 Reporting Cadence

| Report | Audience | Frequency | Content |
|--------|----------|-----------|---------|
| Tenant showback | Client account manager | Monthly | Per-tenant cost breakdown by component |
| Queue-level detail | Operations manager | Weekly (pilot) | Per-queue cost and usage metrics |
| Model tier analysis | ML engineering | Per Marco gate | Token usage by tier; optimization recommendations |
| Anomaly alerts | FinOps team | Real-time | Spike detection on token or API call volume |
| Budget tracking | Pilot sponsor | Weekly | Actual vs allocated pilot budget |

### 6.2 Anomaly Detection Rules

| Rule | Trigger | Action |
|------|---------|--------|
| Token spike per queue | > 3σ from 7-day rolling mean | Alert FinOps + ML ops; investigate suggestion density |
| API error rate spike | > error budget for integration product | Alert integration engineering; consider circuit breaker |
| Storage growth anomaly | > 2× expected monthly growth | Review event payload size and retention policy |
| Cross-tenant cost imbalance | Tenant cost > 150% of interaction-weighted expectation | Investigate integration complexity or model tier mismatch |

### 6.3 Budget Controls

| Control | Mechanism | Enforcement |
|---------|-----------|-------------|
| Pilot budget ceiling | Pre-committed budget with sponsor | Weekly tracking + alert at 80% |
| Per-tenant cap | Maximum monthly variable cost per tenant | Apigee quota + Cloud Run concurrency |
| Model tier policy | Default flash; pro requires justification | ADK agent config + E16 policy flag |

---

## 7. Synthetic Meters (Portfolio E15)

Module **E15 FinOps Telemetry** in the prototype surfaces synthetic cost dimensions for demonstration:

| Synthetic Meter | Illustrates |
|----------------|-------------|
| Token count per suggestion | Gemini cost driver |
| Gateway requests per interaction | Cloud Run + Apigee cost driver |
| Event count per tenant | BigQuery storage driver |
| Integration calls per queue | Apigee transaction driver |

These meters use deterministic synthetic data (`SEED = 42`); they do **not** represent real Google Cloud billing data or negotiated pricing.

---

## 8. Explicit Non-Claims

- No committed budget figures in OpenscienceAI documentation.
- No vendor-negotiated pricing referenced.
- No production billing account or cost export.
- Synthetic meters are illustrative; not billable usage.

---

## References

- [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — sensitivity formulas
- [`business-case.md`](business-case.md) — business case framework
- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §21 — FinOps section
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT
