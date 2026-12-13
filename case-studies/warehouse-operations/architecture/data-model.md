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