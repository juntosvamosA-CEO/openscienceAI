# Evidence Reclassification Log — Phase 11.1

**Change reference:** GOV-CHG-022  
**Constraint:** Every meaningful classification or claim-breadth change is recorded with rationale. No fabricated empirical results.

---

## Taxonomy alignment

| Artifact | Change |
|----------|--------|
| `AGENTS.md` §3 | Evidence accuracy now references nine-tier schema + `testedInCi` authority |
| `docs/governance/governance-framework.md` GOV-005 | Expanded to nine-tier definitions; `Pending` clarified as prose-only; JSON uses `Not Verified` / gap IDs |
| `docs/governance/evidence-register.md` | Version 2.3; FoodOps IDs through `EVID-FOPS-012` |

---

## Canonical JSON changes

| ID | Field | Before | After | Rationale |
|----|-------|--------|-------|-----------|
| EVID-FOPS-006 | claim / context | Immersion **and** owner-reported interest blended | Immersion only (Directly Observed) | Separate Directly Observed facts from stakeholder interest |
| EVID-FOPS-012 | **new** | — | User-Reported stakeholder interest (Oct 2026) | Explicit epistemic split from FOPS-006 |
| EVID-FOPS-009 | claim | F01–F14 operable / form E2E implied | Playwright WF01–WF11 covers F03–F12; F01/F02/F13/F14 workbench presence only | Match actual E2E coverage |
| EVID-HOSP-009 | claim / context | “Public demonstrator fixtures” | Hospitality synthetic datasets scanned by `privacy-audit.test.ts` | Narrow to actual scanner scope |
| EVID-WH-008 | category | Implemented in Prototype | Tested | `testedInCi: true` with unit assertions on disclaimer |
| EVID-WH-011 | category + claim | Implemented; “W01–W12 operable” | Tested; qualified to tested E2E paths | Remove breadth inflation |
| EVID-WH-013 | claim | “immutable operation descriptor” / implied storage | Frozen descriptor + simulated client-side audit (not WORM) | Accurate audit semantics |
| EVID-EO-008 | category + claim | Implemented; E01–E16 operable | Tested; qualified to Playwright paths | Remove breadth inflation |
| EVID-EO-009 | claim | “audit receipts” | Simulated in-memory receipts; not WORM | Accurate audit semantics |
| EVID-EO-018 | category | Implemented in Prototype | Tested | Disclaimer strings asserted in CI |

---

## Narrative qualifications (not category changes)

| Artifact | Change |
|----------|--------|
| Hospitality README | “tamper-evident” → simulated client-side SHA-256 chain |
| Warehouse risk DOC-11 | L3 “immutable audit log” → simulated audit log |
| Enterprise risk DOC-11 | Immutable receipts distinguished TARGET vs portfolio simulation |
| FoodOps charter / DMAIC / exec summary / DOC-14 | Aligned to FOPS-009 qualification and FOPS-012 |

---

## Indexes regenerated

- `case-studies/hospitality-operations/results/evidence-register.md`
- `case-studies/hospitality-operations/foodops/results/evidence-register.md`
- `case-studies/warehouse-operations/results/evidence-register.md`
- `case-studies/enterprise-operations/results/evidence-register.md`
- Master index `docs/governance/evidence-register.md` v2.3

---

## Explicit non-actions

- No production outcomes invented.
- No silent category upgrades without rationale.
- FoodOps PDF export dossiers left as generated artifacts; Markdown sources corrected (PDF regen optional / owner may re-export FoodOps PDFs separately).
