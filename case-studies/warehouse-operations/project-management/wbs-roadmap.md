# WBS & Implementation Roadmap (Phases 0–7)

| Phase | WBS ID | Work package | Tag | Module | Status |
|-------|--------|--------------|-----|--------|--------|
| **0** | 0.1 | Charter, anonymization, evidence taxonomy | H+M | — | Done |
| | 0.2 | Field blueprint 18 sections | H | — | Done |
| | 0.3 | Observation agenda | N | — | Done |
| **1** | 1.1 | Domain types, geometry, constraints | N | W02 | Done |
| | 1.2 | Inventory conservation invariants | N | domain | Tested |
| | 1.3 | Seeded synthetic facility | N | W02 | Done |
| **2** | 2.1 | Zone occupancy summaries | N | W03 | Done |
| | 2.2 | Constrained slotting rank | N | W04 | Tested |
| | 2.3 | Storage maturity L0–L4 doc | N | §6 blueprint | Done |
| **3** | 3.1 | Control room snapshot KPIs | N | W01 | Done |
| | 3.2 | Exception lifecycle | N | W07 | Tested |
| **4** | 4.1 | Productivity context model | N | W06 | Implemented |
| | 4.2 | Picking diagnostics framing | N | W05 | Done |
| **5** | 5.1 | Simulation arms A–D | N | W08 | Tested |
| | 5.2 | Capacity forecast assumptions | N | W09 | Done |
| | 5.3 | Sensitivity scenarios | N | W10 | Done |
| **6** | 6.1 | Knowledge assistant corpus | N | W11 | Tested |
| | 6.2 | Governance & autonomy cap | M+N | W12 | Tested |
| | 6.3 | Playbook + validation docs | M | — | Done |
| **7** | 7.1 | Authorized baseline measurement | M | — | **Pending** |
| | 7.2 | Shadow-mode pilot | N | — | **Pending** |
| | 7.3 | Production integration design | N | — | **Pending** |

---

## Milestone timeline (portfolio actuals)

| Milestone | Target | Actual |
|-----------|--------|--------|
| M0 — Documentation skeleton | Q4 2026 | Complete |
| M1 — Vitest warehouse suite green | Q4 2026 | Complete |
| M2 — E2E workbench | Q4 2026 | Per CI |
| M3 — Pilot ready | TBD | Blocked on sponsor |

---

## Dependencies

```mermaid
flowchart LR
  P0[Phase 0 docs] --> P1[Model]
  P1 --> P2[Storage]
  P2 --> P3[Control/Exception]
  P3 --> P4[Productivity/Pick]
  P4 --> P5[Sim/Forecast/BI]
  P5 --> P6[Governance]
  P6 --> P7[Field pilot]
```

---

## Requirements trace

[`requirements-traceability.md`](requirements-traceability.md)