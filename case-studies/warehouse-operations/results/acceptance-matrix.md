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
| W08 Simulation (paired CRN) | Met (protocol) | Met | Met | Vitest phase81 + E2E | Synthetic only |
| W09 Forecast | Met | Met | Met | Vitest | Pending calibration |
| W10 Sensitivity | Met | Met | Met | Vitest | Illustrative only |
| W11 Knowledge | Met | Met | Met | Vitest | Corpus governance Pending |
| W12 Governance (bound L3) | Met | Met | Met | Vitest phase81 + E2E | L4/L5 blocked |
| Physical fit / compartments | Met | Met | Met | Vitest phase81/82 | Not full 3D packing |
| Transactional inventory | Met | Met | Met | Vitest phase81/82 | Pending multi-writer store |
| Manual vs L3 recommendation modes | Met | Met | Met | Vitest phase82 + E2E | Production RBAC Pending |
| Snapshot import security | Met | Met | Met | Vitest phase82 | Multi-writer store Pending |
| Hypothesis-aligned H1/H2/H3 pairs | Met (protocol) | Met | Met | Vitest phase82 + E2E | Synthetic only |

**Phase 8.2 status:** Reference laboratory accepted for portfolio integration. **Not** a validated real-world warehouse deployment.
| Live WMS integration | Met (proposed) | n/a | n/a | n/a | **Not started** |
| Measured ROI / pilot outcomes | Met (disclaimer) | n/a | n/a | n/a | **Not verified** |

**Legend:** Met = satisfied in portfolio scope · Pending = requires external authorization.