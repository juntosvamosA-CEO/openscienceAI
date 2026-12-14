# AI-Native Enterprise Operations — Strategic & Technical Blueprint



---

# AI-Native Enterprise Operations — Case Study Documentation

> **Classification:** Independent conceptual strategic proposal (July 2026) within the OpenscienceAI portfolio, plus a **reference prototype** on synthetic data. **Not** an approved corporate strategy, production deployment, or measured savings claim.  
> **Boundary:** The **provider** owns the operational intelligence layer; each **client** retains CRM, ITSM, ERP, and related systems of record.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json) — edit claim text only there.

## Anonymization Notice

Synthetic tenants **Client Aurora** (`TEN-AURORA`) and **Client Borealis** (`TEN-BOREALIS`) illustrate multi-tenant boundaries. This repository **does not** name employers, real BPO clients, vendor tenants, or proprietary integration endpoints. Google Cloud product names appear as **target architecture mappings** only — not as deployed or contracted components in this portfolio.

---

## Status

| Layer | Status | Notes |
|-------|--------|-------|
| Strategic blueprint (July 2026 reconstruction) | Documented | Sections 1–26 in [`research/strategic-blueprint.md`](research/strategic-blueprint.md) |
| Historical vs portfolio separation | Documented | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Target Google reference architecture | Documented | [`architecture/google-reference.md`](architecture/google-reference.md) — **not deployed** |
| Domain engines / workbench E01–E16 | **Implemented in Prototype / Tested** | `src/features/enterprise-operations` + Vitest + Playwright |
| Professional documentation library | **Complete** | [`documents/`](documents/) — 14 deliverables (Phase 9.2) |
| Live CRM/ITSM connectors, AHT/CSAT deltas, ROI | **Pending** | EVID-EO-010; no invented outcomes |
| Autonomy above L4 unsupervised execute | **Blocked** | L4 requires explicit human approval in blueprint and gateway |

---

## Reading Paths by Role

### Executive / Operations VP
1. [Executive Summary](documents/01-executive-summary.md) — strategic thesis and portfolio boundary
2. [Feasibility Study](documents/06-feasibility-study.md) — go/no-go framing and cost drivers
3. [Presentation Deck](presentation/) — 12-slide executive narrative
4. [Results & Limitations](results/results-and-limitations.md) — honest scope of what is demonstrated

### ️ Enterprise / Solution Architect
1. [Operational Research Report](documents/03-operational-research-report.md) — problem framing and hypotheses
2. [Architecture Overview](architecture/overview.md) → [Google Reference](architecture/google-reference.md) → [Tenant Isolation](architecture/tenant-isolation.md)
3. [Feasibility Study §§ Technical, Integration](documents/06-feasibility-study.md)
4. [Risk & Security Assessment](documents/11-risk-security-compliance-assessment.md)

### Project / Program Manager
1. [Project Management Plan](documents/09-project-management-plan.md) — charter, WBS, RACI, Marco roadmap
2. [Process Engineering Dossier](documents/10-process-engineering-dossier.md) — methodology justification
3. [PM source files](project-management/) — charter, risk register, business case, FinOps, etc.
4. [Validation Results](documents/13-validation-experimental-results.md) — acceptance matrices

### Engineer / Developer
1. [Implementation Playbook](implementation/playbook/) — E01–E16 chapter-by-chapter
2. [Application code](../../src/features/enterprise-operations/) — domain engines, fixtures, workbench
3. [Validation Results](documents/13-validation-experimental-results.md) — test coverage and defect tracing
4. [References & Methodology](documents/14-references-methodology-register.md) — technology and methodology sources

### Security / Compliance Reviewer
1. [Risk, Security & Compliance](documents/11-risk-security-compliance-assessment.md) — single-document view
2. [Responsible AI](governance/responsible-ai.md) — workforce posture
3. [Security & Privacy](project-management/security-privacy.md) — TARGET controls and privacy themes

---

## Document Library (Markdown + PDF)

Markdown is canonical; PDFs are sanitized publication derivatives ([`exports/`](exports/)).

