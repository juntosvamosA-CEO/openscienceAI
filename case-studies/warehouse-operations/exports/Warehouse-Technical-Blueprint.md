# Warehouse Operations — Technical Blueprint



---

# Field Blueprint — AI-Augmented Warehouse Operations

**Source:** Sanitized derivative SRC-WH-FIELD-001 (21-page field notes consolidated).  
**Facility descriptor (only):** highly automated European e-commerce fulfillment environment · August 2026 operational immersion · anonymized facility.  
**Navigation:** Use section links below; companion exports in [`../exports/`](../exports/).

---

## Table of contents

1. [Executive summary](#1-executive-summary)  
2. [Operating context](#2-operating-context)  
3. [Evidence model](#3-evidence-model)  
4. [Field view — floor loops](#4-field-view--floor-loops)  
5. [Targets and KPI integrity](#5-targets-and-kpi-integrity)  
6. [Storage availability intelligence](#6-storage-availability-intelligence)  
7. [Picking — diagnose before optimizing](#7-picking--diagnose-before-optimizing)  
8. [Reference architecture layers](#8-reference-architecture-layers)  
9. [Autonomy L0–L5 progressive gates](#9-autonomy-l0l5-progressive-gates)  
10. [Use-case portfolio (prioritized)](#10-use-case-portfolio-prioritized)  
11. [Pilot design (illustrative gates)](#11-pilot-design-illustrative-gates)  
12. [Implementation roadmap phases 0–7](#12-implementation-roadmap-phases-07)  
13. [Responsible AI and worker privacy](#13-responsible-ai-and-worker-privacy)  
14. [Lean, DMAIC, PDCA, TOC](#14-lean-dmaic-pdca-toc)  
15. [Next field-observation agenda](#15-next-field-observation-agenda)  
16. [Business case logic (no invented ROI)](#16-business-case-logic-no-invented-roi)  
17. [Conclusions](#17-conclusions)  
18. [Module and artifact index](#18-module-and-artifact-index)

---

## 1. Executive summary

**Core finding (OBSERVED):** Picking follows a **scanner-guided** item-by-item loop; stow requires operators to **search for feasible storage locations**, creating asymmetric cognitive and travel load. High facility automation does not automatically equal uniform **decision** automation.

**Strategic response (N):**

| Pillar | Intent |
|--------|--------|
| Storage availability intelligence | Reduce search waste via visibility, ranked feasible locations, congestion awareness |
| Target fairness | Context-adjust productivity before any individual comparison (W06) |
| Control-room intelligence | First AI-augmented interface = situational synthesis + governed actions (W01) |
| GenAI role | Explain, retrieve, narrate—**not** replace hard-constraint optimization |

**Portfolio delivery:** W01–W12 synthetic workbench + documented governance cap L3 (EVID-WH-006).

---

## 2. Operating context

Public archetype (no vendor or site names):

- Multi-level automated storage with mechanized point-to-point transport.  
- Handheld scanners for task execution.  
- Separate stow-dense and pick-dense zones; mixed flows at boundaries.  
- Control room monitors exceptions and pacing.

**Explicit non-claims (EVID-WH-009):** No internal WMS/WES/WCS data model access; no contractual KPI export; architecture diagrams are **patterns to validate**.

| Stakeholder (generic) | Interest |
|-----------------------|----------|
| Floor operators | Clear next-best location, fewer failed attempts |
| Team leaders | Fair metrics, exception throughput |
| Control room | Zone health, proactive congestion relief |
| Engineering | Integrable event fabric, safety separation |
| Legal / HR | Purpose limitation on worker analytics |

---

## 3. Evidence model

Three-field taxonomy for blueprint prose:

| Label | Use |
|-------|-----|
| OBSERVED | Seen on floor or control room |
| REPORTED | Trainer or supervisor statements |
| TO VALIDATE | Needs authorized measurement or system read |

Portfolio register: [`../results/evidence.json`](../results/evidence.json).

---

## 4. Field view — floor loops

### 4.1 Stow search loop (OBSERVED)

```
Tote present → zone hint (optional) → aisle walk → fit/capacity check
→ (repeat on failure) → confirm scan → occupancy update
```

**Exception paths:** blocked bay, oversized SKU, high congestion, restriction mismatch.

### 4.2 Pick scanner loop (OBSERVED)

```
Queue assignment → directed travel → scan pick → next directive until complete
```

**Exception paths:** short pick, damaged unit, location empty, replan tour.

### 4.3 Asymmetry implications (INFERRED)

| Dimension | Pick | Stow |
|-----------|------|------|
| Next action source | System directive | Operator search |
| Hard-constraint check | Often at scan time | Pre-commit feasibility |
| Primary waste mode | Travel sequencing (TO VALIDATE) | Search + failed attempts |

See BPMN: [`../processes/bpmn.md`](../processes/bpmn.md).

---

## 5. Targets and KPI integrity

**REPORTED** trainer-stated benchmarks (not statistically verified here):

| Metric | Reported anchor | Portfolio stance |
|--------|-----------------|------------------|
| Pick rate | Trainer-reported (exact rate withheld) | Communication reference only — not a guilt threshold |
| Stow rate | Trainer-reported (exact rate withheld) | Same; shift/zone/tenure distributions **Pending** |

**(N) Context-adjusted expected productivity (W06):**

\[
\text{expected} = f(\text{occupancy}, \text{travel}, \text{failures}, \text{downtime}, \text{SKU mix proxy})
\]

Residual variance must **not** auto-map to individual blame (EVID-WH-008).

| KPI | Integrity rule |
|-----|----------------|
| Throughput | Denominator = productive minutes, not clock time only |
| Quality | Failed stows/picks tracked as **process** signals first |
| Fairness | No leaderboard in reference prototype |

---

## 6. Storage availability intelligence

**Maturity path L0–L4 (N):**

| Level | Capability | Example signal |
|-------|------------|----------------|
| L0 | Opaque occupancy | Operator memory + walking |
| L1 | Zone-level counts | “Stow zone 72% full” |
| L2 | Aisle-level free bins | List without ranking |
| L3 | Ranked feasible set | Hard constraints + score (W04) |
| L4 | Predictive availability | Forecast inbound + picks (W09) |

**Optimization objective (N):** Minimize expected **search duration + failed attempts** subject to safety, restrictions, and congestion—**not** volume-only fit.

W03 Storage Intelligence surfaces zone summaries; W04 applies constrained slotting (EVID-WH-004).

---

## 7. Picking — diagnose before optimizing

**Principle (M + N):** Do not assume pick-path optimization is the binding constraint until:

1. Pick tour adherence is verified (TO VALIDATE with WMS).  
2. Short-pick and exception rates are baselined.  
3. Stow-side search waste and slot churn are quantified.

W05 Picking Analysis provides **diagnostic framing** only—no claim of production inefficiency (acceptance tests).

| Diagnosis gate | Question |
|----------------|----------|
| G-P1 | Is scanner sequence optimal or merely feasible? |
| G-P2 | Are hot SKUs collocated with demand? |
| G-P3 | Do stow decisions inflate pick travel? |

---

## 8. Reference architecture layers

See [`../architecture/overview.md`](../architecture/overview.md) and C4 [`../architecture/c4-context.md`](../architecture/c4-context.md).

| Layer | Name | Reference status |
|-------|------|------------------|
| A | Systems of record (external WMS/WES/WCS) | Not integrated |
| B | Event & state fabric | Synthetic fixtures |
| C | Warehouse digital model | W02 + domain types |
| D | Workflow automation | W04, W07, L3 gates |
| E | BI & control room | W01, W09, W10 |
| F | Governed AI assistance | W11, explanations |

**Control Room as first AI interface:** Operators and supervisors interact with recommendations here—not silent auto-slotting.

---

## 9. Autonomy L0–L5 progressive gates

Detail: [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md).

| Level | Behavior | Reference |
|-------|----------|-----------|
| L0 | Manual only | Default |
| L1 | Suggestions, no persistence | W03 summaries |
| L2 | Ranked options with explain | W04 |
| L3 | Human-approved apply | W07 + governance |
| L4 | Auto-apply within policy | **Blocked** |
| L5 | Closed-loop equipment | **Blocked** |

---

## 10. Use-case portfolio (prioritized)

| Priority | Use case | Module | Rationale |
|----------|----------|--------|-----------|
| P1 | Feasible-location ranking for stow | W04 | Addresses OBSERVED search asymmetry |
| P1 | Storage occupancy intelligence | W03 | Prerequisite for ranking |
| P2 | Control-room unified snapshot | W01 | OBSERVED coordination load |
| P2 | Exception lifecycle + audit | W07 | Cross-cutting reliability |
| P3 | Context-adjusted productivity views | W06 | Fairness / REPORTED targets |
| P3 | Policy simulation A–D | W08 | Test before pilot |
| P4 | Pick-path diagnostics | W05 | After baseline |
| P4 | Capacity forecast | W09 | Peak planning |
| P5 | Economic sensitivity (illustrative) | W10 | Scenario only |
| P5 | SOP knowledge retrieval | W11 | Training acceleration |
| — | Governance & caps | W12 | Enabler |

---

## 11. Pilot design (illustrative gates)

**Not management-approved.** Gates for discussion only—see [`../validation/pilot-gates.md`](../validation/pilot-gates.md).

| Gate | Illustrative criterion | Data need |
|------|------------------------|-----------|
| PG-1 | Authorized zone + time window | Legal + ops sign-off |
| PG-2 | Baseline SDS / FLA measured | Time study |
| PG-3 | Shadow-mode ranking vs human choice | Scanner events |
| PG-4 | Non-inferior safety/exceptions | Safety review |
| PG-5 | Human-approved L3 apply rate bounded | Audit log |

No productivity **percent improvement** is claimed in this repository.

---

## 12. Implementation roadmap phases 0–7

Aligned with [`../project-management/wbs-roadmap.md`](../project-management/wbs-roadmap.md).

| Phase | Name | Outcome |
|-------|------|---------|
| 0 | Charter & evidence taxonomy | This blueprint + register |
| 1 | Synthetic model & invariants | W02, inventory conservation |
| 2 | Storage intelligence + slotting | W03, W04 |
| 3 | Control room + exceptions | W01, W07 |
| 4 | Productivity + picking diagnostics | W06, W05 |
| 5 | Simulation + forecast + BI | W08, W09, W10 |
| 6 | Knowledge + governance | W11, W12 |
| 7 | Authorized pilot prep | Pending sponsor |

---

## 13. Responsible AI and worker privacy

[`../governance/responsible-ai.md`](../governance/responsible-ai.md) · GAP-WH-003.

- Purpose limitation: process diagnosis, not automated discipline.  
- No individual ranking in reference UI.  
- Autonomy cap L3; no PLC/write-back.  
- GenAI: approved corpus only (W11).

---

## 14. Lean, DMAIC, PDCA, TOC

| Method | Application tag | Artifact |
|--------|-----------------|----------|
| Lean Gemba | (H) | operational-discovery.md |
| DMAIC | (M)+(N) | dmaic-plan.md |
| PDCA | (M) | control-plan.md |
| TOC | (N) | toc-analysis.md |
| SIPOC / VSM / BPMN | (M) | processes/* |

---

## 15. Next field-observation agenda

[`observation-agenda.md`](observation-agenda.md) — prioritized measurements (GAP-WH-001, GAP-WH-002).

---

## 16. Business case logic (no invented ROI)

[`../project-management/business-case.md`](../project-management/business-case.md).

Logic chain only:

1. OBSERVED search asymmetry → hypothesized search waste.  
2. If waste measurable → policy options (visibility, ranking, congestion).  
3. W08 compares policies on **synthetic** workloads.  
4. Economic upside = **scenario sensitivity** (W10), not verified savings.

---

## 17. Conclusions

1. **Decision asymmetry** between pick and stow is the primary strategic insight from immersion.  
2. **Storage availability intelligence** should precede aggressive pick optimization.  
3. **Fair KPIs** require context adjustment and governance before worker-facing scores.  
4. **Control room** is the appropriate first AI surface.  
5. **Prototype demonstrates** testable domain logic; **production proof remains Pending**.

---

## 18. Module and artifact index

| ID | Module | Blueprint sections |
|----|--------|---------------------|
| W01 | Control Room | §8, §10 |
| W02 | Warehouse Model | §8 |
| W03 | Storage Intelligence | §6 |
| W04 | Dynamic Slotting | §6, §10 |
| W05 | Picking Analysis | §7 |
| W06 | Productivity | §5, §13 |
| W07 | Exceptions | §4, §11 |
| W08 | Simulation | §11, §16 |
| W09 | Capacity Forecast | §6 |
| W10 | BI / Sensitivity | §16 |
| W11 | Knowledge | §13 |
| W12 | Governance | §9, §13 |

Evidence: [`../results/evidence-register.md`](../results/evidence-register.md).


---

# Architecture Overview

**System:** Independent reference prototype — synthetic fulfillment intelligence laboratory.  
**Not:** Live WMS/WES/WCS, PLC, or equipment orchestration.

---

## Layered reference model

| Layer | Title | Implementation |
|-------|-------|----------------|
| A | Systems of record (external) | Assumed only; no connectors |
| B | Event & state fabric | `fixtures/seedState.ts`, commands, local snapshot |
| C | Warehouse digital model | W02, `domain/types.ts`, graph, geometry |
| D | Workflow automation | W04 slotting, W07 exceptions, governance approvals |
| E | BI & control room | W01, W09, W10 |
| F | Governed AI assistance | W11 knowledge, explain text on W04 |

```mermaid
flowchart TB
  subgraph external [Layer A - External]
    WMS[WMS/WES/WCS - not integrated]
  end
  subgraph lab [Portfolio laboratory]
    B[Layer B Events/Commands]
    C[Layer C Digital model]
    D[Layer D Workflows]
    E[Layer E BI / Control room]
    F[Layer F Knowledge / Explain]
  end
  WMS -.->|proposed Pending| B
  B --> C --> D --> E
  D --> F
  UI[Warehouse Workbench React] --> E
  UI --> D
```

---

## Control Room as first AI interface

W01 is the **primary human-facing intelligence surface**:

- Navigates operators/leads to W03–W08 modules.  
- Surfaces backlog, occupancy, exceptions without unsupervised writes.  
- Does not replace external WMS authority.

GenAI sits in Layer F (retrieval, narrative), **not** as the slotting solver.

---

## Key invariants

| Invariant | Enforcement |
|-----------|-------------|
| Inventory conservation | `domain/inventory.ts` + Vitest |
| Physical fit > volume alone | `domain/constraints.ts` |
| Autonomy ≤ L3 | `application/governance.ts` |
| No external LLM for W11 | Local keyword index |

C4: [`c4-context.md`](c4-context.md) · Data: [`data-model.md`](data-model.md) · Autonomy: [`autonomy-model.md`](autonomy-model.md).

---

## Deployment shape (portfolio)

Single-page React module under portfolio `#warehouse`; static build; browser localStorage optional via `storage/localStore.ts`.

**Tag:** (N) architecture for concept · (M) layered enterprise pattern.


---

# Autonomy Model L0–L5

Aligned with `AutonomyLevel` in `src/features/warehouse/domain/types.ts` and W12 Governance.

| Level | Name | Operator experience | System writes | Reference |
|-------|------|---------------------|---------------|-----------|
| L0 | Manual | No recommendations | None | Default |
| L1 | Inform | Dashboards, zone % | None | W03 |
| L2 | Recommend | Ranked feasible locations + rationale | None persistent | W04 |
| L3 | Approve | Proposed action queue | **After human approval** | W07 + governance |
| L4 | Automated policy | Auto-apply within rules | Automatic | **Blocked** |
| L5 | Closed loop | Equipment orchestration | Real-time control | **Blocked** |

---

## Progressive gates

| Gate | Requirement to advance |
|------|------------------------|
| G-A1 → L1 | Occupancy feed accuracy validated |
| G-A2 → L2 | Shadow non-inferiority vs human search |
| G-A3 → L3 | Audit log, rollback, role model |
| G-A4 → L4 | Legal, safety FMEA, works council |
| G-A5 → L5 | OT security, PLC segregation review |

Portfolio demonstrates **L0–L3 only** (EVID-WH-006).

---

## Human-in-the-loop (L3)

```mermaid
sequenceDiagram
  participant Op as Operator/Lead
  participant CR as Control Room W01
  participant Slot as W04 Ranker
  participant Gov as W12 Governance
  Slot->>CR: Proposed location + explain
  CR->>Op: Present for approval
  Op->>Gov: Approve action
  Gov->>Gov: Record audit + apply command
```

---

## Blocked capabilities

| Action | Max level in reference | Test |
|--------|------------------------|------|
| Auto-slot without approval | L3 | governance tests |
| PLC dispatch | L0 (none) | no connector |
| Silent KPI ranking | N/A forbidden | W06 disclaimer |

FMEA: F-02, F-03 · [`../governance/responsible-ai.md`](../governance/responsible-ai.md).


---

# Data Model — Synthetic Warehouse

**SSOT types:** `src/features/warehouse/domain/types.ts`  
**Dictionary:** [`../data/data-dictionary.md`](../data/data-dictionary.md)

---

## Entity relationship (logical)

```mermaid
erDiagram
  Floor ||--o{ Zone : contains
  Zone ||--o{ Aisle : contains
  Aisle ||--o{ StorageLocation : contains
  Product ||--o{ OccupancyRecord : stocked_at
  StorageLocation ||--o{ OccupancyRecord : holds
  WorkerTask }o--|| Product : moves
  OperationalException }o--o{ WorkerTask : relates
  TravelGraphNode ||--o{ StorageLocation : maps
```

---

## Geometry assumptions (Phase 8.1)

Documented in `GEOMETRY_ASSUMPTIONS` (`src/features/warehouse/domain/geometry.ts`):

- Axis-aligned envelope with sorted dimensions (one canonical orientation).
- No exhaustive rotation search; **not** full 3D bin packing.
- Discrete compartments; multi-unit stows need contiguous free slots (fragmentation).
- Weight / stacking / crush limits are not modeled.
- Remaining volume is necessary but not sufficient.
- `reserved` locations accept only `reservedForProductId`.
- `meta.stateVersion` advances on mutations and binds into L3 approvals.

## Core aggregates

| Aggregate | Key fields | Notes |
|-----------|------------|-------|
| StorageLocation | dimensions max, occupied volume/units, compartments[], reservedForProductId, restrictions, congestionScore | Volume ≠ fit; contiguous compartments; reserved exclusivity |
| Product | dimensions, restriction, expectedPickFrequency | Synthetic demand |
| WorkerTask | kind stow/pick, status lifecycle | Drives simulation |
| OperationalException | state machine, severity, history[] | W07 |
| WarehouseSnapshot | floors, zones, tasks, exceptions, seed | Exportable JSON |

---

## Events & commands (Layer B)

Commands in `application/commands.ts` mutate snapshot with conservation checks:

- Stow commit / pick confirm  
- Exception transitions  
- Governed approve (L3)

---

## Identifiers & privacy

Operator references use **anonymous synthetic IDs** only. No production badge mapping.

---

## Proposed production mapping (TO VALIDATE)

| Synthetic entity | Typical WMS concept |
|------------------|---------------------|
| StorageLocation | Bin / coordinate |
| WorkerTask | Task line |
| OperationalException | Exception ticket |

**No schema claimed** — GAP-WH-002.


---

# C4 Context Diagram

## System context

```mermaid
C4Context
  title Warehouse Intelligence Laboratory (Context)
  Person(operator, "Floor operator", "Stow/pick execution")
  Person(lead, "Team leader", "Exceptions, pacing")
  Person(control, "Control room", "Situational decisions")
  System(workbench, "Warehouse Workbench W01-W12", "Synthetic operational intelligence")
  System_Ext(wms, "WMS/WES/WCS", "Authoritative execution - not integrated")
  Rel(operator, workbench, "Uses in portfolio demo")
  Rel(lead, workbench, "Reviews KPIs/disclaimers")
  Rel(control, workbench, "Navigates modules")
  Rel(workbench, wms, "No live link", "Pending proposed events")
```

> **Note:** Mermaid C4 syntax may render as diagram or fallback flow depending on viewer.

---

## Container view (portfolio build)

| Container | Technology | Responsibility |
|-----------|------------|----------------|
| SPA workbench | React 19 + TS + Vite | UI modules W01–W12 |
| Domain core | TS modules under `src/features/warehouse` | Rules, simulation |
| Persistence | localStorage optional | Snapshot save |
| Test harness | Vitest + Playwright | Verification |

---

## Trust boundaries

| Boundary | Rule |
|----------|------|
| Browser demo | Public synthetic data |
| External WMS | No credentials stored |
| AI | Local SOP index only |

---

## Comparison to production target (N)

```mermaid
flowchart LR
  subgraph prod [Proposed production - Pending]
    WMS --> Bus[Event bus]
    Bus --> WH[Operational data store]
    WH --> Intel[Ranking + control room]
    Intel --> Handheld[Task UI]
  end
  subgraph now [Portfolio now]
    Seed[Deterministic seed] --> WB[Workbench]
  end
```

**Tag:** (N) target pattern · (H) observed handheld dependency.


---

# Responsible AI — Warehouse Operations

**Scope:** W06 productivity views, W04 explanations, W11 knowledge, W12 autonomy, future production analytics.

---

## Principles

| Principle | Implementation |
|-----------|------------------|
| Purpose limitation | Diagnose process friction; no auto discipline |
| Transparency | Explain ranked slotting; cite SOP sources |
| Human agency | L3 approval required for governed writes |
| Safety | No L5 equipment control in reference |
| Data minimization | Synthetic anonymous IDs in demo |
| Honest limits | Banners on synthetic and illustrative economics |

---

## Worker privacy

| Topic | Portfolio stance |
|-------|------------------|
| Individual ranking | **Prohibited** in reference UI |
| Identifiable performance | Production blocked until GAP-WH-003 closed |
| Aggregation | Future pilots must define minimum cohort size (TBD with Legal) |

---

## GenAI boundary

- W11: deterministic retrieval over approved documents.  
- No external LLM requirement in public demo.  
- If generative narration added later: human review of corpus, version control, fail-closed on missing citation.

---

## Autonomy & accountability

| Level | Accountability |
|-------|----------------|
| L2 | Operator chooses; system advises |
| L3 | Named approver on audit log |
| L4+ | Requires new FMEA, legal, operations sign-off **not claimed** |

---

## Monitoring (production — proposed)

- Drift in recommendation acceptance rate  
- Exception rate correlation post-policy change  
- User feedback channel for unsafe guidance  

---

## References

- EVID-WH-008, EVID-WH-010, EVID-WH-012  
- [`../project-management/fmea.md`](../project-management/fmea.md) F-04, F-06  
- Portfolio `AGENTS.md` GOV-009

**Tag:** (M) responsible AI framework · (N) warehouse-specific controls.


---

# Chapter 1 — W01 Control Room

**Tag:** (N) first AI interface layer · (H) motivated by control-room observation.

## Purpose
Unified operational snapshot and module navigation for supervisors—null-safe KPIs, no unsupervised writes.

## Requirements
- Aggregate backlog, occupancy highlights, open exceptions.
- Link to W03–W08 without implying live WMS refresh.
- Throughput metrics tolerate empty denominators.

## Dependencies
- `buildControlRoomSnapshot` in `application/controlRoom.ts`
- Current `WarehouseState` from seed or persisted snapshot

## Procedure
1. Load state via workbench provider.
2. Project snapshot; format KPIs with units.
3. Render module tabs; default landing W01.

## Business rules
- Never infer production ROI from snapshot.
- Exception counts reflect W07 state only.

## Verification
- `tests/features/warehouse/acceptance.test.ts` — W01 smoke.

## Acceptance
- Navigation reaches all modules; throughput null-safe.

## References
- [`../../architecture/overview.md`](../../architecture/overview.md) § Control Room


---

# Chapter 2 — W02 Warehouse Model

**Tag:** (N) synthetic digital twin · (M) facility modeling practice.

## Purpose
Multi-floor zones, aisles, locations, travel graph—explicitly **not** a real site layout.

## Requirements
- Floors → zones → aisles → locations hierarchy.
- Physical max dimensions per location; congestionScore 0–100.
- Graph nodes for travel estimation.

## Dependencies
- `projectFacilityModel`, `fixtures/seedState.ts`

## Procedure
1. Build state with `SEED` constant in fixtures.
2. Project read model for UI lists and filters.
3. Export snapshot JSON from workbench toolbar.

## Business rules
- Do not georeference or label real sites.
- Location codes are synthetic (`SYN-*` patterns).

## Verification
- Acceptance: multi-floor presence test.

## Acceptance
- Model projects without error for default seed.

## References
- [`../../architecture/data-model.md`](../../architecture/data-model.md)


---

# Chapter 3 — W03 Storage Intelligence

**Tag:** (N) L0–L4 maturity path §6 blueprint.

## Purpose
Zone-level occupancy and stow/mixed zone summaries feeding slotting and control room.

## Requirements
- Summarize available volume/units by zone kind.
- Highlight stow-relevant zones for intelligence maturity L1–L2.

## Dependencies
- `application/storageIntel.ts`
- Occupancy records on locations

## Procedure
1. Roll up occupied vs capacity per zone.
2. Expose congestion hints when aggregate thresholds exceeded.
3. Pass summaries to W01 and W04.

## Business rules
- Summaries are point-in-time on synthetic clock.
- No predictive claims without W09.

## Verification
- Acceptance: stow/mixed zones returned.

## Acceptance
- Summary API stable for seeded state.

## References
- [`../../research/field-blueprint.md`](../../research/field-blueprint.md) §6


---

# Chapter 4 — W04 Dynamic Slotting

**Tag:** (N) constrained OR-style ranking · EVID-WH-004.

## Purpose
Rank **hard-feasible** storage locations; volume alone does not prove fit.

## Requirements
- Filter: dimensions, restrictions, capacity, status, safety proxies.
- Score: distance, congestion, remaining capacity (interpretable).
- Emit human-readable explanation strings (Layer F assist, not GenAI optimizer).

## Dependencies
- `domain/constraints.ts`, `application/dynamicSlotting.ts`
- Travel graph from W02

## Procedure
1. Input SKU + optional source node.
2. Reject infeasible candidates (invariant tests).
3. Return ordered list for L2 display; L3 apply via governance.

## Failure modes
- Volume-only pick → dimension mismatch failures (tested).

## Verification
- `tests/features/warehouse/invariants.test.ts` hard-constraint suite.

## Acceptance
- Infeasible locations never appear in ranked output.

## References
- [`../../processes/bpmn.md`](../../processes/bpmn.md) to-be insertion


---

# Chapter 5 — W05 Picking Analysis

**Tag:** (N) diagnose before optimize · Blueprint §7.

## Purpose
Frame pick tours, travel proxies, and exception rates **without** claiming production inefficiency.

## Requirements
- Copy and metrics must state diagnostic intent.
- No automated “optimize route” execution in reference.

## Dependencies
- `application/pickingAnalysis.ts`
- Pick tasks in state

## Procedure
1. Select pick tasks from snapshot.
2. Compute descriptive stats (counts, mean travel proxy).
3. Surface TODO gates G-P1..G-P3 in UI help text.

## Business rules
- Absence of WMS data → hypotheses only.

## Verification
- Acceptance: does not claim production inefficiency.

## Acceptance
- Disclaimer strings present in module output.

## References
- [`../../research/hypotheses.md`](../../research/hypotheses.md) H-WH-08


---

# Chapter 6 — W06 Productivity Intelligence

**Tag:** (N) context-adjusted rates · (H) REPORTED targets · EVID-WH-008.

## Purpose
Separate process friction from residual variance; **not** employment discipline.

## Requirements
- Expected rate function uses occupancy, travel, failures, downtime coefficients (synthetic).
- Prominent disclaimer: no individual ranking.
- Compare to trainer-reported target difficulty as **reported references only** (exact rates withheld publicly).

## Dependencies
- `application/productivity.ts`

## Procedure
1. Build cohort aggregates (anonymous).
2. Compute observed vs expected.
3. Render variance bands for process diagnosis.

## Failure modes
- Misuse for HR action — mitigated by copy + governance.

## Verification
- Unit tests on disclaimer text.

## Acceptance
- Disclaimers required in output structure.

## References
- [`../../governance/responsible-ai.md`](../../governance/responsible-ai.md)


---

# Chapter 7 — W07 Exceptions

**Tag:** (M) incident workflow · (N) audit trail for L3.

## Purpose
Lifecycle for operational exceptions with history suitable for control-room review.

## Requirements
- States: open → assigned → investigating → resolved/closed/escalated.
- Append-only history entries on transitions.
- Link severity to control-room prioritization.

## Dependencies
- `application/exceptions.ts`
- Commands for state transitions

## Procedure
1. Create exception from task failure or manual seed.
2. Transition with role check (synthetic roles).
3. Display timeline in UI.

## Verification
- Acceptance: audit history retained.

## Acceptance
- History length increases monotonically on transitions.

## References
- [`../../processes/bpmn.md`](../../processes/bpmn.md) exception subprocess


---

# Chapter 8 — W08 Simulation Laboratory

**Tag:** (N) EVID-WH-005 · deterministic policy compare.

## Purpose
Compare stow search policies under equal seeded workloads.

## Experimental arms

| Arm | Policy | Intent |
|-----|--------|--------|
| A_manual | `A_manual` | Baseline human search model |
| B_visibility | `B_visibility` | Aisle/bin visibility reduction |
| C_ranked | `C_ranked` | L2 ranked feasible list |
| D_combined | `D_combined` | Visibility + rank + congestion |

## Requirements
- Same `ExperimentParams` except arm policy.
- Report mean SDS, FLA, completions; fair sample assertions in CI.
- Persist results on state for UI table.

## Dependencies
- `application/simulation.ts`

## Procedure
1. Resolve params from UI or defaults.
2. Run all four arms sequentially.
3. Display comparative table; label **synthetic only**.

## Verification
- invariants + acceptance tests on statistics fields.

## Acceptance
- All arms produce results; determinism for fixed seed.

## References
- [`../../research/dmaic-plan.md`](../../research/dmaic-plan.md) Analyze


---

# Chapter 9 — W09 Capacity Forecast

**Tag:** (N) planning assumptions exposed.

## Purpose
Project stow/pick capacity under explicit shift and growth assumptions—not production forecast.

## Requirements
- UI lists assumptions (shifts, headcount proxy, inbound curve).
- Output ranges labeled illustrative.

## Dependencies
- `application/capacityForecast.ts`

## Procedure
1. Collect assumption inputs.
2. Compute utilization projection on synthetic baseline.
3. Surface sensitivity to ±% inbound.

## Verification
- Acceptance: assumptions object exposed in API result.

## Acceptance
- Missing inputs degrade gracefully with defaults.

## References
- Blueprint §6 L4 predictive availability (concept)


---

# Chapter 10 — W10 BI / Sensitivity

**Tag:** (N) illustrative economics · EVID-WH-010 guardrails.

## Purpose
Scenario sliders for payback **structure** without asserting realized ROI.

## Requirements
- Banner: illustrative only.
- Integer-safe money math if cents used in UI helpers.
- Link parameters to [`../../project-management/tco-roi-sensitivity.md`](../../project-management/tco-roi-sensitivity.md).

## Dependencies
- `application/businessIntel.ts`

## Procedure
1. Render scenario inputs.
2. Compute derived payback formula deterministically.
3. Never persist scenarios as factual records.

## Verification
- Acceptance: illustrative flag in output.

## Acceptance
- Scenarios reproducible for same inputs.

## References
- [`../../project-management/business-case.md`](../../project-management/business-case.md)


---

# Chapter 11 — W11 Knowledge Assistant

**Tag:** (N) GenAI as interface · EVID-WH-012.

## Purpose
Keyword retrieval over **approved local SOP corpus** with source attribution—no external LLM API.

## Requirements
- Query returns ranked snippets + document id.
- Empty query handled; no hallucinated docs.
- Corpus limited to bundled `knowledgeDocs`.

## Dependencies
- `application/knowledge.ts`

## Procedure
1. Tokenize query deterministically.
2. Score documents by term overlap.
3. Render citations in UI.

## Verification
- Vitest knowledge assistant tests.

## Acceptance
- Only corpus documents cited.

## References
- Blueprint §13 GenAI positioning


---

# Chapter 12 — W12 Governance

**Tag:** (M) policy enforcement · EVID-WH-006.

## Purpose
Enforce autonomy cap L3, human approval boundaries, and responsible-AI policy surfacing.

## Requirements
- Reject L4/L5 action requests in reference.
- Record approval metadata on L3 commands.
- Surface links to responsible-AI SOP.

## Dependencies
- `application/governance.ts`
- Command path in `application/commands.ts`

## Procedure
1. Validate requested autonomy on each governed command.
2. Require approver role for L3 mutations.
3. Display current cap and blocked levels in UI.

## Verification
- Vitest human approval boundary tests.

## Acceptance
- L4/L5 attempts fail closed with explicit reason.

## References
- [`../../architecture/autonomy-model.md`](../../architecture/autonomy-model.md)
- [`../../governance/responsible-ai.md`](../../governance/responsible-ai.md)