# Google Cloud Target Reference Mapping

**Status:** **TARGET architecture only.** Nothing in this table implies a deployed GCP organization, billing account, or CCAI instance for OpenscienceAI.

| Capability need | Google Cloud / related product (TARGET) | Portfolio touchpoint |
|-----------------|-------------------------------------------|----------------------|
| Contact center & agent desktop shell | **CCAI Platform**, Agent Assist | E04, E01 embed |
| Grounded generative assist | **Gemini** via policy-controlled endpoints | E04, E05 citations |
| Custom agents & tools | **Agent Development Kit (ADK)** on **Cloud Run** | E12 orchestration |
| API lifecycle & client products | **Apigee** | E11 products |
| Orchestration & connectors | **Application Integration** | E11 workflows |
| Analytics warehouse | **BigQuery** | E10, E13, E15 |
| Executive dashboards | **Looker** | E10 |
| Workforce SSO | **Cloud Identity** | E02 operator auth (TARGET) |
| Perimeter security | **VPC Service Controls** | E16 |
| DLP / redaction | **Sensitive Data Protection (SDP)** | logging pipelines |
| MCP-style tool surface | **MCP-inspired gateway** (portfolio pattern on Cloud Run) | E12 |

---

## Deployment topology (conceptual)

```mermaid
flowchart TB
  subgraph perim [VPC-SC Perimeter TARGET]
    RUN[Cloud Run services]
    BQ[(BigQuery)]
    GCS[Corpus buckets]
    SM[Secret Manager]
  end
  CCAI[CCAI Platform TARGET] --> RUN
  RUN --> APIG[Apigee TARGET]
  RUN --> BQ
  GCS --> RUN
  CI[Cloud Identity TARGET] --> CCAI
  SDP[Sensitive Data Protection TARGET] --> BQ
```

---

## What we deliberately do **not** map

- Client-owned CRM/ITSM SaaS innards (Salesforce schema, ServiceNow tables) — only **integration contracts**.  
- Proprietary third-party WFM optimizers — E09 uses synthetic demand curves.

---

## ADR-style decision record (summary)

| Decision | Rationale | Alternative considered |
|----------|-----------|------------------------|
| Apigee as API hub | Per-client products, keys, quotas | Point-to-point VPC peering per tool |
| BigQuery event lake | Cross-marco analytics, evaluation | SoR reporting only |
| Cloud Run for gateway | Scale-to-zero in lab; IAM per service | GKE (heavier for pilot) |
| Gemini behind grounding | Reduce off-policy replies | Fully open-ended chat |

Full traceability: [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md).