| Priority deliverable | Markdown | PDF |
|----------------------|----------|-----|
| Executive presentation | [`presentation/`](presentation/) | [Slides](exports/Enterprise-Executive-Presentation-Slides.pdf) · [Bound](exports/AI-Native-Enterprise-Operations-Executive-Presentation.pdf) |
| Executive summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) | [PDF](exports/Enterprise-Executive-Summary.pdf) |
| Operational research | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) | [PDF](exports/Enterprise-Operational-Research-Report.pdf) |
| Business case | [`project-management/business-case.md`](project-management/business-case.md) | [PDF](exports/Enterprise-Business-Case.pdf) |
| Feasibility study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) | [PDF](exports/Enterprise-Feasibility-Study.pdf) |
| Architecture blueprint | [`architecture/`](architecture/) · [`research/strategic-blueprint.md`](research/strategic-blueprint.md) | [Blueprint PDF](exports/AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf) |
| Implementation playbook | [`implementation/playbook/`](implementation/playbook/) | (included in Blueprint PDF) |
| Project management plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) | [PDF](exports/Enterprise-Project-Management-Plan.pdf) |
| Financial analysis | [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md) | [PDF](exports/Enterprise-Financial-Analysis.pdf) |
| Validation report | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) | [PDF](exports/Enterprise-Validation-Experimental-Results.pdf) |

Full index: [`documents/README.md`](documents/README.md) · Export index: [`exports/README.md`](exports/README.md)

---

## Navigate

| Area | Path |
|------|------|
| **Document library (14 deliverables)** | [**`documents/`**](documents/) |
| Strategic blueprint (26 sections) | [`research/strategic-blueprint.md`](research/strategic-blueprint.md) |
| Historical design choices | [`research/historical-design-choices.md`](research/historical-design-choices.md) |
| Hypotheses | [`research/hypotheses.md`](research/hypotheses.md) |
| Project management dossier | [`project-management/`](project-management/) |
| Processes (as-is/to-be, SIPOC, BPMN) | [`processes/`](processes/) |
| Architecture | [`architecture/`](architecture/) |
| Implementation playbook (E01–E16) | [`implementation/playbook/`](implementation/playbook/) |
| Data contracts | [`data/`](data/) |
| Validation & pilots | [`validation/`](validation/) |
| Results & evidence register | [`results/`](results/) |
| Executive presentation | [`presentation/`](presentation/) |
| Responsible AI | [`governance/responsible-ai.md`](governance/responsible-ai.md) |
| Consolidated exports (PDF + markdown) | [`exports/`](exports/) |
| Application source code | [`../../src/features/enterprise-operations/`](../../src/features/enterprise-operations/) |

---

## Reproduce

```bash
npm ci
npm test -- tests/features/enterprise-operations
npm run build
npm run test:e2e -- e2e/enterprise-workflows.spec.ts
npm run export:enterprise-pdfs
npm run dev        # portfolio section #enterprise — E01–E16
```

Synthetic seed and snapshot export are available from the workbench toolbar (`enterprise-snapshot.json`).

---

## Module Map (Code ↔ Docs)

| Module | Workbench | Playbook |
|--------|-----------|----------|
| E01 | Command Center | [`implementation/playbook/chapter-01.md`](implementation/playbook/chapter-01.md) |
| E02 | Clients & Contracts | chapter-02 |
| E03 | Contact Center | chapter-03 |
| E04 | Agent Workspace | chapter-04 |
| E05 | Ticketing | chapter-05 |
| E06 | Knowledge | chapter-06 |
| E07 | QA Intelligence | chapter-07 |
| E08 | SLA / Capacity | chapter-08 |
| E09 | RCA | chapter-09 |
| E10 | Client Portal | chapter-10 |
| E11 | Agent Registry | chapter-11 |
| E12 | Tool Gateway | chapter-12 |
| E13 | Integrations | chapter-13 |
| E14 | Data / BI | chapter-14 |
| E15 | Security & Governance | chapter-15 |
| E16 | FinOps | chapter-16 |

Manifest: [`data/module-manifest.json`](data/module-manifest.json).

Application code: `src/features/enterprise-operations/`.

