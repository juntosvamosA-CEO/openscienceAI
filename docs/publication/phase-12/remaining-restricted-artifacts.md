# Remaining Restricted / Non-Cleared Artifacts — Phase 12.1

## EXCLUDED

| Artifact ID | Path | Reason |
|-------------|------|--------|
| ART-EXCL-PHASE11-RESTRICTED | `docs/archive/phase-11/restricted/` | Local sensitive audit companion; never publish |
| ART-EXCL-GIT-METADATA | `.git/` | Not SPDX-licensed content; retained under existing-repo hosting; owner accepts history (ODR-011) without waiving privacy |
| ART-EXCL-ENV | `.env*` | Secrets |
| ART-EXCL-UNRELATED | (policy) | AGENTS.md §2.2 boundary |

## THIRD_PARTY (cite / notice only — not relicensed)

| Artifact ID | Treatment |
|-------------|-----------|
| ART-3P-VENDOR-DOCS | Vendor TARGET citations |
| ART-3P-NPM | Dependency licenses in `THIRD-PARTY-NOTICES` |
| ART-3P-LICENSE-TEXTS | Official Apache/CC legal texts |

## Conditional / pending non-clearance items

| Item | Status |
|------|--------|
| F&B Operations Intelligence public rename | ODR-006 — residual naming risk; **rename withheld** |
| CITATION.cff personal author names | Pending confirmed authorship fields (not invented) |
| Public visibility / release | ODR-013 — **AUTHORIZED** for v1.0.0 after safety gates. ODR-009 recorded the earlier boundary. |
