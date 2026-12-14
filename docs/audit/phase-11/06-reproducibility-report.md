# Reproducibility Report — Phase 11 / 11.1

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

## Command results (Phase 11.1 re-verification)

| Check | Command | Result |
|-------|---------|--------|
| Vitest | `npm test` | **PASS** — 25 files, **199** tests |
| TypeScript | `npm run typecheck` | **PASS** |
| Lint | `npm run lint` | **PASS** (3 oxlint warnings, non-blocking) |
| Production build | `npm run build` | **PASS** (chunk size warning >500kB) |
| Financial verification | `npm run verify:financial` | **PASS** — FoodOps, Warehouse, Enterprise, Hub |
| Dependency security | `npm audit --audit-level=high` | **PASS** — 0 high/critical |
| Playwright | Enterprise desktop workflows | **PASS** — **16** tests (full **76** suite green in Phase 11) |
| Evidence schema | included in `npm test` | **PASS** (includes FOPS-012) |
| README / Phase 11 audit link paths | Local path existence | **PASS** |
| Enterprise PDF export | `npm run export:enterprise-pdfs` | **PASS** — 12 PDFs |
| Documentation link crawl (all vendor URLs) | Full live HTTP | **NOT RUN** (spot provenance only) |

---

## Determinism notes

- Integer-cent financial models verified for all four flagships.
- Synthetic hospitality / warehouse / enterprise / hub fixtures designed for seed reproducibility.
- Playwright exercises FoodOps WF01–WF11 (modules F03–F12 path), warehouse, enterprise workflows — not a substitute for field measurement.
- Phase 11.1 evidence claims were narrowed to match these tested paths.

---

## Lint warnings observed (non-failing)

1. `Footer.tsx` — `Date` during render (purity)
2. `CredentialsView.tsx` — fast-refresh export pattern
3. Warehouse `ModulePanels.tsx` — manual memoization note

No feature work applied to clear these (out of Phase 11.1 scope).
