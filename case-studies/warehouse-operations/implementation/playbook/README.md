# Implementation Playbook — W01–W12

**Audience:** Engineers and operations researchers reproducing the synthetic laboratory.  
**Not:** A certified integration guide for any specific WMS vendor.

| Chapter | Module | Primary code |
|---------|--------|--------------|
| [01](chapter-01.md) | W01 Control Room | `application/controlRoom.ts` |
| [02](chapter-02.md) | W02 Warehouse Model | `application/warehouseModel.ts` |
| [03](chapter-03.md) | W03 Storage Intelligence | `application/storageIntel.ts` |
| [04](chapter-04.md) | W04 Dynamic Slotting | `application/dynamicSlotting.ts` |
| [05](chapter-05.md) | W05 Picking Analysis | `application/pickingAnalysis.ts` |
| [06](chapter-06.md) | W06 Productivity | `application/productivity.ts` |
| [07](chapter-07.md) | W07 Exceptions | `application/exceptions.ts` |
| [08](chapter-08.md) | W08 Simulation | `application/simulation.ts` |
| [09](chapter-09.md) | W09 Capacity Forecast | `application/capacityForecast.ts` |
| [10](chapter-10.md) | W10 BI / Sensitivity | `application/businessIntel.ts` |
| [11](chapter-11.md) | W11 Knowledge | `application/knowledge.ts` |
| [12](chapter-12.md) | W12 Governance | `application/governance.ts` |

## Conventions

- Deterministic seed default documented in `fixtures/seedState.ts`.  
- Financial outputs always labeled illustrative.  
- Autonomy requests above L3 must fail closed.

## Verification

```bash
npm test -- tests/features/warehouse
```

Traceability: [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md).