# Data Dictionary — Synthetic Warehouse

**Types:** `src/features/warehouse/domain/types.ts` · **Seed:** `fixtures/seedState.ts`

---

## Enumerations

| Type | Values | Use |
|------|--------|-----|
| `WarehouseRole` | operator, team_leader, problem_solver, control_room, ops_manager, platform_admin, viewer | RBAC simulation |
| `AutonomyLevel` | L0–L5 | Governance cap L3 in reference |
| `StorageRestriction` | none, fragile, hazmat_proxy, oversized, high_velocity | Slotting hard rules |
| `LocationStatus` | available, blocked, maintenance, reserved | Feasibility filter |
| `TaskKind` | stow, pick | Workload |
| `TaskStatus` | queued, active, completed, failed, cancelled | Lifecycle |
| `ExceptionState` | open … escalated | W07 |

---

## Entities

| Entity | Key attributes | Units / notes |
|--------|----------------|---------------|
| `DimensionsMm` | lengthMm, widthMm, heightMm | millimeters |
| `StorageLocation` | capacityVolumeCm3, occupiedVolumeCm3, max*Mm, congestionScore | cm³; score 0–100 |
| `Product` | sku, unitVolumeCm3, expectedPickFrequency | synthetic demand |
| `WorkerTask` | kind, status, productId, location hints | ties to simulation |
| `OperationalException` | severity, state, history[] | audit trail |
| `ExperimentArmResult` | arm A_manual…D_combined, meanSearchSec, failedAttempts | W08 |
| `WarehouseSnapshot` | full graph + tasks + experiments | export JSON |

---

## Metrics (portfolio definitions)

| Code | Name | Formula (synthetic) |
|------|------|---------------------|
| SDS | Search duration per stow | Sum search + travel components per completed stow |
| FLA | Failed location attempts | Hard failures before successful stow |
| CAPV | Context-adjusted productivity variance | observed − expected (W06) |

See portfolio `caseStudiesData.ts` metricDefinitions for limitations.

---

## Privacy

- Operator identifiers: synthetic opaque strings only.  
- No PII fields in snapshot schema.

Manifest: [`module-manifest.json`](module-manifest.json).