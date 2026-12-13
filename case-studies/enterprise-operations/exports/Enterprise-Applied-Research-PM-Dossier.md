# AI-Native Enterprise Operations — Applied Research & Project Management Dossier



---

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


---

# Business Case — Logic Without Invented ROI

**Constraint (EVID-EO-010):** This document structures **how** a sponsor would evaluate economics—it does **not** assert achieved savings, CSAT movement, or deployment approval.

---

## Value hypothesis (qualitative)

| Driver | Mechanism | Evidence class |
|--------|-----------|----------------|
| Reduced swivel-chair | Unified read-only context card | Proposed / H-EO-01 |
| Fewer policy mis-citations | Versioned corpus + queue binding | Proposed / H-EO-02 |
| Lower rework | L3 validated drafts | Proposed / H-EO-03 |
| Governance confidence | L4 audit trail | Proposed / H-EO-04 |

---

## Cost drivers (platform)

| Category | TARGET components | Notes |
|----------|-------------------|-------|
| Real-time minutes | CCAI Platform | Per-tenant metering |
| Model inference | Gemini | Tier selection per task |
| Integration ops | Apigee, Application Integration | Per-client products |
| Analytics storage | BigQuery | Partition + retention policy |
| Compute | Cloud Run gateway | Scale-to-zero in lab |

Detail: [`finops-model.md`](finops-model.md), [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md).

---

## Decision gates for a real sponsor

1. Pilot charter signed with **one** integration scope (EVID-EO-006).  
2. Baseline instrumentation agreed (GAP-EO-001).  
3. Legal review of logging and QA use (GAP-EO-003).  
4. Marco 6 evaluation promotion criteria defined **before** scale-out.

---

## Explicit non-claims

- No “payback in N months” figure.  
- No customer satisfaction percentage.  
- No “already live for X agents” statement.


---

# Change & Adoption

---

## Personas

| Persona | Concern | Adoption lever |
|---------|---------|----------------|
| Frontline agent | Extra clicks, trust | L1 value first; citations visible |
| Coach | Accountability | Approval audit clarity |
| Client PM | Brand/regulatory | Corpus sign-off workflow |
| Integration engineer | Fragile APIs | Apigee product template |

---

## Adoption waves (aligned to pilot)

1. **Shadow week** — assist visible to coaches only.  
2. **Opt-in agents** — volunteers with feedback channel.  
3. **Cohort default-on L1** — escape hatch to disable suggestions.  
4. **L2–L3** — after gate G3 (see pilot-gates).  
5. **L4** — coaches trained on rejection taxonomy.

---

## Rollback

| Trigger | Action |
|---------|--------|
| Cross-tenant incident | Marco max autonomy → L0; disable retrieval |
| Integration error > budget | Read-only degrade |
| Legal hold | Corpus freeze flag in E16 |

Communications templates remain internal; not published in portfolio.


---

# Project Charter — Enterprise Operations Intelligence

| Field | Value |
|-------|--------|
| Project name | Enterprise Operations Intelligence (portfolio reference) |
| Type | Independent conceptual strategic proposal + synthetic laboratory |
| Sponsor (portfolio) | OpenscienceAI portfolio owner |
| Proposal anchor | July 2026 blueprint reconstruction |
| Production sponsor | **Not established** in this repository |

---

## Problem statement

Multi-client operations run on **client-owned** CRM, ITSM, and ERP platforms. Agents lose time to context fragmentation and policy-version uncertainty. Point assist tools lack shared governance, tenancy, and staged autonomy (EVID-EO-001, EVID-EO-002).

---

## Objectives

| # | Objective | Success criteria (portfolio) |
|---|-----------|------------------------------|
| O1 | Reconstruct 26-section strategic blueprint | `research/strategic-blueprint.md` |
| O2 | Document target Google architecture mapping | `architecture/google-reference.md` |
| O3 | Define E01–E16 module playbook | 16 chapters + manifest |
| O4 | Establish evidence register without inflated outcomes | `results/evidence.json` |
| O5 | Publish pilot **design** (not execution) | `pilot-design.md`, `validation/pilot-gates.md` |

**Out of scope:** Live CCAI integration, measured ROI, corporate strategy approval.

---

## Methodology

| Activity | Tag |
|----------|-----|
| July 2026 strategic framing | (H) historical |
| SIPOC, BPMN, FMEA, Marco roadmap | (M) |
| Synthetic twin (Pending) | (N) |

---

## Deliverables

