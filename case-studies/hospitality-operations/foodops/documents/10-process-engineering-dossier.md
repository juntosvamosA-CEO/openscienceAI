# FoodOps 365 — Process Engineering Dossier

> **Document ID:** FOPS-DOC-010 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference process documentation — models describe proposed and reference-implemented processes, not verified production workflows.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive Summary

This dossier consolidates FoodOps process engineering artifacts — SIPOC boundary analysis, BPMN process flows, as-is/to-be state comparison, and the exception lifecycle state machine — into a single independently readable document. Each model is presented with its purpose, the diagram, interpretation notes, and limitations. Mermaid diagrams are used throughout for portability and version control.

---

## 1. SIPOC — F&B Daily Recording Process Boundary

### 1.1 Purpose

SIPOC (Suppliers–Inputs–Process–Outputs–Customers) defines the boundary of the F&B daily recording process at a level suitable for stakeholder alignment. It answers: who provides inputs, what the process does at the highest level, what it produces, and who consumes the outputs.

### 1.2 SIPOC Diagram

| Suppliers | Inputs | Process | Outputs | Customers |
|-----------|--------|---------|---------|-----------|
| PMS (reservation aggregates) | Daily cover counts, occupancy by type | Forecast breakfast demand | Preparation suggestions per standard | F&B / kitchen team |
| POS (sales terminal) | Sale events, cancellations | Map POS items → recipes → theoretical consumption | Theoretical consumption ledger entries | Inventory control |
| External suppliers | Delivery documents, invoices | Receive goods, match invoices | Stock postings, exceptions, staged approvals | Finance / procurement |
| Operational crew | Physical counts, waste observations | Post adjustments, record waste | Adjusted ledger balances, waste log | Store manager |
| Integration systems | Webhooks, batch files | Ingest, validate, quarantine | Processed events, quarantined exceptions | Integration operations |

### 1.3 Boundary Notes

- **In boundary:** Recording, matching, exception lifecycle, analytics. These are the domains FoodOps addresses.
- **Out of boundary:** Bank payment execution, guest billing, housekeeping, parking. FoodOps does not control or modify these systems.
- **Authority preservation:** PMS, POS, and accounting systems remain systems of record. FoodOps reads from them (or receives events) but does not write back to their transactional stores.

Source: [`../processes/sipoc.md`](../processes/sipoc.md)

---

## 2. BPMN Process Flows

### 2.1 Procurement → Receiving → Invoice Match

This flow represents the primary procurement cycle from purchase order creation through goods receipt to supplier invoice matching and financial approval staging.

```mermaid
flowchart TD
    A[Draft Purchase Order] --> B[Add line items<br/>product, qty, unit, price]
    B --> C[Submit PO for approval]
    C --> D{Manager approves?}
    D -->|Yes| E[Simulate send to supplier]
    D -->|No| F[PO Rejected<br/>return to draft]
    E --> G[Await delivery]
    G --> H[Post Goods Receipt<br/>atomic commit]
    H --> I{All lines fully received?}
    I -->|Yes| J[PO status: Closed]
    I -->|No — shortfall| K[Exception OPEN<br/>type: RECEIPT_SHORTFALL]
    K --> L[Assign owner + due date]
    H --> M[Receive supplier invoice]
    M --> N[Three-way match<br/>PO vs GR vs Invoice]
    N --> O{Match within tolerance?}
    O -->|Yes, no open exceptions| P[Invoice Staged for approval]
    O -->|No, or exceptions open| Q[Invoice Exception<br/>EVID-FOPS-004]
    P --> R[Finance approval<br/>simulated sign-off]
    R --> S[Approved for payment handoff]
    
    style H fill:#e1f5fe
    style K fill:#fff3e0
    style Q fill:#fff3e0
    style S fill:#e8f5e9
```

**Key invariants verified in reference:**
- Goods receipt is atomic — partial writes on failure roll back to zero (`EVID-FOPS-001`).
- Cumulative outstanding is enforced — receipt quantity cannot exceed PO line remaining (`EVID-FOPS-007`).
- Three-way match blocks approval when receipt exceptions are unresolved (`EVID-FOPS-004`).
- Finance approval is simulated — no bank payment is executed.

### 2.2 POS Event Processing

