# Scientific Evidence Audit — Phase 11

**Constraint honored:** No silent reclassification of canonical `evidence.json`. Corrections below are **documentation/index** fixes or **recorded recommendations**.

---

## Inventory

| Register | Claims |
|----------|--------|
| Hospitality | 9 |
| FoodOps | 11 |
| Warehouse | 16 |
| Enterprise | 19 |
| Digital Business Hub | 12 |
| Portfolio governance | 5 |
| **Total** | **72** |

Canonical validation: `tests/evidence/evidence-schema.test.ts` + catalog loaders — green at audit time (`npm test` 199 passed).

---

## Taxonomy alignment (GOV-005)

| Source | Model |
|--------|-------|
| AGENTS.md / older GOV prose | Shorter set including “Pending” |
| `src/types/evidence.ts` | Nine-tier NASA-aligned enum (includes User-Reported, Inferred, Measured, Not Verified) |
| Master index (v2.2, this branch) | Updated to document nine-tier + `testedInCi` note |

Gaps often use “Pending” in prose; JSON uses **Not Verified** for anti-claims.

---

## Findings

### Corrected on this branch (indexes only)

| ID | Was | Correction |
|----|-----|------------|
| AUD-11-001 | Master evidence index omitted WH + EO | Added warehouse + enterprise ID ranges |
| AUD-11-002 | Enterprise human index stale (wrong categories; EO-013–019 missing; wrong GAP-EO-002) | Regenerated from JSON |
| AUD-11-003 | Warehouse human index stopped at WH-012 | Regenerated through WH-016 |

### Recorded recommendations (JSON unchanged)

| ID | Sev | Issue | Recommended owner action |
|----|-----|-------|--------------------------|
| AUD-11-005 | P1 | `Implemented in Prototype` + `testedInCi: true` for some WH/EO claims | Clarify taxonomy rule; optionally reclassify after explicit decision |
| FOPS-009 | P2 | “F01–F14 operable” as Tested; E2E covers F03–F12 | Qualify claim or extend tests |
| FOPS-006 | P2 | Directly Observed blends owner-reported interest | Split / reclassify after confirmation |
| HOSP-009 | P2 | “Public demonstrator” broader than hospitality-only privacy test | Narrow claim or broaden scanner |
| HOSP-001 | P2 | Observed without retained field notes (GAP-002) | Keep cross-link visible |
| Narrative | P2 | “Immutable audit” prose vs client-side tested semantics | Qualify WH/EO security narratives |

---

## Epistemic strengths

- Strong anti-claims: WH-010, EO-010, HUB-010.
- Hub User-Reported reclassifications (Phase 10.1) retained.
- Portfolio GOV evidence tied to runnable commands.

## Epistemic risks for publication

Human indexes were the highest integrity defect for readers treating Markdown as truth — **addressed** for WH/EO/master. Residual claim-breadth inflation is **P1/P2**, not silent JSON mutation.
