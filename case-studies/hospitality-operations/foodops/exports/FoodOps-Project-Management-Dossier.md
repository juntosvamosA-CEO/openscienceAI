# FoodOps Project Management Dossier



---

# Business Case — FoodOps 365 (Illustrative)

> **Document ID:** FOPS-DOC-005-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Document class:** Prospective / sensitivity-linked. **Not verified financial results.**

---

## 1. Decision ask (portfolio vs production)

| Ask | Authority in this repo |
|-----|------------------------|
| Publish anonymized FoodOps case + synthetic reference | Portfolio owner — **yes** |
| Fund Microsoft tenant + connectors for a live property | Organizational sponsor — **Pending / not claimed** |

---

## 2. Problem and strategic fit

Observed F&B recording fragmentation creates exception lag, static breakfast planning friction, and weak ownership loops (see [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md)). FoodOps proposes a perform→record→detect→assign→resolve→learn control plane that **preserves** PMS/POS/accounting systems of record.

---

## 3. Options (summary)

Aligned with [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md): status quo · spreadsheet hardening · custom greenfield · Microsoft TARGET · synthetic reference. Preferred production path: **Microsoft TARGET** after gates; preferred research path: **synthetic reference** (delivered).

---

## 4. Value hypotheses (unverified)

| Hypothesis | Mechanism | Evidence class |
|------------|-----------|----------------|
| Faster exception closure | Ownership, due dates, evidence attachments (F11) | Proposed / partially Tested in lab |
| Reduced silent stock drift | Atomic receipts + paired transfers | Tested (invariants) in lab |
| Better breakfast prep alignment | Cover aggregates + standards (F10) | Tested synthetically; field waste % Pending |

---

## 5. Cost structure

| Category | Nature | Notes |
|----------|--------|-------|
| Licenses (Power Platform / Dataverse) | OPEX | Production-only; not incurred by local reference |
| Integration build (PMS/POS/OCR) | CAPEX-like | Pending supplier/IT validation |
| Change management / training | CAPEX-like | Required for any pilot |
| ALM / support | OPEX | Production |
| Local reference maintenance | Portfolio engineering | Exclude from hotel TCO unless funded |

Transparent math: [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md).

---

## 6. Benefits logic (non-claiming)

Benefits are modeled as \(B_{yr} = H_{exc} \cdot W \cdot R + E_{err}\). Both \(H_{exc}\) and \(E_{err}\) are **unknown** until measured. Under synthetic placeholders, conservative/base annual nets are negative; optimistic is marginally positive — a sensitivity result, not a forecast.

---

## 7. Risks to value

- Dual-entry during transition erodes adoption.  
- Connector delays inflate \(C_{int}\).  
- Confusing lab KPIs with hotel KPIs violates GOV-006.

---

## 8. Recommendation

1. Keep publishing the anonymized laboratory and professional document library.  
2. Do **not** present synthetic ROI as hotel results.  
3. Any production pilot must close measurement gates before capital language.



---

# Project Charter — FoodOps 365

> **Document ID:** FOPS-DOC-004-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Document class:** Prospective plan + retrospective reconstruction of October 2026 initiative framing  
> **Approvals:** Pending — no forged signatures  
> **PM plan:** [`../documents/09-project-management-plan.md`](../documents/09-project-management-plan.md)

---

## 1. Problem statement

F&B operational work depends on fragmented recording across PMS aggregates, POS sales, supplier documents, and stock movements, creating manual handoffs and exception lag.

## 2. Business objective

Perform → record correctly → detect deviation → assign → resolve → learn, while preserving PMS/POS/accounting authority.

## 3. Scope

### In
F&B master data, procurement, receiving, inventory ledger, waste, counts, POS theoretical consumption, breakfast replenishment suggestions, supplier invoice matching (simulated), exceptions, analytics, governance simulation (F01–F14).

### Out
Guest invoice requests, parking, housekeeping, live bank payment, live Microsoft tenant deployment, real commercial integrations.

## 4. Deliverables

