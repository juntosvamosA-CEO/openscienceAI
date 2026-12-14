# Architecture Blueprint — Digital Business Operations Hub

> **Document ID:** DBH-DOC-007 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Classification:** Solution-design target architecture — not deployed instance.

---

## Blueprint package (authoritative)

All architecture detail for Client Helix is maintained under **`../architecture/`**:

| Document | Content |
|----------|---------|
| [`overview.md`](../architecture/overview.md) | Workspace-first layers, exclusions (no BQ/Looker/Cloud Run baseline) |
| [`c4-context.md`](../architecture/c4-context.md) | C4 context and container diagrams |
| [`data-model.md`](../architecture/data-model.md) | Sheet table dictionary |
| [`integrations.md`](../architecture/integrations.md) | Store (WooCommerce **possible**), Meta, GA4, Google Ads |
| [`workflows.md`](../architecture/workflows.md) | Ten operational workflows + RACI |
| [`sites-and-appsheet.md`](../architecture/sites-and-appsheet.md) | Portal and mobile access |
| [`kpi-formulas.md`](../architecture/kpi-formulas.md) | Versioned KPI definitions |

Architecture decisions: [`../adr/`](../adr/) (ADR-HUB-001 … ADR-HUB-004).

---

## Design principles (summary)

1. **Workspace-first** — maximize Sheets, Script, AppSheet, Sites before dedicated cloud infra.  
2. **Preserve transactional SoR** — e-commerce platform owns paid order state.  
3. **Sheets-native BI** — no Looker Studio in baseline (ADR-HUB-004).  
4. **Inspectable automation** — Apps Script over opaque iPaaS.  
5. **Honest scale limits** — Sheets quotas; archival policy for growth.

---

## Premium alternative (historical only)

An Oct 2026 **Premium** proposal sketch included BigQuery + Looker Studio. That path is **not** the Phase 10 authoritative baseline. See [03 Operational Research Report](03-operational-research-report.md) § Premium lineage.