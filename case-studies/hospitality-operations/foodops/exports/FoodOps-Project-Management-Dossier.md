# FoodOps Project Management Dossier



---

# Business Case — FoodOps 365 (Illustrative)

**Document class:** Prospective / sensitivity model. **Not verified financial results.**

## Value hypotheses (unverified)
- Faster exception closure through ownership and due dates.
- Reduced silent stock drift via atomic receipts and paired transfers.
- Better breakfast prep alignment via cover aggregates + standards.

## Cost categories (illustrative TCO inputs)
| Category | Reference note |
|----------|----------------|
| Licenses (Power Platform / Dataverse) | Production-only; not incurred by local reference |
| Integration build (PMS/POS) | Pending supplier/IT validation |
| Change management / training | Required for any pilot |
| Local reference maintenance | Covered by portfolio engineering |

## ROI sensitivity
ROI is **not claimed**. Any pilot must measure before/after with agreed denominators. See `tco-roi-sensitivity.md`.



---

# Project Charter — FoodOps 365

**Document class:** Prospective plan + retrospective reconstruction of October 2026 initiative framing.  
**Approvals:** Pending — no forged signatures.  
**Classification:** Prospective unless noted as Directly Observed.

## Problem statement
F&B operational work depends on fragmented recording across PMS aggregates, POS sales, supplier documents and stock movements, creating manual handoffs and exception lag.

## Business objective
Perform → record correctly → detect deviation → assign → resolve → learn, while preserving PMS/POS/accounting authority.

## Scope (In)
F&B master data, procurement, receiving, inventory ledger, waste, counts, POS theoretical consumption, breakfast replenishment suggestions, supplier invoice matching (simulated), exceptions, analytics, governance simulation.

## Scope (Out)
Guest invoice requests, parking, housekeeping, live bank payment, live Microsoft tenant deployment, real commercial integrations.

## Constraints & assumptions
- Synthetic data only in public/private portfolio repo.
- Microsoft stack is proposed target mapping (Pending production).
- Reference app uses React + localStorage snapshot persistence (single-writer limitation).

## Success criteria (reference acceptance)
All F01–F14 modules operable via forms; scenarios A–F reproducible; T01–T12 + invariants green; claims correctly classified; production gates explicitly Pending.

## Authority
Portfolio owner authorizes reference implementation. Hotel tenant deployment requires separate organizational authority (not claimed here).



---

# Control Plan (Reference + Proposed Production)

| Control | Reference mechanism | Production mapping (Pending) |
|---------|---------------------|------------------------------|
| Atomic postings | Domain command commit | Dataverse transaction / custom API |
| Idempotency | Key + payload hash | Platform idempotency store |
| Role checks | Simulated role enum | Entra + Dataverse security roles |
| Audit | auditTrail array | Dataverse auditing |
| Evidence integrity | evidence.json + CI | Organizational evidence process |



---

# FMEA — FoodOps Reference (Prospective)

| Failure mode | Effect | Cause | Detection | Mitigation in reference | Severity |
|--------------|--------|-------|-----------|-------------------------|----------|
| Partial receipt write | Inflated stock | Mid-command crash | T03 | Atomic commit | High |
| Duplicate POS apply | Double consumption | Replay | Idempotent externalId | High |
| Bad invoice attachment | Silent skip | Corrupt file | T09 quarantine | High |
| Over-receive | Unauthorized stock | No outstanding check | Domain guard | High |
| Auto PO from forecast | Unwanted orders | Missing human gate | Suggestions only | Medium |



---

# Lessons Learned (Reference Delivery)

**Retrospective of portfolio Phase 7 / 7.1 — not hotel production retrospective.**

1. Scaffold documentation files ≠ completed playbook chapters.
2. Scenario buttons are not a substitute for operable module forms.
3. Acceptance test IDs must preserve original intent (T09 ≠ snapshot schema).
4. Multi-status requirement matrices prevent over-claiming “Implemented”.
5. Persistence hydration (id sequences) is easy to miss until import/reload tests exist.