| Deliverable | Location |
|-------------|----------|
| Professional document library (01–14) | [`../documents/`](../documents/) |
| Implementation playbook | [`../implementation/playbook/`](../implementation/playbook/) |
| Synthetic reference workbench | `src/features/hospitality/` |
| Evidence register | [`../results/evidence.json`](../results/evidence.json) |

## 5. Constraints & assumptions

- Synthetic data only in this repository.  
- Microsoft stack is proposed TARGET mapping (Pending production).  
- Reference app uses React + localStorage snapshot persistence (single-writer limitation).  
- No measured hotel ROI is claimed.

## 6. Success criteria

### Reference acceptance (lab)
All F01–F14 modules operable via forms; scenarios A–F reproducible; acceptance tests + invariants green; claims correctly classified.

### Production acceptance
Gate 3–6 items in [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md) — **Pending**.

## 7. Authority

Portfolio owner authorizes the reference implementation and publication. Hotel tenant deployment requires separate organizational authority (**not claimed here**).

## 8. Stakeholders / RACI

See [`stakeholders-raci.md`](stakeholders-raci.md).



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

# TCO & ROI Sensitivity Model — FoodOps 365

> **Document ID:** FOPS-DOC-012-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Classification:** ⚠ SYNTHETIC / ILLUSTRATIVE — not measured hotel performance  
> **Linked deliverable:** [`../documents/12-financial-analysis.md`](../documents/12-financial-analysis.md)

**Hard rule:** No figure in this document is an achieved savings claim. Sponsor measurement (Gate 5–6) is required before investment decisions. See evidence non-claims in [`../results/evidence.json`](../results/evidence.json).

---

## 1. Purpose

Provide a transparent cost–benefit **sensitivity frame** so reviewers can see:

1. Which cost drivers dominate TCO  
2. Which benefit levers would have to be true for payback  
3. How conservative / base / optimistic bands behave under identical formulas  

The local reference prototype incurs **no** Power Platform license cost. Production TCO is a separate decision.

---

## 2. Notation (integer euros for readability; cents in code where money engines apply)

| Symbol | Meaning | Unit |
|--------|---------|------|
| \(C_{lic}\) | Annual platform / license seats (Power Platform / Dataverse TARGET) | € / year |
| \(C_{int}\) | Integration build (PMS/POS/OCR adapters) — one-time CAPEX-like | € |
| \(C_{chg}\) | Change management / training — one-time | € |
| \(C_{ops}\) | Annual support / ALM / monitoring OPEX beyond licenses | € / year |
| \(H_{exc}\) | Exception-handling labor hours saved per week (assumption) | hours / week |
| \(W\) | Operating weeks per year | weeks (default 50) |
| \(R\) | Fully loaded hourly rate for F&B / duty staff (assumption) | € / hour |
| \(E_{err}\) | Avoided error / waste / mismatch cost per year (assumption) | € / year |

---

## 3. Formulas

**Year-0 CAPEX (illustrative):**

\[
CAPEX_0 = C_{int} + C_{chg}
\]

**Annual OPEX (illustrative):**

\[
OPEX_{yr} = C_{lic} + C_{ops}
\]

**3-year TCO:**

\[
TCO_3 = CAPEX_0 + 3 \cdot OPEX_{yr}
\]

**Annual gross benefit (illustrative):**

\[
B_{yr} = H_{exc} \cdot W \cdot R + E_{err}
\]

**Annual net benefit:**

\[
N_{yr} = B_{yr} - OPEX_{yr}
\]

**Simple payback (years), only if \(N_{yr} > 0\):**

\[
Payback = \frac{CAPEX_0}{N_{yr}}
\]

**3-year ROI (illustrative):**

\[
ROI_3 = \frac{3 \cdot N_{yr} - CAPEX_0}{TCO_3}
\]

If \(H_{exc} = 0\) and \(E_{err} = 0\), then \(B_{yr} = 0\) and ROI ≤ 0 regardless of license discounts.

---

## 4. Synthetic scenario table (labeled assumptions)

All inputs below are **workshop placeholders**. They are **not** hotel telemetry.

