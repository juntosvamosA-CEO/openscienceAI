# Implementation Matrix — W01–W12

| Module | Code entry | Playbook | Tests | E2E touch | Evidence IDs |
|--------|------------|----------|-------|-----------|--------------|
| W01 | controlRoom.ts | ch.01 | acceptance | yes | EVID-WH-011 |
| W02 | warehouseModel.ts | ch.02 | acceptance | yes | EVID-WH-011 |
| W03 | storageIntel.ts | ch.03 | acceptance | partial | EVID-WH-011 |
| W04 | dynamicSlotting.ts | ch.04 | invariants | yes | EVID-WH-004, 011 |
| W05 | pickingAnalysis.ts | ch.05 | acceptance | partial | EVID-WH-011 |
| W06 | productivity.ts | ch.06 | acceptance + unit | partial | EVID-WH-008, 011 |
| W07 | exceptions.ts | ch.07 | acceptance | partial | EVID-WH-011 |
| W08 | simulation.ts | ch.08 | invariants | yes | EVID-WH-005, 011 |
| W09 | capacityForecast.ts | ch.09 | acceptance | partial | EVID-WH-011 |
| W10 | businessIntel.ts | ch.10 | acceptance | partial | EVID-WH-010, 011 |
| W11 | knowledge.ts | ch.11 | invariants | partial | EVID-WH-012, 011 |
| W12 | governance.ts | ch.12 | invariants | yes | EVID-WH-006, 011 |

---

## Documentation artifacts

| Artifact | Status |
|----------|--------|
| research/* | Complete |
| project-management/* | Complete |
| processes/* | Complete |
| architecture/* | Complete |
| validation/* | Complete |
| exports/* | Complete |
| presentation/* | Complete |

---

## Gaps → backlog

| Gap | Module impact |
|-----|---------------|
| GAP-WH-001 | W08 calibration |
| GAP-WH-002 | W05 depth |
| GAP-WH-003 | W06, W12 production |