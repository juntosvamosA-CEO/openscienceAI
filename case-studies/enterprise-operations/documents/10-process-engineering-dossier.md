# Process Engineering Dossier — AI-Native Enterprise Operations Intelligence

> **Document ID:** EO-DOC-010 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Methodology application and process analysis synthesis.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [Methodology Selection and Justification](#2-methodology-selection-and-justification)
3. [Operational Immersion Origin](#3-operational-immersion-origin)
4. [DMAIC Alignment](#4-dmaic-alignment)
5. [SIPOC Analysis](#5-sipoc-analysis)
6. [As-Is / To-Be Process Mapping](#6-as-is--to-be-process-mapping)
7. [BPMN Process Model](#7-bpmn-process-model)
8. [FMEA Risk Prioritization](#8-fmea-risk-prioritization)
9. [Project Charter and WBS Linkage](#9-project-charter-and-wbs-linkage)
10. [ADR-Style Technology Decisions](#10-adr-style-technology-decisions)
11. [Methodology Synthesis and Cross-References](#11-methodology-synthesis-and-cross-references)

---

## 1. Purpose

This dossier explains **which process engineering and project management methodologies** were applied to the Enterprise Operations Intelligence case study, **why each was selected**, and how they interconnect. It serves as a methodology companion to the research, architecture, and project management documents.

Methodologies are only referenced where their actual application can be demonstrated — per GOV-004 (Methodology Identification) and the operational immersion principle.

---

## 2. Methodology Selection and Justification

| Methodology | Application | Why Selected | Alternative Considered | Why Not |
|-------------|-------------|-------------|----------------------|---------|
| **Operational Immersion / Lean Gemba** | Problem identification and friction theme discovery | Direct field observation grounds the case study in real operations, not abstract technology push | Literature-only research | Lacks practitioner credibility for operational design |
| **SIPOC** | Pilot queue scoping | Lightweight process boundary tool suitable for single-queue pilot definition | Full value-stream map | Excessive detail for a narrow pilot; VSM appropriate for multi-queue scale-out |
| **As-Is / To-Be** | Current vs target state articulation | Clear gap identification for stakeholder communication | Customer journey map | As-Is/To-Be maps internal operations; CJM focuses on external experience |
| **BPMN** | Governed assist interaction flow | Standard notation for process with decision gates and parallel paths | Swim-lane narrative | BPMN provides formal decision semantics for gateway/approval logic |
| **FMEA** | Failure mode prioritization | Quantifiable RPN enables data-driven risk ranking for pilot design | Narrative risk register alone | Risk register identifies risks but does not prioritize with structured scoring |
| **Project Charter / WBS** | Scope and work decomposition | Standard PM framework for portfolio documentation scope | Agile epic structure | Charter provides governance formality required by GOV-001/003 |
| **ADR** | Technology selection rationale | Structured alternative comparison with explicit rationale | Undocumented defaults | ADR enables future decision review and change justification |
| **Marco Phased Gates** | Staged capability rollout | Custom gate system matching autonomy ladder semantics | Sprints / fixed iterations | Marco gates tie exit criteria to operational readiness, not calendar |

---

## 3. Operational Immersion Origin

### 3.1 Discovery Process

The case study follows the operational immersion lifecycle mandated by GOV-011:

```
Operational Immersion
→ Direct Field Observation
→ Problem Identification
→ Root Cause Investigation
→ Stakeholder and Management Consultation
→ Requirements Definition
→ Solution Research
→ Architecture and Design
→ Implementation
→ Validation
→ Results and Lessons Learned
```

### 3.2 Field Observations (Anonymized)

| Observation | Evidence | Classification |
|-------------|----------|----------------|
| Agents reconcile customer facts across multiple SoR UIs without unified context | EVID-EO-001 | Directly Observed |
| Supervisors report policy lookup sensitivity to addendum versions | EVID-EO-002 | User-Reported |

**Boundary:** These observations are sparse professional memories — not a formal multi-site study with statistical rigor. They are sufficient to frame the problem domain but not to quantify operational impact (GAP-EO-001).

### 3.3 Distinction: Observation vs Interpretation

| Statement | Type |
|-----------|------|
| "Agents use multiple tabs during interactions" | Observation |
| "Tab switching costs ~30 seconds per interaction" | **Not claimed** (would require time-motion study) |
| "A unified context card would reduce handle time" | Hypothesis (H-EO-01) |
| "Handle time reduced by X%" | **Not claimed** (EVID-EO-010) |

---

## 4. DMAIC Alignment

While this case study does not execute a full Six Sigma DMAIC project, the documentation aligns with DMAIC phases:

| DMAIC Phase | Portfolio Equivalent | Key Artifact |
|-------------|---------------------|--------------|
| **Define** | Problem statement, charter, SIPOC, project scope | `charter.md`, `sipoc.md` |
| **Measure** | Evidence register, baseline gaps, KPI definitions | `evidence.json`, `kpis.ts`, GAP-EO-001 |
| **Analyze** | Friction themes, hypotheses, FMEA, as-is/to-be | `hypotheses.md`, `fmea.md`, `as-is-to-be.md` |
| **Improve** | Architecture, E01–E16 prototype, governed gateway | `architecture/`, `src/features/enterprise-operations/` |
| **Control** | Control plan, evaluation plan, Marco gates, pilot gates | `control-plan.md`, `evaluation-plan.md`, `pilot-gates.md` |

**Honest limitation:** The "Measure" phase has identified **what** must be measured (KPI definitions, time-motion baseline) but has not performed the measurement. DMAIC completion requires production data from an authorized pilot.

---

## 5. SIPOC Analysis

### 5.1 Summary

Source: [`../processes/sipoc.md`](../processes/sipoc.md)

| Element | Detail |
|---------|--------|
| **Suppliers** | Client policy owners; integration team; corpus curators |
| **Inputs** | Work items; CRM/ITSM read APIs; approved articles; operator SSO |
| **Process** | Route → assemble context → L1–L2 assist → agent acts → optional L3–L4 → close |
| **Outputs** | Resolved work items; operational events; QA samples |
| **Customers** | End customers (via agent); client account managers; provider ops leadership |

### 5.2 Pilot Scope Locks

The SIPOC locks pilot scope to: one `tenant_id`, one `queue_id`, one `language`, one `knowledge_domain_id`. This deliberate constraint (EVID-EO-006) reduces integration and evaluation complexity for the first Marco cycles.

### 5.3 Process Engineering Insight

SIPOC reveals that the intelligence layer's **suppliers** include both provider resources (integration team, corpus curators) and **client stakeholders** (policy owners). This dual-supplier structure explains why adoption requires client engagement and why corpus governance is a shared responsibility (see RACI in `stakeholders-raci.md`).

---

## 6. As-Is / To-Be Process Mapping

### 6.1 Summary

Source: [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md)

**As-Is characteristics:** Intelligence fragmented across native SoR UIs; no provider-unified assist; writes only via native SoR interface; post-hoc batch reporting.

**To-Be characteristics:** Provider intelligence layer participates during interaction; SoR remains authoritative; staged autonomy with governed L3/L4 paths; real-time event analytics.

### 6.2 Gap Mapping to Marco Phases

| Gap | Description | Addressed in Marco |
|-----|-------------|-------------------|
| No unified context | Agent navigates 2–4 tabs per interaction | 2 (read-only context integration) |
| No governed writes | All mutations through native SoR UI | 4–5 (L3 prepare, L4 approve) |
| No evaluation harness | QA sampling disconnected from assist | 6 (evaluation promotion) |

### 6.3 Process Engineering Insight

The as-is state shows that agents already complete work successfully — the intelligence layer is not replacing a broken process but **augmenting an operational one**. This frames the value proposition correctly: consistency and efficiency gain, not fundamental capability creation. It also explains why the adoption strategy (§6 of `change-adoption.md`) starts with non-disruptive L1 assist.

---

## 7. BPMN Process Model

### 7.1 Summary

Source: [`../processes/bpmn.md`](../processes/bpmn.md)

The BPMN model captures the governed assist interaction flow:

1. Work item offered → assigned to agent
2. Read integration assembles context card (L1 hints shown)
3. Decision: agent needs mutation?
   - **No** → Agent updates SoR manually → resolve
   - **Yes** → L2 recommendation → accept? → L3 draft in gateway → schema valid? → L4 approval request → approve/reject → execute or return to L1
4. Resolve + events

### 7.2 Pools

| Pool | Responsibility |
|------|---------------|
| Agent Desktop | Work item handling, decision to accept/reject recommendations |
| Provider Gateway | Policy check, schema validation, approval lifecycle, execution |
| Client SoR | Authoritative mutation target (external) |

### 7.3 Process Engineering Insight

The BPMN model makes explicit that **every write path passes through the gateway** — there is no direct agent-to-SoR mutation path in the governed flow. This is a deliberate architectural constraint (not an oversight) that enables the approval audit trail required by L4 governance. The model also shows that agents can always bypass assist and use native SoR UI, ensuring the system is **additive, not blocking**.

---

## 8. FMEA Risk Prioritization

### 8.1 Summary

Source: [`../project-management/fmea.md`](../project-management/fmea.md)

FMEA scoring uses Severity (S), Occurrence (O), and Detection (D) on a 1–10 scale to compute Risk Priority Number (RPN = S × O × D). **Scores are not calibrated to production data** — they serve as a prioritization workshop tool.

### 8.2 Top Failure Modes by RPN

| Rank | ID | Failure Mode | S | O | D | RPN | Control |
|------|-----|-------------|---|---|---|-----|---------|
| 1 | F-EO-03 | Stale article version cited | 8 | 5 | 5 | 200 | Version metadata + QA sampling |
| 2 | F-EO-06 | Model hallucination unflagged | 7 | 4 | 5 | 140 | Grounding status blocked |
| 3 | F-EO-01 | Cross-tenant retrieval | 10 | 3 | 4 | 120 | Corpus partition + TISO tests |
| 3 | F-EO-04 | PII in analytics lake | 10 | 3 | 4 | 120 | SDP TARGET + minimization |
| 5 | F-EO-05 | Integration storm on outage | 6 | 4 | 4 | 96 | Cached context TTL + L1 degrade |

### 8.3 Process Engineering Insight

The highest RPN belongs to **stale article version** (F-EO-03), not cross-tenant leakage (F-EO-01). This is because stale citations have higher occurrence likelihood (O=5) in operational corpus management, even though cross-tenant leakage has higher severity (S=10). This ranking guides pilot design: knowledge version governance should be engineered and tested before launch, not retrofitted.

The FMEA also reveals that **detection capability (D)** is the most actionable lever — investing in monitoring, evaluation replay, and QA sampling improves D scores across multiple failure modes.

---

## 9. Project Charter and WBS Linkage

### 9.1 Charter to WBS Mapping

| Charter Objective | WBS Packages |
|------------------|-------------|
| O1 Strategic blueprint | WBS 1.0 |
| O2 Architecture documentation | WBS 2.0 |
| O3 E01–E16 playbook | WBS 5.0 |
| O4 Reference laboratory | WBS 8.0 |
| O5 Evidence register | WBS 7.0 |
| O6 Pilot design | WBS 6.0 |
| O7 Documentation library | WBS 10.0 |

### 9.2 WBS to Marco Alignment

| WBS | Marco Emphasis | Autonomy |
|-----|---------------|----------|
| 1.0 Research, 3.0 Charter | Marco 0 | — |
| 2.0 Architecture | Marco 1 | L0 |
| 5.0 E11 integration | Marco 2 | L1 |
| 5.0 E04 assist | Marco 3 | L1–L2 |
| 5.0 E12 gateway | Marco 4 | L3 |
| 5.0 E14 approvals | Marco 5 | L4 |
| 5.0 E13 evaluation | Marco 6 | Promote |
| 3.0 FinOps, 6.0 hardening | Marco 7 | Steady state |

---

## 10. ADR-Style Technology Decisions

### 10.1 Key Decisions

Source: [`../architecture/google-reference.md`](../architecture/google-reference.md)

| Decision | Rationale | Alternative Considered | Why Not |
|----------|-----------|----------------------|---------|
| Apigee as API hub | Per-client products, keys, quotas | Point-to-point VPC peering per tool | No centralized governance; connector sprawl |
| BigQuery event lake | Cross-Marco analytics + evaluation | SoR reporting only | Misses cross-system correlation |
| Cloud Run for gateway | Scale-to-zero in lab; IAM per service | GKE | Heavier for pilot; unnecessary orchestration |
| Gemini behind grounding | Reduce off-policy replies | Fully open-ended chat | Unacceptable governance risk in BPO |

### 10.2 ADR Process Insight

Each decision records the **alternative considered** and **why it was rejected**. This satisfies GOV-004 (Methodology Identification) and enables future teams to revisit decisions with changed constraints — for example, GKE may become preferable when scale justifies orchestration overhead.

---

## 11. Methodology Synthesis and Cross-References

### 11.1 How Methodologies Connect

```
Operational Immersion (GOV-011)
  → EVID-EO-001, EVID-EO-002
    → Friction Themes (blueprint §6)
      → SIPOC (pilot boundary)
      → As-Is/To-Be (gap identification)
      → Hypotheses (testable predictions)
      → BPMN (governed process flow)
      → FMEA (failure prioritization)
        → Risk Register (mitigation ownership)
        → Control Plan (operational controls)
      → Architecture (ADR decisions)
        → E01–E16 Prototype
          → Evaluation Laboratory
            → Validation Results
```

### 11.2 Source Document Index

| Document | Location |
|----------|----------|
| SIPOC | [`../processes/sipoc.md`](../processes/sipoc.md) |
| As-Is / To-Be | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) |
| BPMN | [`../processes/bpmn.md`](../processes/bpmn.md) |
| FMEA | [`../project-management/fmea.md`](../project-management/fmea.md) |
| Risk Register | [`../project-management/risk-register.md`](../project-management/risk-register.md) |
| Control Plan | [`../project-management/control-plan.md`](../project-management/control-plan.md) |
| Charter | [`../project-management/charter.md`](../project-management/charter.md) |
| WBS & Roadmap | [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md) |
| Requirements Traceability | [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) |
| Architecture Decisions | [`../architecture/google-reference.md`](../architecture/google-reference.md) |
| Hypotheses | [`../research/hypotheses.md`](../research/hypotheses.md) |
| Evidence Register | [`../results/evidence.json`](../results/evidence.json) |