```mermaid
flowchart TD
    A[POS Sale Event received] --> B{POS item mapped<br/>to recipe?}
    B -->|Yes| C[Look up recipe version<br/>+ ingredients]
    B -->|No| D[Quarantine unmapped item<br/>Exception OPEN]
    C --> E[Calculate theoretical<br/>consumption per ingredient]
    E --> F[Post consumption to<br/>theoretical ledger]
    F --> G[Sale recorded]
    
    H[POS Cancel Event received] --> I{Linked to original sale?}
    I -->|Yes| J[Reverse consumption<br/>preserve recipe version ID]
    I -->|No| K[Quarantine orphan cancel]
    J --> L[Cancel recorded<br/>EVID-FOPS-002]
```

**Key invariants verified in reference:**
- Unmapped POS items are quarantined, not silently dropped (`T05`).
- Cancellation preserves the original recipe version ID for auditability (`EVID-FOPS-002`).

### 2.3 Breakfast Demand Forecasting

```mermaid
flowchart TD
    A[Service date selected] --> B[Query PMS cover<br/>aggregates via adapter]
    B --> C[Filter: in-house stays<br/>spanning service date]
    C --> D[Apply multi-occupancy<br/>adults + children]
    D --> E[Deduct cancellations<br/>and departures]
    E --> F[Multiply by versioned<br/>breakfast standards]
    F --> G[Generate preparation<br/>suggestions]
    G --> H{Physical stock<br/>movement?}
    H -->|No — read-only| I[Suggestions displayed<br/>EVID-FOPS-003]
    H -->|Never auto-posts| J[Human decides<br/>procurement action]
```

**Key invariant:** Forecast suggestions never post physical inventory movements (`EVID-FOPS-003`). The forecast is advisory — procurement actions require explicit human commands.

### 2.4 Inventory Count and Adjustment

```mermaid
flowchart TD
    A[Create count session<br/>select location + products] --> B[Record counted quantities]
    B --> C[Submit count session]
    C --> D{Manager approval?}
    D -->|Approved| E[Calculate variance<br/>book vs physical]
    E --> F[Post adjustment<br/>movement to ledger]
    F --> G[Count status:<br/>approved_posted]
    D -->|Rejected| H[Count status: rejected]
    
    I[Double-approve attempt] --> J[BLOCKED<br/>double-post prevention<br/>EVID-FOPS-007]
    
    style J fill:#ffcdd2
```

---

## 3. As-Is / To-Be State Comparison

### 3.1 As-Is State (Directly Observed / Owner-Reported)

The as-is state was documented through operational immersion (`EVID-FOPS-006`). The following characterization is qualitative:

| Process Area | As-Is Condition | Evidence Class |
|-------------|----------------|----------------|
| Procurement tracking | Orders placed via phone/email/portal; receipt confirmation is manual | Directly Observed |
| Goods receiving | Delivery checked against paper copy of order; discrepancies noted informally | Directly Observed |
| POS consumption tracking | POS sales not systematically linked to recipe-based consumption | Directly Observed |
| Breakfast planning | Static printouts from PMS; no dynamic cancellation/multi-occupancy adjustment | Directly Observed |
| Exception management | Discrepancies handled through informal channels; no ownership or due dates | Directly Observed |
| Invoice matching | Manual comparison of invoice vs. delivery note vs. order | Directly Observed |
| Waste recording | Inconsistent; not systematically linked to cost attribution | Owner-reported |
| Analytics / KPIs | Ad-hoc spreadsheet calculations; no standardized denominators | Owner-reported |

**What is not known about the as-is state:**
- Exact frequency of receipt shortfalls.
- Measured time per reconciliation cycle.
- Financial impact of undetected stock drift.
- Waste quantities attributable to forecast errors.

### 3.2 To-Be State (Reference Implementation)

| Process Area | To-Be Condition | Implementation Status |
|-------------|----------------|----------------------|
| Procurement tracking | Structured PO with line items, approval workflow, status tracking | Implemented in reference (F03) |
| Goods receiving | Atomic receipt posting with cumulative outstanding; exception on shortfall | Implemented + Tested (F04, `EVID-FOPS-001`) |
| POS consumption tracking | Recipe-versioned theoretical consumption with unmapped-item quarantine | Implemented + Tested (F08, `EVID-FOPS-002`) |
| Breakfast planning | Dynamic forecast from PMS aggregates with versioned standards; no auto-posting | Implemented + Tested (F10, `EVID-FOPS-003`) |
| Exception management | Structured lifecycle: open → acknowledged → in_progress → resolved → closed | Implemented + Tested (F11, WF08) |
| Invoice matching | Three-way match with tolerance; blocked approval for unresolved exceptions | Implemented + Tested (F09, `EVID-FOPS-004`) |
| Waste recording | Structured entry with product, quantity, reason, cost attribution, evidence | Implemented + Tested (F07, WF04) |
| Analytics / KPIs | Formula-based metrics with explicit unavailability when denominators missing | Implemented + Tested (F12, `EVID-FOPS-010`) |

