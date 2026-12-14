# Digital Business Hub — Synthetic Data

Anonymized **European made-to-order (MTO) e-commerce** fixtures for Client Helix (portfolio synthetic tenant). No real PII, credentials, or production endpoints.

## Determinism

All row content and identifiers are **hand-authored** for reproducibility. Generator note:

- **SEED = 42** — referenced by Vitest fixtures and `src/features/digital-business-hub/fixtures/` when embedding subsets.
- Primary keys use **`HEL-*`** prefixes (portfolio Phase 10 convention; architecture docs may reference `HUB-*` equivalently for Sheet tabs).

## Layout

| Path | Purpose |
|------|---------|
| `synthetic/*.csv` | Tabular exports mirroring Google Sheets logical tables |
| `data-dictionary.md` | Column definitions |
| `schemas/sheet-tables.json` | Machine-readable table/column index |
| `schemas/config.schema.json` | Hub configuration shape (no secrets) |

## Usage

```bash
npm test -- tests/features/digital-business-hub
npm run verify:financial
```

TypeScript loaders resolve CSV paths from the repository root via `loadSyntheticHubFromCsv`.