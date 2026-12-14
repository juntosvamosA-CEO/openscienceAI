# Scientific Evidence Audit — Phase 11 / 11.1

**Phase 11:** Index integrity + recommendations.  
**Phase 11.1:** Authorized claim qualifications and recorded reclassifications (see [11-evidence-reclassification-log.md](11-evidence-reclassification-log.md)).

---

## Inventory

| Register | Claims |
|----------|--------|
| Hospitality | 9 |
| FoodOps | **12** (was 11; +FOPS-012) |
| Warehouse | 16 |
| Enterprise | 19 |
| Digital Business Hub | 12 |
| Portfolio governance | 5 |
| **Total** | **73** |

Canonical validation: `tests/evidence/evidence-schema.test.ts` + catalog loaders.

---

## Taxonomy alignment (GOV-005)

| Source | Model |
|--------|-------|
| `src/types/evidence.ts` | Nine-tier NASA-aligned enum |
| AGENTS.md / GOV-005 (Phase 11.1) | Aligned to nine-tier + `testedInCi` authority |
| Master index v2.3 | Includes FOPS-012; Pending = prose only |

---

## Phase 11.1 resolutions

| Finding | Status | Action |
|---------|--------|--------|
| P1-EVID-001 / FOPS-009 | **RESOLVED** | Claim narrowed to F03–F12 Playwright coverage |
| FOPS-006 blend | **RESOLVED** | Immersion remains Directly Observed; interest → FOPS-012 User-Reported |
| HOSP-009 breadth | **RESOLVED** | Scoped to hospitality synthetic scanner |
| AUD-11-005 taxonomy | **RESOLVED** | WH-008/011, EO-008/018 → Tested where CI asserts claim |
| P2-NARR-001 immutable audit | **RESOLVED** | Narratives + WH-013/EO-009 qualified to simulated semantics |

---

## Epistemic strengths

- Strong anti-claims: WH-010, EO-010, HUB-010.
- Hub User-Reported reclassifications (Phase 10.1) retained.
- Portfolio GOV evidence tied to runnable commands.
- Immersion vs stakeholder interest now separated for FoodOps.

## Residual notes

- HOSP-001 remains qualitative Directly Observed without retained field notes (GAP-002) — acceptable with cross-link.
- Full-repo privacy scanning beyond hospitality fixtures remains a future enhancement (not claimed).
