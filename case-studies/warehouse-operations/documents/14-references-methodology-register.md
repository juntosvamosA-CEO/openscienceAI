# References & Methodology Register — AI-Augmented Warehouse Operations

> **WH-DOC-014** · Version 1.0 · 2026-12-13  
> **Classification:** Independent field-based engineering concept — synthetic data only  
> **Anonymization:** No employer, client, facility, or vendor identifiers  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Evidence Classification Definitions

The portfolio uses a structured evidence taxonomy. Claim text lives exclusively in `evidence.json`; documents link to evidence IDs.

| Category | Definition | Use in this case study |
|----------|-----------|----------------------|
| **Directly Observed** | Seen firsthand by the portfolio owner during operational immersion | Stow search loop, pick scanner flow, control-room coordination |
| **User-Reported** | Credible third-party statement (e.g., trainer), not independently measured | Productivity targets, difficulty reports |
| **Inferred** | Logical interpretation of observed or reported evidence | Decision asymmetry between pick and stow |
| **Proposed** | Design or architecture hypothesis requiring validation | Architecture patterns, event fabric, observation agenda items |
| **Implemented in Prototype** | Built and functional in the synthetic laboratory | W06 productivity views, W01–W12 workbench |
| **Tested** | Verified by automated test suite (Vitest / Playwright) | Inventory conservation, constraint slotting, simulation arms, governance |
| **Not Verified** | Explicitly marked as unverified or pending | Financial ROI, pilot outcomes, production baselines |
| **Pending** | Requires external authorization or data to proceed | DPIA, time studies, WMS access |

### Three-Field Taxonomy for Prose (Field Blueprint)

| Label | Use |
|-------|-----|
| OBSERVED | Seen on floor or in control room during August 2026 immersion |
| REPORTED | Trainer or supervisor statements during immersion |
| TO VALIDATE | Needs authorized measurement or system read |

---

## 2. Methodology Register

| Method | Tag | Application in this case study | Primary artifact |
|--------|-----|-------------------------------|-----------------|
| **Lean Gemba** | (H) | Floor walks, control-room observation during August 2026 immersion | [`../research/operational-discovery.md`](../research/operational-discovery.md) |
| **DMAIC** | (M)+(N) | Structured improvement frame: Define (charter), Measure (W08 synthetic + field Pending), Analyze (RCA/TOC/W08), Improve (W03/W04/pilot design), Control (W12/PDCA) | [`../research/dmaic-plan.md`](../research/dmaic-plan.md) |
| **SIPOC** | (M) | Supplier–Input–Process–Output–Customer for stow, pick, and exception flows | [`../processes/sipoc.md`](../processes/sipoc.md) |
| **BPMN** | (M)+(H)+(N) | As-is stow/pick flows with exception sub-processes; to-be insertion points for W04 L2/L3 | [`../processes/bpmn.md`](../processes/bpmn.md) |
| **Value Stream Mapping (VSM)** | (M)+(H)+(N) | Stow unit of flow: VA/NVA step classification; search waste as primary NVA candidate | [`../processes/value-stream.md`](../processes/value-stream.md) |
| **Theory of Constraints (TOC)** | (N)+(H) | Five focusing steps; stow search as hypothesized system constraint; policy conflict matrix | [`../processes/toc-analysis.md`](../processes/toc-analysis.md) |
| **Root-Cause Analysis (Ishikawa + 5-Why)** | (M)+(H)+(N) | Fishbone categories for stow search waste; 5-Why chain to system/policy level | [`../processes/root-cause.md`](../processes/root-cause.md) |
| **FMEA** | (M)+(N) | Ten failure modes for storage decisions and governance; illustrative RPN scoring | [`../project-management/fmea.md`](../project-management/fmea.md) |
| **PDCA** | (M) | Control plan for domain correctness, evidence honesty, autonomy boundaries | [`../project-management/control-plan.md`](../project-management/control-plan.md) |
| **WBS** | (M) | Phase 0–7 work breakdown with module mapping | [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md) |
| **RACI** | (M) | Responsibility matrix for portfolio and illustrative production activities | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) |
| **Paired CRN Experiment** | (N) | Common random numbers for reproducible policy comparison (W08 arms A–D) | [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md) |
| **C4 Model** | (N) | Context and container diagrams for reference architecture | [`../architecture/c4-context.md`](../architecture/c4-context.md) |
| **Autonomy Levels (L0–L5)** | (M)+(N) | Progressive automation gates with governance cap at L3 | [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md) |
| **Responsible AI Framework** | (M)+(N) | Purpose limitation, transparency, human agency, safety, data minimization | [`../governance/responsible-ai.md`](../governance/responsible-ai.md) |

### Methodology Tag Legend

| Tag | Meaning |
|-----|---------|
| (H) | Historically applied during immersion / discovery (August 2026) |
| (M) | Methodology-aligned practice (standard engineering/PM method) |
| (N) | Newly proposed analytical work (retrospective portfolio analysis) |

---

## 3. Evidence Record Index

### 3.1 Evidence Claims (EVID-WH-*)

