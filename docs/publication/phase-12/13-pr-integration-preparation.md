# PR Integration Preparation — Phase 12.1

**Date:** 2026-12-14  
**Change ID:** GOV-CHG-024

## Sequential integration plan (await explicit merge authorization)

| Order | PR | Branch | Purpose |
|------:|----|--------|---------|
| 1 | **#8** | `audit/phase-11-pre-publication` | Technical and scientific audit (Phase 11 / 11.1) |
| 2 | **#9** (+ Phase 12.1 commits) | `publication/phase-12-identity-licensing` → Phase 12.1 branch | Publication governance, owner decisions, licensing |

## Ancestry

```
main (4ef023d)
  └── audit/phase-11-pre-publication (1014823)     ← PR #8 tip
        └── publication/phase-12-identity-licensing (111f3a8)  ← PR #9 base tip
              └── publication/phase-12.1-owner-clearance (*)   ← Phase 12.1 work
```

Phase 12.1 is a fast-forward-capable descendant of PR #9’s head. Recommended flow after owner authorization:

1. Merge PR #8 into `main`.  
2. Rebase or merge `main` into the Phase 12 publication branch (or retarget PR #9 / 12.1 after #8).  
3. Merge publication PR into `main`.  

**Do not merge automatically.** Await explicit owner authorization for each merge.

## Acceptance criteria before merge authorization

| Criterion | Status |
|-----------|--------|
| PR #8 CI green | Verify at merge time |
| Phase 12 / 12.1 CI green (incl. `verify:publication`) | Required |
| No conflicts with `main` after #8 | Verify at merge time |
| Release readiness remains NOT READY for visibility | Required |
| Repository remains PRIVATE | Required |

## Non-actions

- No visibility change  
- No GitHub Release  
- No history rewrite  
- No Phase 13  
