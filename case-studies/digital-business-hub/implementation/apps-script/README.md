# Apps Script — Client Helix Hub (Reference & Design)

This folder documents **how** Workspace automation would behave in a Client Helix pilot. It does **not** assert that any snippet has been executed in Google’s environment or deployed to a production tenant.

---

## Four evidence layers (read in order)

| Layer | What it is | Status in this repository |
|-------|------------|---------------------------|
| **1 — TypeScript reference logic** | Deterministic import, dedup, KPI, and reconciliation code under [`../../../src/features/digital-business-hub/`](../../../labs/src/features/digital-business-hub/) | **Tested in CI** (Vitest); mirrors Apps Script intent |
| **2 — Illustrative Apps Script snippets** | Markdown-wrapped `.gs` examples (`leadIntake.gs.md`, `weeklySnapshot.gs.md`, `importLog.gs.md`) | **Design reference only** — not compiled or pushed to clasp |
| **3 — Apps Script executed in Google** | Triggers, OAuth, quotas, MailApp, SpreadsheetApp in a real Workspace tenant | **NONE claimed** — pending sandbox / pilot validation |
| **4 — Client production** | Live hub workbook, AppSheet apps, Sites, form triggers | **NONE claimed** — UAT and owner sign-off **Pending** |

Do not conflate Layer 1 (local tests passing) with Layer 3 or 4 (platform execution).

---

## Artifact map

| Artifact | Role |
|----------|------|
| [`leadIntake.gs.md`](leadIntake.gs.md) | Illustrative `onFormSubmit` lead normalization and dedup |
| [`weeklySnapshot.gs.md`](weeklySnapshot.gs.md) | Illustrative time-driven management summary rollup |
| [`importLog.gs.md`](importLog.gs.md) | Illustrative import batching and log writes |

Logic for Layers 1 and 2 should stay aligned; when they diverge, **TypeScript + tests are authoritative** for this portfolio.

---

## Design requirements (pending Workspace validation)

These are **non-negotiable design constraints** for a future pilot script project. None are verified against live quotas or tenant policy here.

### Form-trigger context

- **Installable `onFormSubmit` trigger** (not simple trigger) when handlers need `LockService`, external HTTP, or multi-minute work.
- Handler must tolerate **duplicate events** (retries, concurrent submits): idempotent row keys and log entries.
- **Failure recovery:** write `PARTIAL` / `FAIL` to `Import logs` with resumable cursor; never leave master tables in a half-updated state without a log line.

### Spreadsheet identity

- **Prefer `SpreadsheetApp.getActive()`** for bound container scripts in the pilot workbook.
- **`SpreadsheetApp.openById(id)`** only when ID is stored in **Script Properties** (never hard-coded in repo). Document rotation procedure in pilot runbook.

### Concurrency

- **`LockService.getScriptLock()`** (or document lock) around lead dedup and import upsert sections to reduce lost updates when triggers overlap.
- Align with optional **record version** checks mirrored in TypeScript (`checkRecordVersion` pattern).

### Idempotency & imports

- Batch imports with **6-minute execution budget** awareness: checkpoint after each chunk; second run continues from log cursor.
- **CSV injection:** sanitize cells beginning with `=`, `+`, `-`, `@` before writing to Sheets.

### Alerts & mail

- **MailApp** / Chat webhooks for coordinator alerts — subject to daily recipient quotas; degrade gracefully (queue row + manual digest) if quota exceeded.

---

## Safety

- No API keys, spreadsheet IDs, or service account JSON belong in this repository.
- Use synthetic CSV fixtures under [`../../data/synthetic/`](../../data/synthetic/) for local reconciliation tests (`npm test`).

---

## Related

- KPI and reconciliation specs: [`../../architecture/kpi-formulas.md`](../../architecture/kpi-formulas.md), ADR-HUB-002  
- Pilot test catalog: [`../../validation/test-plan.md`](../../validation/test-plan.md)  
- Evidence: `EVID-HUB-002` (Proposed alert target), `EVID-HUB-008` / `EVID-HUB-011` (Tested reference logic)