---

# Requirements Traceability Matrix (excerpt)

Full multi-status matrix: `results/implementation-matrix.md`.

| Req ID | Source | Module | Domain | UI | Test | Production |
|--------|--------|--------|--------|----|------|------------|
| RQ-F01 | Phase7 §7 | F01 | Yes | Yes | E2E/UI | Pending |
| RQ-F03 | Phase7 §7 | F03 | Yes | Yes | T01/T02 | Pending |
| RQ-F04 | Phase7 §7 | F04 | Yes | Yes | T01/T03 | Pending |
| RQ-F05 | Phase7 §7 | F05 | Yes | Yes | T07 | Pending |
| RQ-F08 | Phase7 §7 | F08 | Yes | Yes | T04–T06 | Pending |
| RQ-F09 | Phase7 §7 | F09 | Yes | Yes | T01/T09 | Pending |
| RQ-F10 | Phase7 §7 | F10 | Yes | Yes | T11 | Pending |
| RQ-T09 | Phase7 §13 | Docs | Yes | Yes | T09 | Pending |



---

# Risk Register

| ID | Risk | Likelihood | Impact | Response | Status |
|----|------|------------|--------|----------|--------|
| R1 | Mistaking reference for production | Med | High | Banners, evidence classes | Open control |
| R2 | Confidentiality leak | Low | Critical | Anonymization, private repo | Mitigated |
| R3 | Integration assumptions wrong | High | High | Mark Pending; no live endpoints | Accepted |
| R4 | localStorage data loss | Med | Med | Export/import; documented limitation | Accepted |
| R5 | Scope creep into front-office | Med | Med | Explicit out-of-scope list | Mitigated |



---

# Stakeholder Register & RACI

**Document class:** Prospective / anonymized. No real personal names.

## Stakeholder register (roles)
| Stakeholder | Interest | Influence | Engagement |
|-------------|----------|-----------|------------|
| Property F&B leadership | Operational control | High | Pilot sponsor (Pending) |
| Procurement | Orders & suppliers | High | Process owner |
| Finance | Invoice match / approval | High | Control owner |
| Front office / breakfast | Cover accuracy | Medium | Data consumer |
| IT / platform | Integrations & security | High | Production blocker owner |
| Portfolio engineering | Reference fidelity | Medium | Delivery |

## RACI (reference delivery)
| Activity | Eng | F&B | Proc | Fin | IT |
|----------|-----|-----|------|-----|----|
| Domain reference | A/R | C | C | C | I |
| UI modules | R | C | C | C | I |
| Evidence classification | A/R | C | I | I | I |
| Tenant deployment | I | A | C | C | R |

A=Accountable R=Responsible C=Consulted I=Informed



---

# TCO & ROI Sensitivity Model

**Illustrative only — no claimed savings.**

## Variables
- License seats (Power Platform)
- Integration build days (PMS/POS/OCR)
- Exception hours saved per week (unknown)
- Error cost per mismatch (unknown)

## Sensitivity
If exception hours saved = 0, ROI ≤ 0 regardless of license discounts.  
If integrations slip, TCO rises linearly with vendor days.

## Decision rule
Do not approve scale-out without Gate 5–6 measurements. This repository does not contain those measurements.



---

# Scope, WBS & Implementation Roadmap

**Document class:** Prospective plan aligned to Phase 7 waves.

## WBS (reference)
1. Discovery & charter
2. Domain model & fixtures
3. Procurement / receiving / inventory
4. POS / PMS / invoices / exceptions
5. Workbench F01–F14
6. Documentation & presentation
7. Verification, evidence, private PR

## Roadmap waves
| Wave | Outcome |
|------|---------|
| A | Baseline, charter, RTM |
| B | Schema, storage, commands |
| C–D | Core ops + integrations (synthetic) |
| E | Usable UI modules |
| F | Playbook + executive deck + PM dossier |
| G / 7.1 | Correctness, E2E, multi-status matrix |

