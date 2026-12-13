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

## Core aggregates

| Aggregate | Key fields | Notes |
|-----------|------------|-------|
| StorageLocation | dimensions max, occupied volume/units, restrictions, congestionScore | Volume ≠ fit |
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