| Input | Conservative | Base | Optimistic | Provenance |
|-------|-------------:|-----:|-----------:|------------|
| \(C_{int}\) (€) | 45 000 | 35 000 | 28 000 | Assumption — vendor days TBD |
| \(C_{chg}\) (€) | 12 000 | 8 000 | 6 000 | Assumption — training scope TBD |
| \(C_{lic}\) (€/yr) | 18 000 | 14 000 | 11 000 | Assumption — seat mix TBD |
| \(C_{ops}\) (€/yr) | 6 000 | 4 500 | 3 500 | Assumption |
| \(H_{exc}\) (h/wk) | 2 | 5 | 8 | **Unknown** — must be measured |
| \(R\) (€/h) | 28 | 32 | 36 | Assumption — loaded rate |
| \(W\) | 50 | 50 | 50 | Calendar convention |
| \(E_{err}\) (€/yr) | 2 000 | 6 000 | 12 000 | **Unknown** — must be measured |

### Derived outputs (same formulas)

| Metric | Conservative | Base | Optimistic |
|--------|-------------:|-----:|-----------:|
| \(CAPEX_0\) | 57 000 | 43 000 | 34 000 |
| \(OPEX_{yr}\) | 24 000 | 18 500 | 14 500 |
| \(B_{yr}\) | 4 800 | 14 000 | 26 400 |
| \(N_{yr}\) | −19 200 | −4 500 | 11 900 |
| \(TCO_3\) | 129 000 | 98 500 | 77 500 |
| Payback (yr) | n/a (net negative) | n/a (net negative) | ≈ 2.9 |
| \(ROI_3\) | negative | negative | ≈ 0.07 |

**Interpretation:** Under these synthetic rates, only the optimistic band shows positive annual net benefit — and even then payback is multi-year. This is a **sensitivity lesson**, not a forecast. Closing Gate 5–6 with measured \(H_{exc}\) and \(E_{err}\) can move the case either direction.

---

## 5. Decision rule

1. Do **not** approve production scale-out on this model alone.  
2. Require before/after measurement of exception hours and mismatch cost with agreed denominators.  
3. Re-run the formulas with sponsor-supplied inputs; preserve integer-cent discipline in any implemented calculator.  
4. Local reference maintenance cost is portfolio engineering — exclude from hotel TCO unless a tenant ops team is funded.

---

## 6. Limitations

- No live license quote, SOW, or time study is attached.  
- Microsoft TARGET mapping may change packaging and price.  
- Benefits omit guest satisfaction and brand effects (unmeasured).  
- Prototype analytics returning `n/a` for missing denominators is intentional honesty, not a KPI failure.

**Related:** [`business-case.md`](business-case.md) · [`../validation/pilot-gates.md`](../validation/pilot-gates.md) · [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md)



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

# DMAIC Plan — FoodOps 365

> **Document ID:** FOPS-DOC-RES-003 · **Version:** 1.1 · **Date:** 2026-12-13  
> **Execution mode:** Methodology-aligned practice (retrospective structure over immersion) + Formally Executed lab controls

---

## Define

Problem: F&B recording fragmentation and exception lag. Scope: F01–F14 reference modules. Out of scope: live tenant, guest invoicing, parking, housekeeping.

## Measure

| Measure | Lab | Field |
|---------|-----|-------|
| Invariant violations | Vitest counts | Pending |
| E2E PO→receive→exception path | Playwright | Pending on property |
| Exception aging | Synthetic queues | Pending |
| Breakfast suggestion vs covers | Synthetic | Pending waste study |

## Analyze

Root themes: missing atomicity, weak ownership, stale planning inputs, integration lag. Tools: SIPOC, as-is/to-be, exception state machine ([`../processes/`](../processes/)).

## Improve

Reference implementation of governed recording loops; Microsoft TARGET mapping for production path ([`../implementation/microsoft-mapping.md`](../implementation/microsoft-mapping.md)).

## Control

Pilot gates ([`../validation/pilot-gates.md`](../validation/pilot-gates.md)), UAT pack, evidence classification discipline (GOV-006). Production control plan remains Pending.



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
