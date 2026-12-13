# Acceptance Matrix

Distinguishes layers of readiness (per EVID-WH-010, EVID-WH-011).

| Capability | Documentation | Domain logic | UI / workbench | Automated verification | Production readiness |
|------------|---------------|--------------|----------------|------------------------|----------------------|
| Field blueprint & evidence | **Met** | n/a | n/a | Manual review | n/a |
| W01 Control Room | Met | Met | Met | Vitest + E2E | Pending |
| W02 Warehouse Model | Met | Met | Met | Vitest | Pending |
| W03 Storage Intel | Met | Met | Met | Vitest | Pending |
| W04 Slotting | Met | Met | Met | Vitest invariants | Pending |
| W05 Picking | Met | Met | Met | Vitest | Pending |
| W06 Productivity | Met | Met | Met | Vitest | **Blocked** (DPIA) |
| W07 Exceptions | Met | Met | Met | Vitest | Pending |
| W08 Simulation | Met | Met | Met | Vitest | Synthetic only |
| W09 Forecast | Met | Met | Met | Vitest | Pending calibration |
| W10 Sensitivity | Met | Met | Met | Vitest | Illustrative only |
| W11 Knowledge | Met | Met | Met | Vitest | Corpus governance Pending |
| W12 Governance | Met | Met | Met | Vitest | L4/L5 blocked |
| Live WMS integration | Met (proposed) | n/a | n/a | n/a | **Not started** |
| Measured ROI / pilot outcomes | Met (disclaimer) | n/a | n/a | n/a | **Not verified** |

**Legend:** Met = satisfied in portfolio scope · Pending = requires external authorization.