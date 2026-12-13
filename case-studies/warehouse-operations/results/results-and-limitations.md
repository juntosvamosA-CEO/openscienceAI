# Results and Limitations

## What the portfolio demonstrates (verified)

| Result | Classification | Artifact |
|--------|----------------|----------|
| Hard-constraint slotting invariants | Tested | Vitest EVID-WH-004 |
| Inventory conservation across mutations | Tested | EVID-WH-007 |
| Deterministic simulation arms A–D | Tested | EVID-WH-005 |
| Autonomy L0–L3 with L4/L5 blocked | Tested | EVID-WH-006 |
| Local knowledge retrieval w/ attribution | Tested | EVID-WH-012 |
| W01–W12 operable workbench | Implemented in Prototype | EVID-WH-011 |

## What immersion established (field)

| Insight | Classification |
|---------|----------------|
| Stow search vs scanner-guided pick asymmetry | Directly Observed |
| Trainer-reported pick/stow target difficulty (rates withheld) | User-Reported |
| Control-room coordination centrality | Directly Observed (qualitative) |

## Limitations (explicit)

1. **No live WMS/WES/WCS access** — routing and slotting rules in production unknown (EVID-WH-009).  
2. **Synthetic timing** — SDS/FLA deltas are not measured warehouse improvements.  
3. **No pilot execution** — gates are illustrative.  
4. **No ROI** — sensitivity scenarios are structural only (EVID-WH-010).  
5. **Worker analytics** — production use requires DPIA and purpose limitation (GAP-WH-003).  
6. **Pick optimization** — intentionally deferred pending diagnosis.  
7. **Facility layout** — synthetic seed does not map to any real building.

## Future work

- Authorized baseline per [`../research/observation-agenda.md`](../research/observation-agenda.md).  
- Event fabric integration design (Layer B proposed).  
- Recalibrate simulation after aggregated field stats (if shareable).

## Open science alignment

Problem → evidence → hypotheses → architecture → prototype → validation → **limitations** (this document) → future work.