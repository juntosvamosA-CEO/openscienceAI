# Reproducibility Report — Phase 11

**Environment assumptions**

| Item | Value |
|------|-------|
| OS | macOS (darwin 25.6.0) |
| Node | v22.21.0 (`engines`: `>=20 <25`) |
| npm | 10.9.4 |
| Lockfile | `package-lock.json` committed |
| Seed | `SEED = 42` / `VITE_DEMO_SEED=42` in `.env.example` |
| Date | 2026-12-14 |

**Do not equate green checks with production readiness.**

---

## Command results

| Check | Command | Result |
|-------|---------|--------|
| Vitest | `npm test` | **PASS** — 25 files, **199** tests |
| TypeScript | `npm run typecheck` | **PASS** |
| Lint | `npm run lint` | **PASS** (3 oxlint warnings, non-blocking) |
| Production build | `npm run build` | **PASS** (chunk size warning >500kB) |
| Financial verification | `npm run verify:financial` | **PASS** — FoodOps, Warehouse, Enterprise, Hub |
| Dependency security | `npm audit --audit-level=high` | **PASS** — 0 high/critical |
| Playwright | `npx playwright test` / `npm run test:e2e` | **PASS** — **76** tests |
| Evidence schema | included in `npm test` | **PASS** |
| README link validation | Local path existence for README hrefs | **PASS** — 44 ok / 0 missing |
| Documentation link crawl (all vendor URLs) | Full live HTTP | **NOT RUN** (spot provenance only) |

---

## Determinism notes

- Integer-cent financial models verified for all four flagships.
- Synthetic hospitality / warehouse / enterprise / hub fixtures designed for seed reproducibility.
- Playwright exercises FoodOps WF01–WF11 (modules F03–F12 path), warehouse, enterprise workflows — not a substitute for field measurement.

---

## Lint warnings observed (non-failing)

1. `Footer.tsx` — `Date` during render (purity)
2. `CredentialsView.tsx` — fast-refresh export pattern
3. Warehouse `ModulePanels.tsx` — manual memoization note

No fixes applied in Phase 11 (out of scope for new feature work).
