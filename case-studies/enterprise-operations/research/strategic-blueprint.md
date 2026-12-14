# Strategic Blueprint — Enterprise Operations Intelligence

**Source lineage:** Reconstructed sections 1–26 of the July 2026 independent enterprise-operations strategic blueprint (sanitized).  
**Classification:** Conceptual proposal + portfolio reference prototype on synthetic data. **Not** corporate strategy or live deployment.  
**Synthetic tenants:** Client Aurora (`TEN-AURORA`), Client Borealis (`TEN-BOREALIS`).  
**Navigation:** Section links below; consolidated export in [`../exports/Enterprise-Strategic-Technical-Blueprint.md`](../exports/Enterprise-Strategic-Technical-Blueprint.md).

---

## Table of contents

1. [Executive thesis](#1-executive-thesis)  
2. [Strategic problem](#2-strategic-problem)  
3. [Operating model and systems of record](#3-operating-model-and-systems-of-record)  
4. [Evidence boundary](#4-evidence-boundary)  
5. [Service delivery loop](#5-service-delivery-loop)  
6. [Operational friction themes](#6-operational-friction-themes)  
7. [Target capability outcomes](#7-target-capability-outcomes)  
8. [Enterprise reference architecture](#8-enterprise-reference-architecture)  
9. [Real-time assist plane](#9-real-time-assist-plane)  
10. [Knowledge and policy plane](#10-knowledge-and-policy-plane)  
11. [Integration and API plane](#11-integration-and-api-plane)  
12. [Data and analytics plane](#12-data-and-analytics-plane)  
13. [Security, identity, and tenant isolation](#13-security-identity-and-tenant-isolation)  
14. [Autonomy ladder L1–L4](#14-autonomy-ladder-l1l4)  
15. [Governed tool invocation](#15-governed-tool-invocation)  
16. [Agent evaluation loop](#16-agent-evaluation-loop)  
17. [Use-case portfolio](#17-use-case-portfolio)  
18. [Pilot design (historical parameters)](#18-pilot-design-historical-parameters)  
19. [Marco 0–7 roadmap](#19-marco-07-roadmap)  
20. [Responsible AI and workforce posture](#20-responsible-ai-and-workforce-posture)  
21. [FinOps and platform economics](#21-finops-and-platform-economics)  
22. [Change and adoption](#22-change-and-adoption)  
23. [Risk and control themes](#23-risk-and-control-themes)  
24. [Business case logic](#24-business-case-logic)  
25. [Portfolio modules E01–E16](#25-portfolio-modules-e01e16)  
26. [Strategic conclusion](#26-strategic-conclusion)

---

## 1. Executive thesis

Enterprise operations at scale—contact centers, service desks, and back-office case factories—already run on **mature systems of record** (CRM, ITSM, ERP). The gap is not another database; it is a **governed operational intelligence layer** that unifies real-time assist, cross-system context, knowledge retrieval, and **approved** execution.

**Thesis (PROPOSED):** A provider-operated intelligence layer, mapped to Google Cloud contact-center and agent-building patterns (**TARGET**, not deployed here), can raise consistency and reduce swivel-chair latency **without** displacing client-owned transactional authority—**if** autonomy is staged (L1→L4), tenancy is cryptographically and logically enforced, and every write path is auditable.

**Portfolio expression:** Documented blueprint + future E01–E16 synthetic workbench (Phase 9 documentation).

---

## 2. Strategic problem

| Symptom class | Typical manifestation | Why systems of record alone lag |
|---------------|----------------------|----------------------------------|
| Context fragmentation | Agent copies account IDs across four tabs | Each system optimized for its domain, not the moment of interaction |
| Policy latency | Correct answer exists in PDF tree | Knowledge not bound to queue + language + client policy version |
| Assist inconsistency | Different pop-up tools per line of business | Point solutions without shared governance |
| Escalation drag | L2 reconstructs timeline manually | Event history not normalized across integrations |
| Quality sampling bias | QA sees random slices | Hard to tie feedback to assist version and autonomy level |

**Non-claim:** No measured AHT, FCR, CSAT, or cost-per-contact improvement is stated in this repository (EVID-EO-010).

---

## 3. Operating model and systems of record

```mermaid
flowchart LR
  subgraph client [Client retained - Systems of Record]
    CRM[CRM]
    ITSM[ITSM]
    ERP[ERP]
  end
  subgraph provider [Provider owned - Operational Intelligence]
    OIL[Operational Intelligence Layer]
    ASSIST[Real-time Assist]
    GW[Governed Tool Gateway]
    KB[Knowledge Corpus]
    AN[Analytics Warehouse]
  end
  CRM --- OIL
  ITSM --- OIL
  ERP --- OIL
  OIL --> ASSIST
  OIL --> GW
  OIL --> KB
  OIL --> AN
  GW -.->|approved writes only| CRM
  GW -.->|approved writes only| ITSM
```

| Role | Owns | Does not own |
|------|------|----------------|
| Client | Master data policy, contractual SLAs, SoR configuration | Provider-wide model routing policy (unless contracted) |
| Provider | Assist UX, retrieval indices, integration adapters, audit of intelligence actions | Authoritative financial or identity records |

Synthetic illustration: Aurora retail-support queues vs Borealis utilities-field-service queues share **platform** services but never share **retrieval partitions** (see [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md)).

---

## 4. Evidence boundary

Portfolio register: [`../results/evidence.json`](../results/evidence.json).

| Label | Meaning in this case study |
|-------|----------------------------|
| Directly Observed | Sparse professional observations of multi-tool assist fragmentation (anonymized) |
| User-Reported | Supervisors/trainers on search time for policies (no numeric rates published) |
| Proposed | Target GCP mapping, Marco roadmap, pilot design |
| Implemented in Prototype | Reserved for future E01–E16 code |
| Tested | Reserved for Vitest/E2E when prototype exists |

---

## 5. Service delivery loop

```mermaid
flowchart TB
  IN[Inbound work item] --> ROUTE[Queue assignment]
  ROUTE --> CONTEXT[Context assembly]
  CONTEXT --> ASSIST[L1-L2 Assist surface]
  ASSIST --> ACT[Agent action in SoR]
  ACT --> OUT[Outcome + disposition]
  OUT --> EVENT[Normalized event]
  EVENT --> QA[Quality sample]
  EVENT --> CAP[Capacity forecast]
  EVENT --> EVAL[Assist evaluation]
```

**Design intent:** Intelligence participates **before and during** `ACT`, not only in post-hoc reporting. Events feed BigQuery-style analytics (**TARGET**) without duplicating SoR truth.

---

## 6. Operational friction themes

Themes from July 2026 framing (interpretive, not measured):

1. **Tab archaeology** — locating the “golden” record among CRM, billing, and ticket views.  
2. **Policy version uncertainty** — agents unsure which client addendum applies to a promo dispute.  
3. **Draft-but-don’t-send risk** — generative tools suggesting customer-facing text without policy grounding.  
4. **Escalation re-narration** — L2 rebuilds story instead of inheriting structured timeline.  
5. **Integration brittleness** — brittle point-to-point scripts per client instead of governed API products.

Hypotheses formalized in [`hypotheses.md`](hypotheses.md).

---

## 7. Target capability outcomes

Capabilities are **design targets**, not verified production outcomes:

| Capability | Operator-visible effect | Enabling components (TARGET GCP mapping) |
|------------|-------------------------|------------------------------------------|
| Unified assist card | Single surface for suggestions, checklists, citations | CCAI Platform / Agent Assist, Gemini |
| Grounded answers | Responses tied to approved articles | Corpus + retrieval + citation policy |
| Prepared mutations | L3 fills CRM/ITSM fields for review | ADK agents + Application Integration |
| Approved execution | L4 posts after explicit approval | Gateway + Apigee policies + audit |
| Cross-client ops BI | Queue health without data commingling | BigQuery tenant partitions + Looker |
| Secure operator access | SSO + scoped tool tokens | Cloud Identity, VPC-SC, SDP |

---

## 8. Enterprise reference architecture

```mermaid
flowchart TB
  subgraph edge [Agent Desktop Edge]
    DESK[CCAI Agent Desktop / Custom Embed]
  end
  subgraph rt [Real-Time Plane - TARGET]
    CCAI[CCAI Platform]
    AA[Agent Assist]
    GEM[Gemini models via policy]
  end
  subgraph compute [Services - TARGET]
    CR[Cloud Run microservices]
    ADK[Agent Development Kit runtimes]
    MCPGW[MCP-inspired Tool Gateway]
  end
  subgraph int [Integration - TARGET]
    APIG[Apigee API hub]
    APPINT[Application Integration]
  end
  subgraph data [Data - TARGET]
    BQ[BigQuery]
    LKR[Looker]
    GCS[Corpus storage]
  end
  subgraph sec [Security - TARGET]
    CI[Cloud Identity]
    VPC[VPC Service Controls]
    SDP[Sensitive Data Protection]
  end
  DESK --> CCAI --> AA
  AA --> GEM
  AA --> CR
  CR --> ADK
  ADK --> MCPGW
  MCPGW --> APIG
  APIG --> APPINT
  APPINT --> BQ
  BQ --> LKR
  sec --- compute
  sec --- data
```

**Legend:** All named Google products are **architecture mappings** for discussion and future pilot engineering—not components running in OpenscienceAI.

---

## 9. Real-time assist plane

**L1 Assist** surfaces:

- Suggested next questions aligned to client playbook sections.  
- Automatic highlighting of anomaly fields (e.g., plan mismatch) when integration read succeeds.  
- Language-aware phrasing hints **without** auto-sending customer email.

**Non-goal in pilot:** Fully autonomous conversational replacement of human agents for regulated disputes.

CCAI Platform (**TARGET**) hosts telephony/chat pipes; Agent Assist hooks provide suggestion streaming; Gemini (**TARGET**) restricted to grounded generation templates in early Marco phases.

---

## 10. Knowledge and policy plane

| Artifact type | Versioning | Tenancy |
|---------------|------------|---------|
| SOP articles | Semantic version per client | `TEN-AURORA` vs `TEN-BOREALIS` indices |
| Promotional addenda | Effective date ranges | Queue-scoped metadata |
| Legal holds | Binary presence flags | Suppress retrieval when active |

Retrieval must fail closed when confidence or policy tags are missing—portfolio module **E05**.

---

## 11. Integration and API plane

**Pattern:** Apigee (**TARGET**) exposes **integration products** per client capability tier:

- `read_account_context` — read-only, high volume, cached.  
- `prepare_case_update` — L3 draft payload, idempotent key.  
- `execute_case_update` — L4, requires approval ticket id.

Application Integration (**TARGET**) orchestrates retries, dead-letter, and secret rotation—without storing SoR payloads in prompt logs.

```mermaid
sequenceDiagram
  participant Agent as Agent UI
  participant GW as Tool Gateway
  participant APIG as Apigee TARGET
  participant SoR as Client ITSM TARGET
  Agent->>GW: propose_tool(call_id, L3 draft)
  GW->>GW: policy + tenancy check
  GW-->>Agent: prepared_payload + citations
  Agent->>GW: approve(L4, approval_id)
  GW->>APIG: signed execute
  APIG->>SoR: mutation
  SoR-->>GW: ack + correlation_id
  GW-->>Agent: receipt
```

---

## 12. Data and analytics plane

**Ingestion (TARGET):** Normalized interaction events (assist shown, suggestion accepted/rejected, tool latency, approval outcome) land in BigQuery with **tenant_id** and **marco_version** columns.

**Consumption:** Looker explores for operations leadership—queue depth, assist adoption rate, error budgets on integrations. **No** fabricated “saved hours” dashboards in this repository.

```mermaid
flowchart LR
  EV[Operational events] --> ING[Streaming / batch ingest TARGET]
  ING --> BQ[(BigQuery TARGET)]
  BQ --> LKR[Looker TARGET]
  BQ --> EVAL[Offline evaluation sets]
  CORP[Corpus lineage] --> BQ
```

SDP (**TARGET**) classifies and redacts PII before logging to analytics where required.

---

## 13. Security, identity, and tenant isolation

Operators authenticate via Cloud Identity (**TARGET**) with workforce identity federation. Service accounts are **per tenant integration**, not shared mega-keys.

VPC Service Controls (**TARGET**) perimeter around BigQuery, corpus buckets, and secret manager. See tenant diagram in [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md).

---

## 14. Autonomy ladder L1–L4

| Level | Name | Agent experience | System behavior |
|-------|------|------------------|-----------------|
| L1 | Assist | Tips, checklists, links | No SoR mutation |
| L2 | Recommend | Ranked actions with rationale | One-click open in SoR, human confirms |
| L3 | Prepare | Pre-filled forms, draft tickets | Hold in gateway until explicit send |
| L4 | Execute with approval | Supervisor/coach approves | Gateway executes once; receipt logged |

Levels above L4 (unsupervised execute) were **explicitly excluded** from July 2026 pilot scope.

Full model: [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md).

---

## 15. Governed tool invocation

MCP-inspired gateway (portfolio **E12**) requirements:

1. Tool manifest with risk tier and required approval role.  
2. Correlation id spanning assist suggestion → tool call → SoR receipt.  
3. Denylist for destructive verbs without break-glass policy.  
4. Prompt logging **excludes** raw PAN/SSN via SDP hooks (**TARGET**).

```mermaid
stateDiagram-v2
  [*] --> Proposed
  Proposed --> PolicyChecked: gateway
  PolicyChecked --> Denied: fail closed
  PolicyChecked --> Prepared: L3
  Prepared --> AwaitingApproval: L4
  AwaitingApproval --> Executed: approver + token
  AwaitingApproval --> Cancelled: timeout
  Executed --> [*]
  Denied --> [*]
  Cancelled --> [*]
```

---

## 16. Agent evaluation loop

```mermaid
flowchart TB
  GOLD[Golden transcript sets] --> REPLAY[Offline replay]
  REPLAY --> METRICS[Policy adherence / citation rate]
  SHADOW[Shadow mode in pilot] --> METRICS
  METRICS --> GATE[Marco promotion gate]
  GATE --> WIDE[Wider agent cohort]
```

Module **E13** holds experiment protocols; no production transcript data in OpenscienceAI.

---

## 17. Use-case portfolio

| Priority | Use case | Autonomy cap | Primary modules |
|----------|----------|--------------|-----------------|
| P0 | Grounded policy Q&A for queue | L2 | E05, E04 |
| P0 | Context card across CRM+ITSM read | L1 | E11, E04 |
| P1 | L3 ticket field preparation | L3 | E12, E06 |
| P1 | Escalation timeline synthesis | L2 | E07, E01 |
| P2 | QA scoring assist | L2 | E08, E13 |
| P3 | Capacity shift recommendations | L2 | E09, E10 |

---

## 18. Pilot design (historical parameters)

**July 2026 proposed pilot envelope** (not executed in this repo):

| Parameter | Value |
|-----------|-------|
| Operations | One operation (e.g., single regional site) |
| Queue | One queue type |
| Language | One language |
| Knowledge domain | One approved corpus partition |
| Integration | One read path + one write-with-approval path |
| Agents | ~20–50 |
| Duration | 6–8 weeks |
| Success signals | Qualitative readiness gates + instrumentation online—not committed ROI |

Detailed gates: [`../project-management/pilot-design.md`](../project-management/pilot-design.md), [`../validation/pilot-gates.md`](../validation/pilot-gates.md).

---

## 19. Marco 0–7 roadmap

| Marco | Focus | Exit criteria (conceptual) |
|-------|-------|---------------------------|
| 0 | Charter, tenancy model, risk register | Signed pilot scope document (external) |
| 1 | Identity + Apigee skeleton | Operators SSO; no production traffic |
| 2 | Read-only context integration | Context card < agreed latency budget in test |
| 3 | L1–L2 assist live on pilot queue | Shadow metrics collection |
| 4 | L3 prepare on one mutation type | Zero unsupervised writes |
| 5 | L4 approval workflow | Dual-control audit trail |
| 6 | Evaluation promotion | Offline + shadow thresholds met (TBD with sponsor) |
| 7 | Hardening + FinOps | SLOs, alerting, per-tenant cost views |

```mermaid
gantt
  title Marco 0-7 illustrative sequencing
  dateFormat YYYY-MM
  section Foundation
  Marco 0 Charter           :m0, 2026-07, 1M
  Marco 1 Identity APIs     :m1, after m0, 1M
  section Assist
  Marco 2 Read context      :m2, after m1, 2M
  Marco 3 L1-L2 live        :m3, after m2, 2M
  section Execute
  Marco 4 L3 prepare        :m4, after m3, 2M
  Marco 5 L4 approval       :m5, after m4, 2M
  section Scale
  Marco 6 Evaluation        :m6, after m5, 2M
  Marco 7 Hardening FinOps  :m7, after m6, 2M
```

Dates are **illustrative** for storytelling; not a committed program schedule.

---

## 20. Responsible AI and workforce posture

- Assist is **decision support**, not performance surveillance automation.  
- QA insights aggregate at queue/cohort level in public materials.  
- Generative outputs display citations or “insufficient grounding” states.  
- Policy: [`../governance/responsible-ai.md`](../governance/responsible-ai.md).

---

## 21. FinOps and platform economics

Model categories (no dollar baselines claimed):

- Per-minute CCAI usage, Gemini token buckets, BigQuery scanned bytes, Cloud Run idle vs peak.  
- Per-tenant chargeback dimensions for internal governance.

See [`../project-management/finops-model.md`](../project-management/finops-model.md).

---

## 22. Change and adoption

Champions per queue, shadow-week for coaches, translation of SOP deltas into corpus release notes, and explicit **rollback** switch per Marco.

[`../project-management/change-adoption.md`](../project-management/change-adoption.md).

---

## 23. Risk and control themes

Top themes: cross-tenant data leakage, unsupervised generative customer content, integration over-permissioning, approval fatigue, vendor model drift. FMEA linkage in [`../project-management/fmea.md`](../project-management/fmea.md).

---

## 24. Business case logic

**Allowed:** Time-and-motion **frameworks**, sensitivity sliders with labeled assumptions, cost **drivers** (handle time variance unexplained).

**Forbidden in portfolio:** Invented savings percentages, customer satisfaction deltas, or “already deployed at scale” language.

[`../project-management/business-case.md`](../project-management/business-case.md), [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md).

---

## 25. Portfolio modules E01–E16
**SSOT:** Module IDs/names follow [`../data/module-manifest.json`](../data/module-manifest.json) (Phase 9.2 alignment).


| ID | Module | Blueprint role |
|----|--------|----------------|
| E01 | Enterprise Operations Command Center | Service delivery loop control tower |
| E02 | Client & Contract Management | Aurora/Borealis isolation UX |
| E03 | Contact Center Operations | Queue and workforce inputs |
| E04 | Agent Workspace & Copilot | L1–L2 assist surfaces |
| E05 | Ticketing & Incident Lifecycle | Case/incident lifecycle |
| E06 | Knowledge Management | Corpus governance |
| E07 | QA Intelligence | Sampling and rubrics |
| E08 | SLA Risk & Capacity Planning | Staffing and SLA risk |
| E09 | Root Cause Analysis | Structured RCA |
| E10 | Client Portal | Tenant stakeholder views |
| E11 | AI Agent Registry & Evaluation | Registry + evaluation lab |
| E12 | Governed Tool Gateway | L1–L4 tool authority |
| E13 | Integration Center | Simulated SoR connectors |
| E14 | Data & Business Intelligence | Indicators with honest denominators |
| E15 | Identity, Security & Governance | AuthZ simulation + audit |
| E16 | FinOps & Commercial Intelligence | Cost framing (no invented ROI) |

Playbook: [`../implementation/playbook/README.md`](../implementation/playbook/README.md).

---

## 26. Strategic conclusion

Client systems of record remain authoritative; the provider’s differentiated bet is a **governed, tenant-safe operational intelligence layer** with staged autonomy and honest evaluation. July 2026 blueprint argued that Google’s contact-center, agent, integration, and data stack (**as a target map**) is a coherent home for that layer—provided Marco 0–7 discipline, a narrow pilot, and fail-closed security.

OpenscienceAI captures that argument as **reproducible research documentation** and a future synthetic laboratory—without dressing proposal as deployment.

**Next artifacts:** [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md), [`../results/evidence.json`](../results/evidence.json).