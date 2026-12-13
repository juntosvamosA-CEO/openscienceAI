# C4 Context — FoodOps 365

> **Document ID:** FOPS-ARCH-002 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference architecture diagram — Mermaid process flow, not formally validated C4/BPMN.

---

## 1. System Context Diagram

The C4 Context diagram shows FoodOps as the system under design, surrounded by its actors (users) and external systems. Dashed lines indicate proposed production mappings that are not yet implemented.

```mermaid
flowchart LR
    subgraph Actors
        Crew[F&B Crew / Kitchen]
        Proc[Procurement Officer]
        Mgr[Operations Manager]
        Fin[Finance / AP]
    end

    subgraph FoodOps Reference App
        FO[FoodOps Workbench<br/>F01–F14 Modules]
    end

    subgraph External Systems - Synthetic Adapters
        PMS[PMS<br/>Cover Aggregates]
        POS[POS<br/>Sales/Cancels]
        DOC[Document Store<br/>Supplier Invoices]
        OUT[Notification Channels<br/>Outbox Simulated]
    end

    subgraph Proposed Production Target
        M365[Microsoft 365 /<br/>Power Platform]
        DV[Dataverse]
        PA[Power Automate<br/>FL-01–FL-10]
        ENTRA[Entra ID]
    end

    Crew --> FO
    Proc --> FO
    Mgr --> FO
    Fin --> FO

    FO --> PMS
    FO --> POS
    FO --> DOC
    FO --> OUT

    FO -. proposed mapping .-> M365
    M365 -. transaction store .-> DV
    M365 -. orchestration .-> PA
    M365 -. authentication .-> ENTRA
```

## 2. Actor Descriptions

| Actor | Role in FoodOps | Modules Used |
|-------|----------------|-------------|
| **F&B Crew / Kitchen** | Records waste, checks breakfast suggestions, acknowledges exceptions | F07, F10, F11 |
| **Procurement Officer** | Creates purchase orders, manages supplier relationships, posts goods receipts | F02, F03, F04 |
| **Operations Manager** | Approves counts, reviews analytics, manages exceptions, oversees governance | F01, F06, F11, F12, F14 |
| **Finance / AP** | Reviews three-way matches, approves staged invoices | F09, F14 |

## 3. External System Boundaries

| System | Data Flow Direction | Data Exchanged | Reference | Production (Pending) |
|--------|-------------------|---------------|-----------|---------------------|
| PMS | Inbound → FoodOps | Cover aggregates (counts by type, stay dates, cancellation status) | Synthetic adapter | PMS vendor API or webhook |
| POS | Inbound → FoodOps | Sale events (items, quantities, timestamps, cancel links) | Synthetic adapter | POS vendor webhook + HMAC |
| Document Store | Inbound → FoodOps | Supplier invoice images, delivery notes | Simulated | AI Builder OCR + blob storage |
| Notification Channels | Outbound ← FoodOps | Exception alerts, approval requests | Outbox (simulated) | Teams cards, Outlook emails |
| Accounting System | Outbound ← FoodOps | Approved invoice records (payment-ready) | Not implemented | API export (Pending) |

## 4. Trust Boundaries

```mermaid
flowchart TD
    subgraph TrustBoundary1 [FoodOps Domain - Trusted]
        CMD[Domain Commands]
        STATE[State Store]
        AUDIT[Audit Trail]
        ANALYTICS[Analytics Engine]
    end

    subgraph TrustBoundary2 [Integration Layer - Validated]
        ADAPT[Adapters / Connectors]
        VALID[Input Validation]
        IDEM[Idempotency Check]
    end

    subgraph TrustBoundary3 [External - Untrusted]
        EXT[PMS / POS / Suppliers]
    end

    EXT -->|raw events| ADAPT
    ADAPT -->|validated payload| VALID
    VALID -->|deduplicated| IDEM
    IDEM -->|clean command| CMD
    CMD --> STATE
    CMD --> AUDIT
    STATE --> ANALYTICS
```

**Trust boundary notes:**
- External systems (PMS, POS, suppliers) are untrusted — all inputs are validated and deduplicated before reaching domain commands.
- The integration layer enforces schema validation, idempotency checks, and (in production) HMAC signature verification.
- Domain commands enforce business invariants as a final guard before state mutation.

## 5. Limitations

- This is a Mermaid flowchart representation, not a formally validated C4 model using structurizr or similar tooling.
- Actor roles are anonymized — no real names or organizational positions.
- Production integration flows are proposed — actual data flow paths depend on vendor API capabilities.

---

*Document FOPS-ARCH-002. Governance: GOV-006, GOV-008.*