---

## Document Library Quick Index

| # | Document | Link |
|---|----------|------|
| 01 | Executive Summary | [`documents/01-executive-summary.md`](documents/01-executive-summary.md) |
| 02 | Executive Presentation | [`documents/02-executive-presentation.md`](documents/02-executive-presentation.md) |
| 03 | Operational Research Report | [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md) |
| 04 | Project Charter | [`documents/04-project-charter.md`](documents/04-project-charter.md) |
| 05 | Business Case | [`documents/05-business-case.md`](documents/05-business-case.md) |
| 06 | Feasibility Study | [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md) |
| 07 | Architecture Blueprint | [`documents/07-architecture-blueprint.md`](documents/07-architecture-blueprint.md) |
| 08 | Implementation Playbook | [`documents/08-implementation-playbook.md`](documents/08-implementation-playbook.md) |
| 09 | Project Management Plan | [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md) |
| 10 | Process Engineering Dossier | [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md) |
| 11 | Risk, Security & Compliance | [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md) |
| 12 | Financial Analysis | [`documents/12-financial-analysis.md`](documents/12-financial-analysis.md) |
| 13 | Validation & Results | [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md) |
| 14 | References & Methodology | [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md) |



---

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


---

# Historical Design Choices vs Portfolio Implementation

**Purpose:** Separate what was framed in the **July 2026 independent strategic blueprint** from what this OpenscienceAI repository actually implements, tests, or claims.

| Dimension | July 2026 historical blueprint | OpenscienceAI Phase 9 portfolio |
|-----------|--------------------------------|----------------------------------|
| Authority | Personal strategic proposal; not corporate approval | Documentation + synthetic reference (Implemented / Tested in Phase 9 / 9.1; live connectors Pending) |
| Tenants | Abstract multi-client BPO pattern | `TEN-AURORA`, `TEN-BOREALIS` synthetic fixtures only |
| Google Cloud | **Target** mapping (CCAI, Gemini, ADK, Apigee, etc.) | No live GCP project; diagrams labeled TARGET |
| Client systems | CRM / ITSM / ERP remain client-owned | Simulated event stubs in future `fixtures/` |
| Autonomy | L1 Assist → L4 Execute **with approval** | Portfolio will cap unsupervised execute; L4 gated |
| Pilot scope | One op, one queue, one language, one KB domain, one integration, ~20–50 agents, 6–8 weeks | **Design parameters only** — not executed in repo |
| Roadmap | Marco 0–7 | Documented; not a program plan with dates |
| Evidence | Professional observations of fragmented assist tools | `evidence.json`; **Directly Observed** used sparingly |
| Metrics | No committed AHT, FCR, CSAT, or savings % | Sensitivity **models** without baseline measurements |

---

## Historical choices locked in July 2026 (do not retroactively “deploy”)

1. **Intelligence layer ownership:** Provider operates cross-client operational intelligence; clients keep authoritative transactional records.
2. **Assist-first, execute-last:** Default posture L1–L2; L3 prepares mutations; L4 never silent for financial, identity, or contractual writes.
3. **Single integration pilot:** Prove one read-heavy + one write-with-approval path before expanding connector surface.
4. **Knowledge domain isolation:** One approved corpus per pilot queue; no cross-client retrieval without explicit tenancy filters.
5. **Human-in-the-loop for tool calls:** MCP-inspired gateway pattern with policy, audit, and dual-control for high-risk tools.
6. **Evaluation before scale:** Offline transcript replay + shadow mode before widening agent population.

---

## New portfolio implementation details (Phase 9+)

| Item | Rationale |
|------|-----------|
| E01–E16 module taxonomy | Aligns warehouse W01–W12 pattern to enterprise ops domains |
| `module-manifest.json` | Traceability for future Vitest and E2E |
| Synthetic queue/case generators | Deterministic seed; no production exports |
| Local keyword knowledge retrieval | Mirrors W11 pattern — no mandatory external LLM for public demo |
| Evidence register `EVID-EO-*` | GOV-005/006 compliance; no inflated categories |
| Export bundle markdown | Executive, technical blueprint, PM dossier consolidation |

