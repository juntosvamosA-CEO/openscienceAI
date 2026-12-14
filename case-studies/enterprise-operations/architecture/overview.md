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