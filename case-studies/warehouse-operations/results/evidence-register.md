# Evidence Register (Index)

**Single source of truth for claim text:** [`evidence.json`](evidence.json)

Do not duplicate claim prose in other files; reference by ID.

---

## Records

| ID | Category | Summary |
|----|----------|---------|
| EVID-WH-001 | Directly Observed | Stow search vs scanner-guided pick asymmetry |
| EVID-WH-002 | User-Reported | Trainer-reported pick/stow target difficulty (exact rates withheld publicly) |
| EVID-WH-003 | Inferred | Automation ≠ uniform decision automation |
| EVID-WH-004 | Tested | Constrained slotting hard-feasibility |
| EVID-WH-005 | Tested | Simulation arms A–D deterministic compare |
| EVID-WH-006 | Tested | Autonomy L0–L3 demo; L4–L5 blocked |
| EVID-WH-007 | Tested | Inventory conservation |
| EVID-WH-008 | Implemented in Prototype | W06 context productivity + disclaimers |
| EVID-WH-009 | Proposed | No internal WMS access claimed |
| EVID-WH-010 | Not Verified | No ROI / pilot outcomes / management approval |
| EVID-WH-011 | Implemented in Prototype | W01–W12 module operability |
| EVID-WH-012 | Tested | W11 approved-doc retrieval |

---

## Gaps

| ID | Priority | Description |
|----|----------|-------------|
| GAP-WH-001 | P1 | Real-zone search time baseline |
| GAP-WH-002 | P2 | Production pick routing reconstruction |
| GAP-WH-003 | P1 | Legal/DPIA before worker-data processing |

---

## Maintenance

On claim changes: edit `evidence.json` only, then update acceptance-matrix if verification status shifts. GOV-001 CHANGELOG entry at repo root when publishing.