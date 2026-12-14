# Reference laboratories

This directory holds the executable synthetic laboratories that support the openscienceAI case studies. It is secondary to the GitHub documentation under [`../case-studies/`](../case-studies/) and [`../docs/`](../docs/).

Visitors do not need to run this software to understand any case study.

## Purpose

- Reproduce deterministic domain logic for hospitality / F&B, warehouse, enterprise, and digital-business-hub studies.
- Validate financial scenario tables, evidence registers, and the publication inventory.
- Export sanitized PDF deliverables from canonical Markdown.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Vitest · Playwright · oxlint

## Requirements

- Node.js 20+ (LTS)
- npm 9+

## Install and run

```bash
cd labs
npm ci
npm run dev          # optional local UI
npm run preview      # serves the production build
```

## Validation

```bash
cd labs
npm run typecheck
npm test
npm run lint
npm run build
npm run verify:financial
npm run verify:publication
npm run test:e2e
npm audit --audit-level=high
```

Playwright installs Chromium on first `test:e2e` / CI (`npx playwright install --with-deps chromium`).

## PDF reproduction

```bash
cd labs
npm run export:all-pdfs
```

Markdown under each case study remains canonical. PDFs are sanitized publication derivatives.

## Repository vs laboratory roots

Scripts that touch case studies, evidence, licenses, or publication manifests resolve the **repository root** (the parent of `labs/`) from their own file path. Do not rely on the caller’s working directory for those checks.

| Concern | Location |
|---------|----------|
| Case-study libraries | `../case-studies/` |
| Governance / methodology | `../docs/` |
| Application source | `src/` |
| Unit tests | `tests/` |
| E2E tests | `e2e/` |
| Tooling scripts | `scripts/` |

## Known limitations

- Synthetic fixtures use seed `42`. Results are laboratory evidence, not measured production performance.
- No live Microsoft 365, warehouse control, or Google Workspace tenant is connected.
- Money uses integer cents. Do not treat illustrative ROI tables as achieved savings.
