# Apps Script Examples — Client Helix Hub

**NOT deployed** to any client Google Workspace. These snippets are reference implementations for the case study; validate in an isolated sandbox before any production use.

| Artifact | Classification |
|----------|----------------|
| [`leadIntake.gs.md`](leadIntake.gs.md) | **locally tested** (logic mirrored in TypeScript `leadDedup.ts`) |
| [`weeklySnapshot.gs.md`](weeklySnapshot.gs.md) | **locally tested** (KPI math mirrored in `kpis.ts`) |
| [`importLog.gs.md`](importLog.gs.md) | **platform-tested** pattern only — **pending Workspace validation** for quotas, triggers, and OAuth |

## Safety

- No API keys, spreadsheet IDs, or service account JSON belong in this repository.
- Use synthetic CSV fixtures under [`../../data/synthetic/`](../../data/synthetic/) for local reconciliation tests.