| ID | Category | CI tested | Brief description |
|----|---------|-----------|-------------------|
| EVID-WH-001 | Directly Observed | — | Stow search vs scanner-guided pick asymmetry |
| EVID-WH-002 | User-Reported | — | Trainer-reported productivity target difficulty |
| EVID-WH-003 | Inferred | — | High automation ≠ uniform decision automation |
| EVID-WH-004 | Tested | ✅ | Hard-constraint slotting (physical fit > volume) |
| EVID-WH-005 | Tested | ✅ | Paired CRN synthetic experiments (arms A–D) |
| EVID-WH-006 | Tested | ✅ | Autonomy L0–L3 demonstrated; L4/L5 blocked |
| EVID-WH-007 | Tested | ✅ | Inventory conservation across mutations |
| EVID-WH-008 | Implemented in Prototype | ✅ | Context-adjusted productivity disclaimers |
| EVID-WH-009 | Proposed | — | No WMS/WES/WCS access claimed |
| EVID-WH-010 | Not Verified | — | No measured ROI, pilot outcomes, or approvals |
| EVID-WH-011 | Implemented in Prototype | ✅ | W01–W12 operable workbench |
| EVID-WH-012 | Tested | ✅ | Local knowledge retrieval with attribution |
| EVID-WH-013 | Tested | ✅ | L3 approval binding, safety block, role separation |
| EVID-WH-014 | Tested | ✅ | Contiguous-compartment placement; reserved locations |
| EVID-WH-015 | Tested | ✅ | Transactional integrity (quantities, rollback, duplicates) |
| EVID-WH-016 | Tested | ✅ | Phase 8.2 acceptance (simulation path, binding, import security) |

### 3.2 Evidence Gaps (GAP-WH-*)

| ID | Description | Priority | Owner |
|----|-----------|----------|-------|
| GAP-WH-001 | Authorized baseline measurement of SDS/FLA in a real zone | P1 | Portfolio owner / future pilot sponsor |
| GAP-WH-002 | Reconstruction of production pick-routing objectives with WMS access | P2 | Pending authorized technical discovery |
| GAP-WH-003 | Legal/DPIA and employment-context review before worker-data processing | P1 | Legal / HR / privacy (production only) |

---

## 4. Module–Artifact Cross-Reference

| Module | Playbook | Domain engine | Test suite | Evidence |
|--------|---------|--------------|-----------|---------|
| W01 Control Room | chapter-01 | `controlRoom.ts` | invariants + E2E | EVID-WH-011 |
| W02 Warehouse Model | chapter-02 | `warehouseModel.ts` | invariants | EVID-WH-007 |
| W03 Storage Intelligence | chapter-03 | `storageIntel.ts` | invariants | EVID-WH-004 |
| W04 Dynamic Slotting | chapter-04 | `dynamicSlotting.ts` | invariants + phase82 | EVID-WH-004, EVID-WH-016 |
| W05 Picking Analysis | chapter-05 | `pickingAnalysis.ts` | invariants | EVID-WH-011 |
| W06 Productivity | chapter-06 | `productivity.ts` | invariants | EVID-WH-008 |
| W07 Exceptions | chapter-07 | `exceptions.ts` | invariants + E2E | EVID-WH-011 |
| W08 Simulation | chapter-08 | `simulation.ts` | phase81 + phase82 | EVID-WH-005, EVID-WH-016 |
| W09 Capacity Forecast | chapter-09 | `capacityForecast.ts` | invariants | EVID-WH-011 |
| W10 BI / Sensitivity | chapter-10 | `businessIntel.ts` | invariants | EVID-WH-010 (illustrative) |
| W11 Knowledge | chapter-11 | `knowledge.ts` | invariants | EVID-WH-012 |
| W12 Governance | chapter-12 | `governance.ts` | invariants + phase81 + phase82 | EVID-WH-006, EVID-WH-013 |

---

## 5. Research Lifecycle Alignment

This case study follows the open science research lifecycle:

```
Problem (§3.3 decision asymmetry)
  → Research Questions (§2 — RQ-1 to RQ-4)
  → Evidence (evidence.json — EVID-WH-001 to 016)
  → Hypotheses (H-WH-01 to H-WH-12)
  → Architecture Options (architecture/ — 6-layer model, L0–L5 autonomy)
  → Prototype (src/features/warehouse/ — W01–W12)
  → Validation (simulation arms A–D, invariants, E2E)
  → Results (results-and-limitations.md)
  → Limitations (explicit in every document)
  → Future Work (observation-agenda.md, Phase 7 WBS)
```

---

## 6. Bibliographic References (Standards and Methods)

| Reference | Relevance |
|-----------|-----------|
| Lean Enterprise Institute — Gemba Walk principles | Floor observation methodology |
| ASQ — DMAIC framework | Structured improvement cycle |
| OMG BPMN 2.0 specification | Process flow notation |
| Rother & Shook — *Learning to See* (VSM) | Value stream mapping technique |
| Goldratt — *The Goal* (TOC) | Constraint identification framework |
| Ishikawa — Cause-and-effect diagram | Root-cause analysis |
| AIAG — FMEA Handbook (5th ed.) | Failure mode analysis methodology |
| Simon Brown — C4 Model | Architecture documentation |
| SAE J3016 (adapted) — Levels of Automation | Autonomy level framework (adapted from automotive to warehouse) |
| NASA TOPS / OS 101 — Open Science guidelines | Reproducibility and evidence transparency |
| EU AI Act (proposal) — High-risk AI classification | Worker monitoring system risk assessment context |

---

## 7. Glossary

| Term | Definition |
|------|-----------|
| SDS | Search Duration per Stow — time from task receipt to successful scan confirm |
| FLA | Failed Location Attempts — count of rejected bins before successful stow |
| CRN | Common Random Numbers — paired experiment design sharing identical noise sequences |
| DPIA | Data Protection Impact Assessment — required before processing personal data |
| SSOT | Single Source of Truth — `evidence.json` for all evidence claims |
| WMS | Warehouse Management System — external system of record (not integrated) |
| WES | Warehouse Execution System — real-time work orchestration (not integrated) |
| WCS | Warehouse Control System — equipment/PLC control (not integrated; L5 blocked) |
| SKU | Stock Keeping Unit — product identity |
| RBAC | Role-Based Access Control — proposed for production |
| MTTR | Mean Time to Resolve — exception handling metric |
| NVA | Non-Value-Add — step classification in value stream mapping |
