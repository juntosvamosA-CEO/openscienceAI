# Chapter 8 — Marketing data reconciliation

**Capability:** Daily alignment of ad spend imports with platform truth and order-based hub metrics.

## Prerequisites

- Tabs: `Advertising spend`, `Campaign performance`, `Marketing_Weekly`
- Meta CSV folder or API path (ADR-HUB-003 — CSV first)
- GA4 optional slice — skip on API failure, continue CSV-only

## Procedure

1. Daily 06:00 after ad imports complete.
2. Sum spend by platform; compare to imported control totals; variance → exception.
3. Join orders for hub ROAS numerators per [`../../architecture/kpi-formulas.md`](../../architecture/kpi-formulas.md).
4. Apply **formula guard**: never sum Meta + Google conversion counts as one KPI.
5. Compare GA4 revenue to order net — informational comment only.
6. Write exceptions; annotate `Marketing_Weekly` comment row.
7. Log job in `Import logs`.

## Manual fallback

Marketing pastes exports to steward folder; rerun import Script.

## References

- [`../../architecture/integrations.md`](../../architecture/integrations.md)  
- [`../../architecture/workflows.md`](../../architecture/workflows.md) §8  
- Playbook pointer: [`../../documents/08-implementation-playbook.md`](../../documents/08-implementation-playbook.md)