---

## Explicit non-decisions

- **Not chosen:** Replace client CRM/ITSM with provider datastore.  
- **Not chosen:** Unsupervised generative replies to end customers in pilot.  
- **Not chosen:** Commingle Aurora and Borealis training or retrieval indices.  
- **Not chosen:** Publish numeric ROI or satisfaction improvements without measurement (EVID-EO-010).

---

## References

- [`strategic-blueprint.md`](strategic-blueprint.md)  
- [`../architecture/google-reference.md`](../architecture/google-reference.md)  
- [`../results/evidence.json`](../results/evidence.json)


---

# Architecture Overview — Enterprise Operations Intelligence

**System:** Independent reference prototype (Phase 9 / 9.1 — **Implemented / Tested**) on **synthetic** multi-tenant operations data. Live CRM/ITSM connectors remain Pending.  
**Not:** Live CCAI tenant, client CRM, or production Apigee organization.

---

## Layered reference model

| Layer | Title | Portfolio module | Target cloud mapping |
|-------|-------|------------------|----------------------|
| A | Client systems of record | E11 stubs | CRM, ITSM, ERP (external) |
| B | Integration & API products | E11, E12 | Apigee, Application Integration |
| C | Operational event fabric | E06, E15 | Pub/Sub → BigQuery (TARGET) |
| D | Real-time assist & agents | E04, E12 | CCAI, Agent Assist, ADK, Gemini |
| E | Knowledge & policy | E05 | Corpus + retrieval |
| F | Command, QA, governance | E01, E08, E16 | Looker, audit sinks |
| G | Analytics & evaluation | E10, E13 | BigQuery, offline replay |

```mermaid
flowchart TB
  subgraph sor [Layer A - Client SoR external]
    CRM[CRM]
    ITSM[ITSM]
  end
  subgraph intel [Provider Operational Intelligence - portfolio]
    B[Layer B APIs / Gateway E11-E12]
    C[Layer C Events E06 E15]
    D[Layer D Assist E04]
    E[Layer E Knowledge E05]
    F[Layer F Command E01 E08 E16]
    G[Layer G Analytics E10 E13]
  end
  sor -.->|read write TARGET| B
  B --> C --> G
  D --> B
  E --> D
  F --> D
  UI[Enterprise Workbench React Implemented] --> F
  UI --> D
```

---

## Command center as first interface

**E01 Ops Command Center** is the primary leadership and coach surface:

- Queue health, escalation backlog, integration error budget.  
- Links into E07 exceptions and E14 approval queues.  
- Does **not** mutate client SoR without E12 gateway paths.

GenAI (**TARGET**) participates in assist and explanation layers—not as authoritative billing or entitlement logic (deterministic checks in future domain code).

---

## Key invariants (target)

| Invariant | Enforcement (planned) |
|-----------|------------------------|
| `tenant_id` on every event and retrieval query | E02, E16 |
| Autonomy default ≤ L2 in pilot | E14 policy |
| L4 single-use approval tokens | E12, E14 |
| No cross-tenant corpus bleed | Vitest negative suite (Pending) |
| PII minimization in analytics | SDP mapping (TARGET) |

---

## Related documents

- [`google-reference.md`](google-reference.md) — product mapping  
- [`data-model.md`](data-model.md) — entities  
- [`autonomy-model.md`](autonomy-model.md) — L1–L4  
- [`tenant-isolation.md`](tenant-isolation.md) — Aurora / Borealis


---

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


---

# Autonomy Model — L1 Assist through L4 Execute

**Historical authority:** July 2026 blueprint used **L1 Assist, L2 Recommend, L3 Prepare, L4 Execute with approval**. Levels beyond L4 (unsupervised execute) are **out of pilot scope** and blocked in portfolio policy.

---

## Level definitions

| Level | Operator label | Machine affordances | SoR impact |
|-------|----------------|---------------------|------------|
| **L1** | Assist | Hints, links, read-only context highlights | None |
| **L2** | Recommend | Ranked next actions, draft text in sandbox | None until human acts in SoR |
| **L3** | Prepare | Validated draft payloads in gateway queue | Staged only |
| **L4** | Execute (approved) | Single POST/PATCH after approver action | Mutates SoR via integration |