## Stage gates
See `validation/pilot-gates.md` and `validation/uat-acceptance.md`.



---

# SIPOC — F&B Daily Recording

| Suppliers | Inputs | Process | Outputs | Customers |
|-----------|--------|---------|---------|-----------|
| PMS (aggregate) | Covers | Forecast | Suggestions | F&B / procurement |
| POS | Sales/cancels | Map→consume | Theoretical use | Inventory control |
| Suppliers | Deliveries/invoices | Receive/match | Stock + exceptions | Finance / store |
| Crew | Counts/waste | Post adjustments | Ledger | Manager |



---

# AS-IS / TO-BE

## AS-IS (qualitative, owner-reported / observed)
Fragmented recording; delayed mismatch detection; weak document-to-receipt linkage.

## TO-BE (reference)
Unified command-backed recording with exceptions, three-way match staging, breakfast suggestions, audit trail — locally simulated.

## TO-BE (production)
Same process intent on approved Microsoft stack — **Pending production validation**.



---

# BPMN (Mermaid) — Core F&B Recording Flows

**Document class:** Prospective process model for reference orchestration.

## Purchase → Receive → Match
```mermaid
flowchart TD
  draft[DraftPO] --> submit[Submit]
  submit --> approve{Approve?}
  approve -->|yes| send[SimulateSend]
  approve -->|no| reject[Rejected]
  send --> receive[PostGoodsReceipt]
  receive --> shortfall{Shortfall?}
  shortfall -->|yes| exc[ExceptionOPEN]
  shortfall -->|no| close[POClosed]
  receive --> invoice[ThreeWayMatch]
  invoice --> fin{Matched and clear?}
  fin -->|yes| staged[Staged]
  fin -->|no| invExc[InvoiceException]
  staged --> finApp[FinanceApproveSimulated]
```

## Exception lifecycle
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> IN_PROGRESS
  IN_PROGRESS --> WAITING_EXTERNAL
  IN_PROGRESS --> RESOLVED
  WAITING_EXTERNAL --> RESOLVED
  RESOLVED --> CLOSED
  CLOSED --> REOPENED
  REOPENED --> IN_PROGRESS
```



---

# DMAIC Roadmap — FoodOps

| Phase | Activities | Artifacts |
|-------|------------|-----------|
| Define | Charter, scope, SIPOC | charter, sipoc |
| Measure | Fixtures, scenarios, metrics defs | seed, analytics |
| Analyze | Exceptions, variance, FMEA | fmea, risk register |
| Improve | Domain invariants, UI modules | commands, workbench |
| Control | Tests, evidence, control plan | Vitest, E2E, evidence.json |

Prospective methodology application for the reference program; not a claim of completed Six Sigma certification.



---

# Pilot Gates 0–6

| Gate | Intent | Reference status | Production |
|------|--------|------------------|------------|
| 0 | Discovery / charter | Documented | Pending |
| 1 | Master data readiness | Seed fixtures | Pending |
| 2 | Core stock ops | Domain+UI | Pending |
| 3 | POS/exception | Domain+UI | Pending |
| 4 | Buying/documents | Domain+UI | Pending |
| 5 | Breakfast/reporting | Domain+UI | Pending |
| 6 | Go/no-go scale | Not claimed | Pending |

Single-property acceptance required before any scale narrative.



---

# UAT & Acceptance Gates (Reference)

## Reference UAT checklist
- [ ] F01–F14 operable without scenario buttons
- [ ] T01–T12 green
- [ ] Invariant suite green
- [ ] Persistence reload + invalid import
- [ ] Browser E2E form path PO→receive
- [ ] Evidence categories accurate

## Production UAT
Pending organizational tenant, integrations, and measured benefits — out of reference scope.
