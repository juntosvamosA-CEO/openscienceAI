# Research Hypotheses — Warehouse Operations

**Methodology:** Each hypothesis tagged (H) immersion-derived, (M) standard practice, (N) analytical proposal.  
**Status key:** Supported (synthetic/docs), Pending field validation, Rejected (none yet).

| ID | Hypothesis | Tag | Status | Module / evidence |
|----|------------|-----|--------|-------------------|
| H-WH-01 | Stow operators expend measurable time searching feasible locations when the system does not direct a specific free bin. | H | Pending (GAP-WH-001) | W08 arm A vs B |
| H-WH-02 | Picking tasks are predominantly scanner-guided sequential directives. | H | Supported (observation) | EVID-WH-001 |
| H-WH-03 | Search waste increases with occupancy and decreases with aisle-level visibility. | N | Supported (synthetic) | W08, EVID-WH-005 |
| H-WH-04 | Hard-constraint slotting reduces failed location attempts versus volume-only heuristics. | N | Tested | EVID-WH-004 |
| H-WH-05 | Ranked recommendations (L2/L3) reduce mean search duration under equal workload seeds. | N | Tested (synthetic) | W08 arms C/D |
| H-WH-06 | Trainer-reported pick/stow targets omit occupancy and exception context. | H | Partial (reported only) | EVID-WH-002, W06 |
| H-WH-07 | Context-adjusted models reduce false “underperformer” flags in synthetic cohorts. | N | Implemented | EVID-WH-008 |
| H-WH-08 | Pick-path re-optimization is secondary until stow-side slot churn is bounded. | M+N | Proposed | W05, field blueprint §7 |
| H-WH-09 | Control-room-first AI reduces time-to-diagnosis for zone congestion. | N | Pending | W01, observation |
| H-WH-10 | Autonomy above L3 introduces unacceptable safety/accountability risk without new gates. | M | Supported (design) | W12, EVID-WH-006 |
| H-WH-11 | Keyword SOP retrieval improves mean-time-to-answer without external LLM dependency. | N | Tested | EVID-WH-012 |
| H-WH-12 | No internal WMS connector is required to validate **domain** invariants in prototype. | M | Supported | EVID-WH-009 |

## Falsification criteria (selected)

| ID | Would falsify if… |
|----|-------------------|
| H-WH-01 | Authorized time study shows negligible search fraction in representative zones |
| H-WH-03 | Visibility does not shift synthetic SDS/FLA under controlled seeds |
| H-WH-06 | Management provides tenure/zone-adjusted targets matching measured distributions |

## Link to DMAIC

See [`dmaic-plan.md`](dmaic-plan.md) — Define/Measure phases anchor H-WH-01 and H-WH-06.