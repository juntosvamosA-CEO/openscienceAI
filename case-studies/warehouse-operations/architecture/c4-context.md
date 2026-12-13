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