---

## Incident / approval lifecycle

```mermaid
stateDiagram-v2
  [*] --> OpenWorkItem
  OpenWorkItem --> Assisting: L1-L2
  Assisting --> PreparePending: agent requests L3
  PreparePending --> AwaitingApproval: validation ok
  PreparePending --> Assisting: validation fail
  AwaitingApproval --> Executed: L4 approved
  AwaitingApproval --> Assisting: rejected
  Executed --> ClosedWorkItem
  Assisting --> Escalated: exception
  Escalated --> Assisting: coach takeover
```

Module **E14** owns state transitions; **E12** executes allowed transitions only.

---

## Progressive rollout (Marco alignment)

| Marco | Maximum autonomy |
|-------|------------------|
| 0–1 | L0 (instrumentation only) |
| 2–3 | L1–L2 |
| 4 | L3 on one mutation template |
| 5+ | L4 with approval for that template |

Rollback: downgrade max level via E16 policy flag without redeploying SoR.

---

## Fail-closed rules

1. Missing `tenant_id` → deny tool registration.  
2. Approval token reuse → reject and audit.alert.  
3. Generative customer email → requires L2+ human send in SoR; no L4 email in pilot design.  
4. Cross-tenant article citation → block suggestion.

Tests: [`../validation/test-plan.md`](../validation/test-plan.md) (Pending implementation).


---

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


---

# Tenant Isolation — Client Aurora & Client Borealis

**Synthetic clients:**

| `tenant_id` | Display name | Illustrative domain |
|-------------|--------------|---------------------|
| `TEN-AURORA` | Client Aurora | Retail order/support queues |
| `TEN-BOREALIS` | Client Borealis | Utilities work-order coordination |

---

## Isolation planes

| Plane | Mechanism (TARGET + portfolio) |
|-------|--------------------------------|
| Identity | Cloud Identity groups scoped per tenant |
| API credentials | Separate Apigee apps per tenant |
| Corpus | Physical or logical index partition per `tenant_id` |
| Analytics | BigQuery row access policies on `tenant_id` |
| Network | VPC-SC perimeter; no shared admin SA |
| Assist session | Session claim must match queue tenant |

```mermaid
flowchart TB
  subgraph aurora [TEN-AURORA]
    QA[Queues A*]
    KA[Corpus partition A]
    SA_A[Integration creds A]
  end
  subgraph borealis [TEN-BOREALIS]
    QB[Queues B*]
    KB[Corpus partition B]
    SB[Integration creds B]
  end
  GW[Tool Gateway E12]
  GW --> SA_A
  GW --> SB
  E05[Knowledge E05] --> KA
  E05 --> KB
  QA x--x QB
  KA x--x KB
```

Legend: `x--x` = must never share retrieval or session context.

---

## Negative test catalog (planned)

| ID | Scenario | Expected |
|----|----------|----------|
| TISO-01 | Aurora operator queries Borealis article id | Empty + audit |
| TISO-02 | Replay event with mismatched tenant | Reject ingest |
| TISO-03 | Shared dev key in manifest lint | CI failure |

---

## Break-glass

Emergency cross-tenant platform admin views are **out of scope** for public prototype; production would require separate audited break-glass ADR (Pending).


---

# Responsible AI — Enterprise Operations

**Alignment:** GOV-006 scientific transparency; EVID-EO-010 (no inflated workforce outcome claims).

---

## Principles

1. **Decision support, not discipline automation** — Assist must not auto-generate performance scores for HR action.  
2. **Grounding or abstain** — Customer-affecting text requires citations or `insufficient` state.  
3. **Staged autonomy** — Default L1–L2 in early Marco; L4 only with recorded approver.  
4. **Tenancy respect** — No cross-client retrieval or training commingling.  
5. **Transparency** — Show assist version and marco cap in coach tools (E16).

---

## Prohibited patterns (pilot)

