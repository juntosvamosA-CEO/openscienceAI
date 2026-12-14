# Evidence Register (Human Index) — Warehouse Operations

**SSOT for claim text:** [`evidence.json`](evidence.json) — edit claims there only. Human index categories must match JSON.

| ID | Category | Summary |
|----|----------|---------|
| EVID-WH-001 | Directly Observed | During August 2026 operational immersion in a highly automated European … |
| EVID-WH-002 | User-Reported | Trainers reportedly stated that required pick and stow productivity targ… |
| EVID-WH-003 | Inferred | High facility automation does not imply uniform decision automation at e… |
| EVID-WH-004 | Tested | Constrained slotting ranks only hard-feasible locations using physical f… |
| EVID-WH-005 | Tested | Paired CRN synthetic experiments compare manual search, visibility, rank… |
| EVID-WH-006 | Tested | Reference implementation demonstrates autonomy L0–L3 on synthetic data; … |
| EVID-WH-007 | Tested | Inventory conservation holds across synthetic stow and pick mutations; l… |
| EVID-WH-008 | Implemented in Prototype | Context-adjusted productivity analysis is designed for process diagnosis… |
| EVID-WH-009 | Proposed | No access to internal WMS/WES/WCS data models, contractual KPIs or netwo… |
| EVID-WH-010 | Not Verified | Pilot productivity improvement percentages, formal management approval a… |
| EVID-WH-011 | Implemented in Prototype | W01–W12 modules are operable in the warehouse workbench with domain logi… |
| EVID-WH-012 | Tested | Knowledge assistant retrieves only approved synthetic SOPs with source a… |
| EVID-WH-013 | Tested | L3 approvals bind an immutable operation descriptor and are consumed onc… |
| EVID-WH-014 | Tested | Discrete contiguous-compartment placement rejects spatial fragmentation;… |
| EVID-WH-015 | Tested | Stow/pick commands enforce positive safe-integer quantities, container s… |
| EVID-WH-016 | Tested | Simulation successful stows use the same contiguous-compartment applySto… |

## Gaps

| ID | Priority | Description |
|----|----------|-------------|
| GAP-WH-001 | P1 | Authorized baseline measurement of search time and failed lo… |
| GAP-WH-002 | P2 | Reconstruction of production picking routing objectives with… |
| GAP-WH-003 | P1 | Legal/DPIA and employment-context review before any worker-d… |

## Maintenance

On claim changes: edit `evidence.json` only, then refresh this index. Extend `tests/evidence/evidence-schema.test.ts` index parity checks when adding IDs.