| Deliverable | Location | Phase 9 status |
|-------------|----------|----------------|
| Blueprint & hypotheses | research/ | Done |
| PM dossier | project-management/ | Done |
| Playbook E01–E16 | implementation/playbook/ | Done |
| Workbench code | src/features/enterprise | Pending |

---

## References

- [`wbs-roadmap.md`](wbs-roadmap.md)  
- [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../results/evidence.json`](../results/evidence.json)


---

# Control Plan

| Control | Type | Frequency | Evidence |
|---------|------|-----------|----------|
| Tenant filter on retrieval | Preventive | Every query | E05 audit log |
| Gateway schema validation | Preventive | Every L3 payload | E12 receipts |
| Approval single-use | Detective | Per L4 execute | E14 immutability |
| Integration error budget | Detective | Daily | E01 dashboard |
| Corpus version lint | Preventive | Each publish | CI on fixtures |
| Marco max-autonomy flag | Preventive | Per environment | E16 config |
| QA rubric sample | Detective | Weekly pilot | E08 records |
| Evidence register accuracy | Administrative | Per release | evidence.json review |

Non-production portfolio: controls documented; automated enforcement Pending in code.


---

# Evaluation Plan

**Companion:** [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md), E13 module.

---

## Layers

| Layer | Method | Data |
|-------|--------|------|
| Unit | Vitest on gateway, tenancy, approvals | Synthetic fixtures (Pending) |
| Integration | Mock Apigee products | Record/replay JSON |
| Offline | Golden transcripts | Sanitized synthetic dialogs |
| Shadow | Assist visible; no auto-send | Pilot only (external) |
| UAT | Coach sign-off rubric | [`../validation/uat-acceptance.md`](../validation/uat-acceptance.md) |

---

## Metrics (non-outcome)

Allowed: citation rate, policy-block rate, integration error rate, approval turnaround, suggestion override rate.

**Not allowed without baseline:** “% AHT improvement”, CSAT delta, cost savings.

---

## Promotion (Marco 6)

Require: offline leaderboard stability **and** coach shadow acceptance trend agreed by sponsor — thresholds **TBD**, not numerically invented here.


---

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


---

# FMEA — Enterprise Operations Intelligence

| ID | Failure mode | Effect | S | O | D | RPN | Controls |
|----|--------------|--------|---|---|---|-----|----------|
| F-EO-01 | Cross-tenant retrieval | Wrong client policy applied | 10 | 3 | 4 | 120 | Corpus partition; TISO tests |
| F-EO-02 | L4 executed without approval | Unauthorized SoR change | 10 | 2 | 3 | 60 | Single-use token; fail closed |
| F-EO-03 | Stale article version cited | Customer mis-advised | 8 | 5 | 5 | 200 | Version metadata; QA sample |
| F-EO-04 | PII in analytics lake | Regulatory breach | 10 | 3 | 4 | 120 | SDP TARGET; minimization |
| F-EO-05 | Integration storm on outage | Agent desktop blank | 6 | 4 | 4 | 96 | Cached context TTL; degrade L1 |
| F-EO-06 | Model hallucination unflagged | Trust erosion | 7 | 4 | 5 | 140 | grounding_status blocked |
| F-EO-07 | Approval queue timeout | Stuck work items | 5 | 5 | 3 | 75 | Escalation to coach |
| F-EO-08 | Shared service account | Credential blast radius | 9 | 2 | 3 | 54 | Per-tenant SAs TARGET |

**Scale:** S/O/D 1–10 (not calibrated to production data). RPN = S×O×D for prioritization workshops only.


---

# Pilot Design — Historical July 2026 Parameters

**Status:** Design only. **Not** executed in OpenscienceAI (EVID-EO-006).

---

## Scope envelope

| Dimension | Parameter |
|-----------|-----------|
| Operations | Single operation (one geographic or logical site) |
| Queue | One queue type (e.g., retail chat **or** field voice — not both) |
| Language | One language (pilot design assumed `en-US`) |
| Knowledge domain | One corpus partition per tenant policy |
| Integration | One read-only context product + one L4 write template |
| Agents | Approximately **20–50** |
| Calendar | **6–8 weeks** of instrumented operation after shadow week |

Synthetic illustration: `TEN-AURORA` queue `AUR-RET-CHAT-EN` **or** `TEN-BOREALIS` `BOR-FLD-VOICE-EN` — pick one for a real pilot, not both simultaneously in v1.

---

## Phases within pilot

| Week block | Activity | Autonomy cap |
|------------|----------|--------------|
| 0 | Shadow instrumentation, coach training | L0–L1 |
| 1–2 | Context card + L1 hints live | L1 |
| 3–4 | L2 recommendations + citations | L2 |
| 5–6 | L3 prepare on selected fields | L3 |
| 7–8 | L4 on same template with approvals | L4 |

---

## Instrumentation (minimum)

- Assist suggestion shown / accepted / overridden.  
- Integration latency and error class.  
- Approval queue time and rejection reasons.  
- **No** individual performance ranking in sponsor dashboards (responsible-AI).

Gates: [`../validation/pilot-gates.md`](../validation/pilot-gates.md).


---

# Requirements Traceability Matrix

| Req ID | Requirement | Source | Module | Verification |
|--------|-------------|--------|--------|--------------|
| REQ-EO-001 | Provider owns intelligence layer; client owns SoR | Blueprint §3 | E02, E11 | Doc review |
| REQ-EO-002 | L1–L4 autonomy ladder with L4 approval | Blueprint §14 | E14 | State tests Pending |
| REQ-EO-003 | Tenant isolation Aurora/Borealis | Blueprint §13 | E02, E05, E16 | TISO-* Pending |
| REQ-EO-004 | Grounded citations or insufficient state | Blueprint §10 | E05, E04 | Vitest Pending |
| REQ-EO-005 | MCP-inspired tool gateway manifest | Blueprint §15 | E12 | Schema tests Pending |
| REQ-EO-006 | Single integration pilot scope | Blueprint §18 | E11 | Pilot charter |
| REQ-EO-007 | Marco 0–7 phased rollout | Blueprint §19 | E16 | Gate checklist |
| REQ-EO-008 | No invented ROI in public artifacts | EVID-EO-010 | All PM | Review |
| REQ-EO-009 | Offline + shadow evaluation before scale | Blueprint §16 | E13 | Protocol |
| REQ-EO-010 | FinOps dimensions per tenant | Blueprint §21 | E15 | Aggregate tests Pending |
| REQ-EO-011 | Apigee product pattern for integrations | Blueprint §11 | E11 | Mock contracts |
| REQ-EO-012 | BigQuery event envelope with tenant_id | data-model | E06, E15 | Fixture lint |
| REQ-EO-013 | Responsible AI workforce posture | Blueprint §20 | E08, E16 | Policy text |
| REQ-EO-014 | Target GCP mapping labeled not deployed | google-reference | architecture | Doc review |
| REQ-EO-015 | E01 command center navigation | Blueprint §25 | E01 | E2E Pending |


---

# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|----|------|------------|--------|------------|-------|
| R-EO-01 | Cross-tenant data leakage | M | Critical | Partition tests TISO-*; VPC-SC TARGET | Platform eng |
| R-EO-02 | Unsupervised generative reply to customer | M | High | Cap L2 in pilot; no L4 messaging | Product |
| R-EO-03 | Integration over-permissioned writes | M | High | Apigee scopes; L4 only | Integration |
| R-EO-04 | Approval fatigue / rubber-stamping | M | Med | UX + sampling audits | Ops QA |
| R-EO-05 | Model drift breaks citations | L | Med | E13 replay gates | ML ops |
| R-EO-06 | Cost overrun on CCAI/Gemini | M | Med | E15 telemetry | FinOps |
| R-EO-07 | Conflicting client policy on corpus | M | Med | Client A on corpus publish | Client PM |
| R-EO-08 | Inflated portfolio claims | L | High | EVID-EO-010; governance review | Portfolio owner |

Review cadence: each Marco gate.


---

# Security & Privacy

**Scope:** Target enterprise pattern + portfolio synthetic demo constraints.

---

## Security themes

| Theme | TARGET control | Portfolio |
|-------|----------------|-----------|
| Identity | Cloud Identity SSO | Simulated roles in fixtures |
| Perimeter | VPC-SC around BQ, buckets, Run | Documented only |
| API abuse | Apigee quotas, OAuth scopes | E11 mocks |
| Secrets | Secret Manager rotation | No real secrets in repo |
| Audit | Immutable approval + gateway logs | E14 event schema |

---

## Privacy themes

- Minimize fields in `OperationalEvent` payloads.  
- SDP classification for transcripts (**TARGET**) before analytics.  
- No biometric or keystroke surveillance in design.  
- Workforce analytics aggregate at queue level in external comms (see responsible-AI).

---

## Data residency

Production residency is **client contract dependent** — not specified in synthetic case study.

Gap: GAP-EO-003 legal review before real interaction logging.


---

# Stakeholders & RACI

**Legend:** R = Responsible, A = Accountable, C = Consulted, I = Informed

| Activity | Provider Ops VP | Client IT | Integration Eng | Coaches | Agents | Legal/Privacy | Portfolio Owner |
|----------|-----------------|-----------|-----------------|---------|--------|---------------|-----------------|
| Blueprint & prototype docs | C | I | C | I | I | C | **A/R** |
| Tenancy model | R | C | R | I | I | C | A |
| Apigee products (TARGET) | I | C | **R** | I | I | I | I |
| Assist UX (L1–L2) | C | I | C | **R** | C | C | I |
| L4 approval policy | C | C | I | **R** | I | C | I |
| Corpus publishing | C | **A** | I | R | I | C | I |
| Pilot design | **R** | C | C | C | I | C | A |
| Production go-live | **A** | R | R | C | I | **A** | I |

**Note:** Client Aurora / Borealis are **synthetic**; RACI illustrates typical multi-client BPO pattern.


---

# TCO / ROI Sensitivity (Illustrative Only)

> **EO-DOC-012-SRC** · Version 1.1 · 2026-12-13  
> **⚠ SYNTHETIC / STRUCTURAL** — No baseline dollars or outcome percentages are asserted (EVID-EO-010)

---

## 1. Purpose

Frame how a sponsor would evaluate economics **after** instrumentation exists. This document supplies transparent formulas and labeled synthetic bands for workshop use. It does **not** assert achieved savings, CSAT movement, or deployment approval.

---

## 2. Variables (sponsor-supplied in a real program)

| Variable | Symbol | Role |
|----------|--------|------|
| Loaded agent hour cost | \(C_h\) | € / hour |
| Pilot agent count | \(N\) | headcount in pilot |
| Pilot weeks | \(W\) | 6–8 design default |
| Hours/week per agent (productive) | \(H\) | assumption |
| Assumed AHT reduction fraction | \(a\) | **Forbidden as claim** until GAP-EO-001 closed |
| Platform variable cost (TARGET) | \(C_p\) | CCAI + model + BQ (assumption) |
| Integration build (one product) | \(C_i\) | one-time |
| Annual support / FinOps overhead | \(C_s\) | € / year |

---

## 3. Formulas

**Pilot labor cost (baseline):**

\[
L_{pilot} = N \cdot W \cdot H \cdot C_h
\]

**Illustrative gross benefit (ONLY if \(a\) measured):**

\[
B_{pilot} = a \cdot L_{pilot}
\]

**Year-0 CAPEX-like:**

\[
CAPEX_0 = C_i + C_{enable}
\]

(where \(C_{enable}\) = enablement / change — assumption)

**Annual OPEX (TARGET):**

\[
OPEX_{yr} = C_p + C_s
\]

**3-year TCO:**

\[
TCO_3 = CAPEX_0 + 3 \cdot OPEX_{yr}
\]

**Simple ROI (illustrative):**

\[
ROI_3 = \frac{3 \cdot (B_{yr} - OPEX_{yr}) - CAPEX_0}{TCO_3}
\]

If \(a = 0\) (no measured handle-time movement), \(B = 0\) and ROI is non-positive absent other verified benefits.

---

## 4. Synthetic scenario bands (workshop placeholders)

| Input | Conservative | Base | Optimistic | Provenance |
|-------|-------------:|-----:|-----------:|------------|
| \(N\) | 20 | 35 | 50 | Pilot design range |
| \(W\) | 8 | 7 | 6 | Design |
| \(H\) (h/wk) | 30 | 32 | 35 | Assumption |
| \(C_h\) (€) | 35 | 40 | 45 | Assumption |
| \(a\) | 0.00 | 0.00 | 0.00 | **Forced zero** — no invented AHT % |
| \(C_i\) (€) | 120 000 | 90 000 | 70 000 | Assumption |
| \(C_{enable}\) (€) | 40 000 | 30 000 | 25 000 | Assumption |
| \(C_p\) (€/yr) | 85 000 | 65 000 | 50 000 | TARGET metering assumption |
| \(C_s\) (€/yr) | 25 000 | 18 000 | 12 000 | Assumption |

### Derived (with \(a = 0\))

| Metric | Conservative | Base | Optimistic |
|--------|-------------:|-----:|-----------:|
| \(L_{pilot}\) | 168 000 | 313 600 | 472 500 |
| \(B_{pilot}\) | 0 | 0 | 0 |
| \(CAPEX_0\) | 160 000 | 120 000 | 95 000 |
| \(OPEX_{yr}\) | 110 000 | 83 000 | 62 000 |
| \(TCO_3\) | 490 000 | 369 000 | 281 000 |
| ROI | n/a (no verified benefit) | n/a | n/a |

**Teaching point:** Until GAP-EO-001 closes with measured \(a\) (or other verified benefit streams), any positive ROI chart would be fabricated. OpenscienceAI therefore publishes **cost structure + zero-benefit honesty**.

---

## 5. Sensitivity dimensions (qualitative)

| If increased… | TCO direction | Benefit uncertainty |
|---------------|---------------|---------------------|
| Model tier quality | ↑ | Depends on grounding (H-EO-02) |
| Assist surface area | ↑ | Requires evaluation gates |
| Log retention | ↑ | Audit benefit, not AHT |
| Approval steps | May ↑ handle time | ↓ execution risk |

---

## 6. Forbidden outputs in OpenscienceAI

- NPV with fabricated inputs  
- “% AHT reduction” without GAP-EO-001  
- CSAT delta claims  
- “Payback in N months” as achieved fact  

**Related:** [`business-case.md`](business-case.md) · [`finops-model.md`](finops-model.md) · [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md)



---

# WBS & Marco Roadmap

---

## Work breakdown (documentation + prototype)

| WBS | Work package | Output |
|-----|--------------|--------|
| 1.0 | Research & blueprint | strategic-blueprint.md, hypotheses |
| 2.0 | Architecture | overview, google-reference, tenant-isolation |
| 3.0 | PM dossier | charter through finops |
| 4.0 | Processes | SIPOC, BPMN, as-is/to-be |
| 5.0 | Playbook E01–E16 | implementation/playbook/* |
| 6.0 | Validation package | test-plan, pilot-gates |
| 7.0 | Evidence & results | evidence.json, matrices |
| 8.0 | Reference code (Pending) | src/features/enterprise |
| 9.0 | Portfolio UI section (Pending) | #enterprise workbench |

---

## Marco 0–7 alignment

| Marco | WBS emphasis | Autonomy |
|-------|--------------|----------|
| 0 | 1.0, 3.0 charter | — |
| 1 | 2.0 identity/API TARGET | L0 |
| 2 | 5.0 E11 read integration | L1 context |
| 3 | 5.0 E04 assist | L1–L2 |
| 4 | 5.0 E12 L3 | L3 |
| 5 | 5.0 E14 L4 | L4 |
| 6 | 5.0 E13 evaluation | promote |
| 7 | 3.0 finops, 6.0 hardening | steady state |

See gantt in [`../research/strategic-blueprint.md`](../research/strategic-blueprint.md) §19.


---

# SIPOC — Pilot Queue (One Integration)

| SIPOC | Detail |
|-------|--------|
| **Suppliers** | Client policy owners; integration team; corpus curators |
| **Inputs** | Work items; CRM/ITSM read APIs; approved articles; operator SSO |
| **Process** | Route → assemble context → L1–L2 assist → agent acts → optional L3–L4 → close |
| **Outputs** | Resolved work items; operational events; QA samples |
| **Customers** | End customers (via agent); client account managers; provider ops leadership |

**Scope locks (pilot design):** one `tenant_id`, one `queue_id`, one `language`, one `knowledge_domain_id`.


---

# BPMN — Interaction with Governed Assist

```mermaid
flowchart TD
  Start([Work item offered]) --> Assign[Assign to agent]
  Assign --> ReadCtx[Read integration assemble card]
  ReadCtx --> L1[L1 hints shown]
  L1 --> Decision{Agent needs mutation?}
  Decision -->|No| SoRManual[Agent updates SoR manually]
  Decision -->|Yes L2| Rec[L2 recommendation]
  Rec --> AcceptRec{Accept?}
  AcceptRec -->|No| SoRManual
  AcceptRec -->|Yes prepare| L3[L3 draft in gateway]
  L3 --> Valid{Schema valid?}
  Valid -->|No| L1
  Valid -->|Yes| L4req[L4 approval request]
  L4req --> Appr{Approver}
  Appr -->|Reject| L1
  Appr -->|Approve| Execute[Gateway execute SoR]
  Execute --> Close([Resolve + events])
  SoRManual --> Close
```

**Pools (conceptual):** Agent desktop | Provider gateway | Client SoR (external).


---

# As-Is / To-Be — Operational Intelligence

## As-is (observed pattern — anonymized)

| Step | Actor | Pain |
|------|-------|------|
| 1 | Agent | Accept work item in client CRM/ITSM |
| 2 | Agent | Open 2–4 additional tabs for billing, orders, prior tickets |
| 3 | Agent | Search internal KB or PDF share — unclear version |
| 4 | Agent | Type disposition; optional macros |
| 5 | Coach | Sample interactions post-hoc |
| 6 | Reporting | Batch exports from each SoR |

**Characteristics:** Intelligence fragmented; no provider-unified assist; writes only via native SoR UI.

---

## To-be (target — PROPOSED)

| Step | Actor | Capability |
|------|-------|------------|
| 1 | Agent | Work item routes with queue metadata (E06) |
| 2 | Assist | L1 context card from read integration (E04, E11) |
| 3 | Assist | L2 recommendations with citations (E05) |
| 4 | Agent | Confirm or edit; optional L3 prepare (E12) |
| 5 | Coach | L4 approve selected mutations (E14) |
| 6 | Platform | Events to analytics (E15, E10) |
| 7 | QA | Rubric tied to assist version (E08, E13) |

**Characteristics:** Provider intelligence layer; SoR remains authoritative; staged autonomy.

---

## Gap list

| Gap | Marco |
|-----|-------|
| No unified context | 2 |
| No governed writes | 4–5 |
| No evaluation harness | 6 |


---

# Research Hypotheses — Enterprise Operations Intelligence

**Program:** Enterprise Operations Intelligence (synthetic reference).  
**Evidence linkage:** Claims map to `EVID-EO-*` in [`../results/evidence.json`](../results/evidence.json).

---

## H-EO-01 — Context assembly reduces swivel-chair time

**Statement:** When read-only CRM and ITSM context is assembled into a single assist card (L1), agents spend less time on tab archaeology than when using disconnected point tools.

**Status:** Proposed — requires authorized time-motion study in a pilot.  
**Falsification:** No statistically significant reduction in observed navigation events vs control week.  
**Prototype path:** E04 + E11 synthetic event counters.

---

## H-EO-02 — Grounded retrieval lowers policy version errors

**Statement:** Queue-scoped knowledge with explicit version metadata reduces incorrect policy citations versus unstructured full-text search.

**Status:** Proposed.  
**Falsification:** QA rubric shows equal or higher policy-error rate vs baseline.  
**Prototype path:** E05 retrieval with tenant partition filters (`TEN-AURORA` / `TEN-BOREALIS`).

---

## H-EO-03 — L3 prepare improves data quality without auto-write risk

**Statement:** Pre-filled ITSM fields (L3) increase field completeness on first submit while keeping mutation risk at zero until human confirmation.

**Status:** Proposed.  
**Falsification:** Higher rework rate from invalid prepared payloads.  
**Prototype path:** E12 gateway validation schemas.

---

## H-EO-04 — Approval-gated L4 is auditable and coach-trusted

**Statement:** Supervisors approve L4 executes when correlation ids tie assist suggestion → gateway receipt → SoR ack in one view.

**Status:** Proposed.  
**Falsification:** Approvers bypass workflow or audit gaps appear in sampled tickets.  
**Prototype path:** E14 lifecycle tests.

---

## H-EO-05 — Tenant isolation prevents cross-client retrieval bleed

**Statement:** Hard tenant filters on corpus indices and integration credentials prevent Aurora articles appearing in Borealis sessions.

**Status:** Proposed; critical safety hypothesis.  
**Falsification:** Any cross-tenant artifact in evaluation harness.  
**Prototype path:** E02 + E16 negative tests.

---

## H-EO-06 — Shadow evaluation predicts offline replay rankings

**Statement:** Assist variants that win offline golden-set replay correlate with coach acceptance in shadow mode (directional only; no % claimed).

**Status:** Proposed.  
**Falsification:** Rank inversion between offline and shadow leaderboards.  
**Prototype path:** E13 protocols.

---

## H-EO-07 — Integration product pattern scales per client faster than bespoke scripts

**Statement:** Apigee-style API products (**TARGET**) reduce duplicate connector code across clients compared to ad-hoc scripts.

**Status:** Inferred from integration program patterns — not measured here.  
**Falsification:** Equal or lower delivery velocity in comparable Marco 2 milestones.

---

## H-EO-08 — FinOps visibility changes model routing decisions

**Statement:** Per-tenant token and minute telemetry (E15) enables informed tradeoffs between model tiers without surprise invoices.

**Status:** Proposed.  
**Falsification:** Stakeholders ignore telemetry; costs unexplainable post-pilot.

---

## Testing matrix

| Hypothesis | Unit tests (future) | Pilot instrument | Marco gate |
|------------|---------------------|------------------|------------|
| H-EO-01 | integration read mocks | navigation telemetry | 3 |
| H-EO-02 | retrieval partition | QA rubric | 3 |
| H-EO-03 | schema validation | field completeness | 4 |
| H-EO-04 | approval state machine | audit sample | 5 |
| H-EO-05 | tenancy negative | pen test | 1 |
| H-EO-06 | replay harness | shadow board | 6 |
| H-EO-07 | N/A | engineering retrospective | 2 |
| H-EO-08 | cost aggregation | FinOps review | 7 |


---

# Pilot Gates (External Execution)

**Portfolio provides gate definitions only** — no gate is marked Passed here.

| Gate | Marco | Entry criteria | Exit criteria (qualitative) |
|------|-------|----------------|----------------------------|
| G0 | 0 | Sponsor charter | Scope document signed |
| G1 | 1 | SSO + Apigee skeleton | Test identity login |
| G2 | 2 | Read integration | Context card in test env |
| G3 | 3 | L1–L2 live | Instrumentation verified |
| G4 | 4 | L3 template | No auto-writes observed |
| G5 | 5 | L4 workflow | Audit trail sample approved |
| G6 | 6 | Evaluation | Sponsor agrees promotion |
| G7 | 7 | FinOps | Showback report template used |

**Forbidden exit language:** “X% AHT improved” unless GAP-EO-001 study attached externally.


---

# Test Plan

**Status:** Phase 9.1 — implemented Vitest suites under `tests/features/enterprise-operations` plus Playwright `e2e/enterprise-workflows.spec.ts`.

---

## Suites (planned)

| Suite | Focus | Priority |
|-------|-------|----------|
| `tenancy.test.ts` | TISO-01..03 | P0 |
| `autonomy.test.ts` | L4 single-use, max cap | P0 |
| `gateway.test.ts` | Schema validation, denylist | P0 |
| `knowledge.test.ts` | Citation version match | P1 |
| `events.test.ts` | Envelope required fields | P1 |
| `acceptance.test.ts` | End-to-end golden paths | P1 |

---

## CI expectations (when implemented)

```bash
npm test -- tests/features/enterprise
npm run build
```

Per AGENTS.md pre-commit checklist.

---

## Non-goals

- Live CRM integration tests in public CI.  
- Load tests against real CCAI tenants.


---

# Experimental Protocol — Assist Evaluation

**Module:** E13 Agent Evaluation Lab (EVID-EO-012).

---

## Design

| Arm | Description |
|-----|-------------|
| Control | No assist (or status quo tools — external) |
| Treatment A | L1 context only |
| Treatment B | L1 + L2 grounded recommendations |

Assignment: queue-day or agent cohort randomization — **sponsor protocol**; not run in repo.

---

## Offline replay

1. Curate golden transcripts (synthetic in portfolio).  
2. Replay through assist pipelines with fixed `SEED`.  
3. Score: citation correctness, policy-block triggers, forbidden mutation attempts.

```mermaid
flowchart LR
  GOLD[Golden set] --> REPLAY[Deterministic replay]
  REPLAY --> SCORE[Scoring rubric]
  SCORE --> BOARD[Leaderboard]
```

---

## Shadow mode

Coaches view suggestions **not** shown to agents; record would-have-accepted judgments.

---

## Ethics

No deception of end customers; shadow is internal-only. Production ethics review Pending (GAP-EO-003).


---

# Requirement-Level Acceptance Matrix — Phase 9

| # | Requirement | Doc | Code | Vitest | E2E | Production |
|---|-------------|-----|------|--------|-----|------------|
| R1 | Case study tree `case-studies/enterprise-operations/` with blueprint §1–26 | ✓ | n/a | n/a | n/a | n/a |
| R2 | Feature + tests paths; FoodOps/Warehouse preserved | ✓ | ✓ | ✓ (166 total) | ✓ | n/a |
| R3 | No A-CEO access/import/reference | ✓ | ✓ | n/a | n/a | n/a |
| R4 | Synthetic-only executable data; no real client/employer identity | ✓ | ✓ | ✓ | ✓ | n/a |
| R5 | Historical proposal ≠ approved strategy ≠ live deployment | ✓ | ✓ UI copy | ✓ EVID-EO-010 | ✓ | **Not Verified** |
| R6 | Provider ops intelligence; client SoR retained | ✓ | ✓ adapters | ✓ integration | ✓ | Pending |
| R7 | Google target architecture mappings (not deployed) | ✓ | n/a | n/a | n/a | Pending |
| R8 | E01–E16 independently operable modules with forms/tables/state | ✓ playbook | ✓ workbench | ✓ | ✓ | Pending |
| R9 | ≥2 tenants with distinct contracts/queues/KB/cases/integrations | ✓ | ✓ fixtures | ✓ isolation | ✓ | Pending |
| R10 | Eight-agent catalog with contracts; deterministic/lexical only | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R11 | Lexical knowledge; abstention; injection defense; no fake generative RAG | ✓ | ✓ | ✓ knowledge | ✓ | Pending |
| R12 | MCP-inspired gateway: allowlist, L4 bind/consume/expire/revoke, idempotency | ✓ | ✓ | ✓ gateway | ✓ | Pending |
| R13 | Tenant isolation at domain command/query boundary | ✓ | ✓ | ✓ isolation | ✓ | Pending (prod IAM/VPC-SC) |
| R14 | Canonical KPIs; resolved≠FCR; CSAT unavailable without surveys | ✓ | ✓ | ✓ kpis | ✓ | Pending |
| R15 | Evaluation lab scenarios + limitations (no fake LLM hallucination rates) | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R16 | PM dossier + Marco 0–7 + pilot parameters as historical proposals | ✓ | n/a | n/a | n/a | Pending |
| R17 | Three sanitized PDF exports with editable sources | ✓ exports | ✓ script | n/a | n/a | n/a |
| R18 | CI includes enterprise suites; private PR; no auto-merge; no cloud deploy | ✓ | ✓ workflow | ✓ | ✓ | n/a |
| R19 | GOV-001…011; evidence SSOT; changelog GOV-CHG-015/016 | ✓ | ✓ | ✓ | n/a | n/a |
| R20 | Failed external sync ≠ silent SoR success (`delivery_failed`) | ✓ | ✓ | ✓ integration | ✓ | Pending |
| R21 | Identity-derived permissions; no role elevation; SoD on L4 | ✓ | ✓ | ✓ gateway/isolation | ✓ | Pending |
| R22 | Snapshot import rejects elevated/incoherent simulated state | ✓ | ✓ | ✓ domain | ✓ | n/a |

**Explicit non-claims:** measured AHT/FCR/CSAT improvements, financial savings, corporate strategy approval, live CCAI/ADK/Apigee deployment, production authentication.

**Browser role/tenant simulation is not production authN/authZ.**

Phase 9.1 acceptance: [`phase91-acceptance.md`](phase91-acceptance.md) · defect matrix: [`phase91-defect-to-test-matrix.md`](phase91-defect-to-test-matrix.md).



---

# Results & Limitations

## What Phase 9 delivers

- Reconstructed July 2026 strategic blueprint (26 sections) with TARGET Google mappings.  
- Full PM, process, architecture, validation, and presentation documentation.  
- Functional synthetic reference laboratory (`src/features/enterprise-operations`) with E01–E16, multi-tenant isolation, L1–L4 governed tool gateway, lexical knowledge, eight deterministic agents, KPI registry, evaluation lab, and Playwright coverage.  
- Phase 9.1 governance acceptance: identity-derived permissions, SHA-256 approval binding, SoD, `delivery_failed` semantics, KPI definition fixes, snapshot hardening (GOV-CHG-016; EVID-EO-019).  
- Evidence register with **Tested** prototype claims and explicit **Not Verified** boundary on business outcomes (EVID-EO-010).

## What is not demonstrated

- Live CCAI, Apigee, ADK, or client CRM/ITSM connectivity.  
- Handle-time, FCR, CSAT, or financial savings as measured production results.  
- Executed 20–50 agent pilot (historical design parameters only).  
- Legal sign-off for workforce analytics or logging.  
- Production authentication/authorization (browser role/tenant simulation only).

## Limitations

| Limitation | Impact |
|------------|--------|
| Synthetic fixtures | Do not validate real client contracts or ACD telemetry |
| TARGET architecture labels | Google products are mappings, not as-built |
| Lexical retrieval | Not generative RAG; not vector search |
| Deterministic agents | Not live Gemini/LLM evaluation; no empirical hallucination rates |
| Sparse Directly Observed | Professional memory sanitized; not a formal multi-site study |

## Future work

Authorized pilot baselines (GAP-EO-001), production privacy review (GAP-EO-002), and optional non-prod GCP mapping validation (GAP-EO-003) — see [`backlog.md`](backlog.md).