- Covert sentiment scoring for disciplinary use.  
- Unsupervised outbound email/SMS to end customers.  
- Biometric monitoring.  
- Using synthetic portfolio metrics as if production-validated.

---

## Human oversight

| Autonomy | Oversight |
|----------|-----------|
| L1–L2 | Agent in loop |
| L3 | Agent confirms draft |
| L4 | Named approver role |

Escalation: E07 routes to coach with immutable timeline.

---

## References

- [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §20  
- [`../project-management/ai-intake.md`](../project-management/ai-intake.md)  
- [`../results/evidence.json`](../results/evidence.json)


---

# Playbook Chapter 01 — E01 Enterprise Operations Command Center

## Purpose

Command-center control tower for queue depth, escalation backlog, integration error budget, and autonomy-cap indicators across synthetic tenants.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Ops Command Center mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e01.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E01 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E01.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 02 — E02 Client & Contract Management

## Purpose

Client/contract registry for Aurora/Borealis-style tenants: membership, contract scope, and SoR ownership boundaries.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Tenant & Client Boundary mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e02.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E02 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E02.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 03 — E03 Contact Center Operations

## Purpose

Contact-center queue and workforce model: routing inputs, agent availability, and interaction volume fixtures.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Queue & Workforce Model mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e03.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E03 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E03.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 04 — E04 Agent Workspace & Copilot

## Purpose

Agent workspace with governed assist surfaces (L1–L2): context card, draft suggestions, and human-in-the-loop controls.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Real-Time Agent Assist mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e04.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E04 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E04.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 05 — E05 Ticketing & Incident Lifecycle

## Purpose

Ticketing and incident lifecycle: create/update/resolve work items with auditability and tenant isolation.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Knowledge & Policy Corpus mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e05.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E05 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E05.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 06 — E06 Knowledge Management

## Purpose

Knowledge management: versioned corpus partitions, retrieval fail-closed behavior, and prompt-injection defenses.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Work-Item Routing mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e06.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E06 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E06.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 07 — E07 QA Intelligence

## Purpose

QA intelligence: sampling, rubric scoring, and coverage metrics distinct from raw interaction counts.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Exceptions & Escalations mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e07.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E07 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E07.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 08 — E08 SLA Risk & Capacity Planning

## Purpose

SLA risk and capacity planning: threshold monitoring, staffing scenarios, and risk vs breach distinctions.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Quality & Compliance mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e08.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E08 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E08.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 09 — E09 Root Cause Analysis

## Purpose

Root-cause analysis workspace: structured timelines, contributing factors, and linked corrective actions.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Capacity & Forecast mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e09.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E09 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E09.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 10 — E10 Client Portal

## Purpose

Client portal views for authorized tenant stakeholders (read-scoped synthetic dashboards and case status).

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Executive Analytics mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e10.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E10 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E10.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 11 — E11 AI Agent Registry & Evaluation

## Purpose

AI agent registry and evaluation lab: registered assistants, capability declarations, and promotion gates.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Integration Fabric mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e11.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E11 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E11.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 12 — E12 Governed Tool Gateway

## Purpose

Governed tool gateway (L1–L4): authority checks, SoD on L4, SHA-256 approval/idempotency digests.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Governed Tool Gateway mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e12.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E12 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E12.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 13 — E13 Integration Center

## Purpose

Integration center: simulated CRM/ITSM connectors, outbox/inbox, delivery_failed ≠ SoR sync.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Agent Evaluation Lab mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e13.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E13 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E13.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 14 — E14 Data & Business Intelligence

## Purpose

Data and BI: operational indicators with honest null/`n/a` denominators; no invented AHT/CSAT deltas.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Autonomy & Approvals mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e14.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E14 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E14.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 15 — E15 Identity, Security & Governance

## Purpose

Identity, security, and governance simulation: identity-derived permissions, tenant membership, audit trail.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for FinOps Telemetry mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e15.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E15 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E15.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).



---

# Playbook Chapter 16 — E16 FinOps & Commercial Intelligence

## Purpose

FinOps and commercial intelligence framing: cost drivers and illustrative metering — not measured ROI (EVID-EO-010).

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Governance Console mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e16.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E16 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E16.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).
