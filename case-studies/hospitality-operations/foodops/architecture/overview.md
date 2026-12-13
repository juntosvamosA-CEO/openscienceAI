# Architecture Overview — FoodOps 365

> **Document ID:** FOPS-ARCH-001 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference architecture documentation.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Architecture Principle

FoodOps follows a dual-track architecture: a **local reference prototype** that proves domain logic correctness, and a **proposed Microsoft Power Platform target** for production deployment. Both tracks implement the same domain model and business rules; they differ in infrastructure, persistence, security, and integration.

The core architectural principle is **systems-of-record preservation**: PMS, POS, and accounting systems remain authoritative. FoodOps reads from these systems (via adapters or events) and provides structured recording, exception management, and analytics — it does not replace or write back to upstream systems.

---

## 2. Reference vs. Proposed Microsoft Target

| Concern | Proposed Enterprise Target | Local Reference Prototype |
|---------|---------------------------|--------------------------|
| **Transaction store** | Microsoft Dataverse (SQL-backed, transactional) | Versioned JSON snapshot / in-memory state (localStorage) |
| **Application layer** | Canvas apps + model-driven apps (Power Apps) | React FoodOpsWorkbench (TypeScript/Vite) |
| **Workflow orchestration** | Power Automate cloud flows (FL-01 through FL-10) | Domain command orchestration + outbox pattern |
| **PMS/POS integration** | Authorized connectors (vendor-specific) | Synthetic adapters returning deterministic test data |
| **Invoice processing** | Optional AI Builder OCR + manual entry | Simulated confidence fields on manual entry |
| **Notifications** | Teams adaptive cards, Outlook emails | Outbox with simulated channels |
| **Authentication** | Entra ID (Azure AD) with MFA | None (local browser application) |
| **Authorization** | Dataverse security roles per module | Simulated role enum (UI convenience, not security) |
| **Audit trail** | Dataverse native auditing + custom audit fields | In-memory `auditTrail` array with timestamps |
| **Deployment** | Dev → Test → Production ALM | Local `npm run dev` |

**Key distinction:** The reference prototype validates domain logic correctness and UI operability. It does **not** validate production infrastructure concerns (authentication, authorization, concurrency, network reliability, data volumes). See ADR-0008 for the mapping strategy rationale.

---

## 3. Six-Layer Architecture Alignment

FoodOps operates within the parent hospitality case study's six-layer architecture:

| Layer | Description | FoodOps Implementation |
|-------|------------|----------------------|
| 6 — Governed AI Assistance | Read-only AI for briefings, explanations (human-in-the-loop) | Proposed — not implemented in reference |
| 5 — Business Intelligence | Formula-based KPIs, analytics dashboards | F12 analytics with honest availability (`EVID-FOPS-010`) |
| 4 — Workflow Automation | Deterministic rules, exception lifecycle, approval workflows | F01–F14 domain commands + exception FSM |
| 3 — Governed Data | Typed entities, audit trail, lineage, evidence register | TypeScript domain types, evidence.json, audit array |
| 2 — Integration | REST webhooks, schema normalization, idempotency | Synthetic adapters (production: connectors — Pending) |
| 1 — Systems of Record | PMS, POS, card terminals | External — untouched by FoodOps |

---

## 4. Domain Command Architecture

All state changes in FoodOps pass through typed domain commands. This architecture provides:

- **Atomicity:** Commands either succeed completely or fail completely (no partial writes). Demonstrated by `EVID-FOPS-001`.
- **Idempotency:** Duplicate command execution (same key) is detected and handled. Demonstrated by `EVID-FOPS-007`.
- **Invariant enforcement:** Pre-conditions are checked before state mutation (quantity guards, outstanding limits, authorization checks). Demonstrated by `EVID-FOPS-007`.
- **Audit trail:** Every command records an audit entry with timestamp, actor, action, and affected entities.

```
Command Request → Validation (invariants, guards) → State Mutation → Audit Entry → Outbox Notification
                                                                                      ↓
                                                                              (failure does not
                                                                               affect domain state)
```

---

## 5. Persistence Architecture

### 5.1 Reference Prototype

The reference prototype persists state to localStorage as JSON snapshots:

- **Save:** Serializes the complete `FoodOpsState` object to a JSON string with version metadata.
- **Load:** Deserializes and validates the snapshot schema; rejects invalid imports (`WF10`).
- **Limitation:** Single-writer; no concurrent access; no transaction isolation; maximum ~5 MB storage.

### 5.2 Proposed Production

Dataverse provides:

- SQL-backed transactional storage with row-level security.
- `ExecuteTransaction` for multi-entity atomic commits.
- Built-in audit logging and change tracking.
- Multi-user concurrent access with optimistic concurrency.

The transition from reference to production requires implementing the same domain command logic within Power Automate flows that execute against Dataverse tables. The domain invariants (tested in reference) must be re-verified on the production platform.

---

## 6. Integration Architecture

### 6.1 Inbound (Events Into FoodOps)

| Source | Integration Pattern | Reference | Production (Pending) |
|--------|-------------------|-----------|---------------------|
| PMS | Scheduled pull or webhook push | Synthetic adapter | PMS vendor API or middleware |
| POS | Near-real-time webhook | Synthetic adapter | POS vendor webhook + HMAC |
| Supplier documents | Manual upload + optional OCR | Simulated confidence | AI Builder OCR + manual fallback |

### 6.2 Outbound (Notifications From FoodOps)

| Destination | Integration Pattern | Reference | Production (Pending) |
|-------------|-------------------|-----------|---------------------|
| Operations team | Exception alerts | Outbox (simulated) | Teams adaptive cards |
| Finance | Invoice approval notifications | Outbox (simulated) | Outlook email / Teams |
| Accounting system | Approved invoice handoff | Not implemented | API export or file transfer |

### 6.3 Outbox Pattern

Notifications use the outbox pattern to isolate notification delivery from domain state:

1. Domain command commits state changes.
2. Outbox entry created for each notification.
3. Notification dispatcher processes outbox entries.
4. Dispatcher failure does not affect domain state (`EVID-FOPS-005`).
5. Retry affects outbox delivery status only.

---

## 7. Architecture Decision References

| ADR | Decision | Relevance |
|-----|---------|-----------|
| ADR-0001 | Integer-cent arithmetic for all monetary amounts | Financial calculation accuracy |
| ADR-0002 | Seedable PRNG (Seed = 42) for deterministic data | Reproducibility |
| ADR-0003 | Human-in-the-loop gate for financial state changes | Governance |
| ADR-0008 | Reference-to-Microsoft mapping strategy | Architecture alignment |

---

## 8. Limitations

- The reference architecture validates domain logic, not production infrastructure.
- Role simulation is a UI convenience — it does not enforce security boundaries.
- localStorage persistence has no transaction isolation, no concurrent access, and limited storage capacity.
- All integrations are synthetic — production connectors require vendor engagement.

---

*Document FOPS-ARCH-001. Governance: GOV-004, GOV-006, GOV-010.*