### 3.3 To-Be State (Production Target — Pending)

The production deployment targets the same process logic on a Microsoft Power Platform stack. The mapping between reference implementation and production platform is documented in [`../implementation/microsoft-mapping.md`](../implementation/microsoft-mapping.md). All production items are `Pending`.

---

## 4. Exception Lifecycle State Machine

### 4.1 State Diagram

```mermaid
stateDiagram-v2
    [*] --> OPEN : Exception detected<br/>(shortfall, mismatch, quarantine)
    OPEN --> ACKNOWLEDGED : Owner acknowledges
    ACKNOWLEDGED --> IN_PROGRESS : Investigation begins
    IN_PROGRESS --> WAITING_EXTERNAL : Blocked on external party<br/>(supplier, vendor, IT)
    IN_PROGRESS --> RESOLVED : Root cause addressed
    WAITING_EXTERNAL --> IN_PROGRESS : External response received
    WAITING_EXTERNAL --> RESOLVED : External party resolves
    RESOLVED --> CLOSED : Manager confirms closure
    CLOSED --> REOPENED : Issue recurs or<br/>closure was premature
    REOPENED --> IN_PROGRESS : Re-investigation
```

### 4.2 State Descriptions

| State | Description | Entry condition | Exit condition |
|-------|------------|-----------------|----------------|
| OPEN | Exception created by domain command | Shortfall detected, match failed, quarantine triggered, manual creation | Owner assigned and acknowledges |
| ACKNOWLEDGED | Owner has accepted responsibility | Owner acknowledgment action | Owner begins investigation |
| IN_PROGRESS | Active investigation underway | Work started on root cause | Resolution found or external block |
| WAITING_EXTERNAL | Blocked on a party outside the resolution team | External dependency identified | External response received |
| RESOLVED | Root cause addressed; pending manager confirmation | Corrective action completed | Manager confirms closure |
| CLOSED | Exception fully resolved and confirmed | Manager closure action | Recurrence or premature closure discovered |
| REOPENED | Previously closed exception reactivated | Same issue recurs | Re-investigation begins |

### 4.3 Exception Types in FoodOps

| Type | Trigger | Module |
|------|---------|--------|
| RECEIPT_SHORTFALL | Goods receipt quantity < PO line quantity | F04 |
| RECEIPT_OVERAGE | Goods receipt exceeds authorized outstanding (blocked) | F04 |
| INVOICE_MISMATCH | Three-way match outside tolerance | F09 |
| POS_UNMAPPED_ITEM | POS sale references item with no recipe mapping | F08 |
| DOCUMENT_ATTACHMENT_FAIL | Supplier document fails validation | F13 (`EVID-FOPS-008`) |
| MANUAL | Created by operator for ad-hoc issues | F11 |

### 4.4 Escalation Model

Escalation is derived from due date proximity, not destructive state replacement:
- **Normal:** Due date > 3 business days away.
- **Flagged:** Due date ≤ 3 business days or overdue.
- **Escalated:** Overdue by configurable threshold; surfaced in F01 operations control center.

The escalation flag is a computed property — it does not alter the state machine transition. This design preserves the integrity of the lifecycle state while adding urgency visibility.

---

## 5. Cross-Reference to Process Artifacts

| Artifact | Location | Content |
|----------|----------|---------|
| SIPOC original | [`../processes/sipoc.md`](../processes/sipoc.md) | Tabular boundary definition |
| BPMN original | [`../processes/bpmn.md`](../processes/bpmn.md) | Mermaid flow diagrams |
| As-is / to-be original | [`../processes/as-is-to-be.md`](../processes/as-is-to-be.md) | State comparison summary |
| Exception FSM original | [`../processes/exception-state-machine.md`](../processes/exception-state-machine.md) | State transition description |
| Implementation playbook | [`../implementation/playbook/`](../implementation/playbook/) | Chapter-by-chapter procedures |
| Domain types (authoritative) | `src/features/hospitality/foodops/domain/types.ts` | TypeScript entity definitions |

---

## 6. Limitations

- Process models describe the reference implementation and proposed production target. They are not verified production workflows.
- As-is state characterization is qualitative and based on operational immersion, not instrumented process mining.
- BPMN diagrams use Mermaid flowchart notation for portability; they are not formally validated against BPMN 2.0 schema.
- Exception lifecycle is implemented in the reference prototype; production implementation on Power Automate is `Pending`.

---

*Document FOPS-DOC-010. Governance: GOV-004, GOV-006, GOV-008, GOV-011.*
