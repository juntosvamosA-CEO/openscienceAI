# Chapter 7 — Weekly reporting pack

**Capability:** Sheets-native executive summary — **no Looker Studio** (ADR-HUB-004).

## Prerequisites

- Tabs: `Management_Summary`, `Management_Summary_Weekly`, charts configured
- Prior week imports documented in `Import logs`
- Sites page embeds chart URLs ([`../sites/README.md`](../sites/README.md))

## Procedure

1. Time-driven: Sunday 23:59 Europe/Berlin (configurable).
2. Pre-check: flag week `degraded` if any import `failed` or critical `partial`.
3. Refresh pivot/chart ranges (Saturday pre-job if runtime heavy).
4. Copy values snapshot to `Management_Summary_Weekly` (paste values only).
5. Export PDF to Drive folder `Weekly_Reports/YYYY-Www`.
6. Email link to `hub-exec-readonly` with exception summary counts.
7. One retry on timeout; split aggregates if needed.

## Business rules

- KPI formulas must match `KPI definitions` version active for that week.
- Do not claim ROAS in email if marketing import incomplete — state gap explicitly.

## Verification (pilot)

- T-HUB-05; finance reviewer sign-off checklist.

## References

- [`../../architecture/kpi-formulas.md`](../../architecture/kpi-formulas.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §7