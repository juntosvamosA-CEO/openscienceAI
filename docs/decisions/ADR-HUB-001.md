# ADR-HUB-001 — Workspace-first Digital Business Operations Hub baseline

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-HUB-001 |
| **Status** | Accepted (case-study design record) |
| **Date** | 2026-12-14 |
| **Canonical case-study record** | [`case-studies/digital-business-hub/adr/ADR-HUB-001-workspace-first-baseline.md`](../../case-studies/digital-business-hub/adr/ADR-HUB-001-workspace-first-baseline.md) |

## Context

Client Helix (anonymized European made-to-order e-commerce) needs centralized operations, CRM-lite, and marketing reconciliation without standing up a data warehouse or standalone CRM for the baseline engagement.

## Decision

Workspace-first architecture: Sheets consolidation, Apps Script orchestration, AppSheet operational apps, Sites portal — explicitly **excluding** Looker Studio, BigQuery, Cloud Run, standalone CRM, and paid middleware for baseline.

## Consequences

- (+) Matches existing Workspace skills and admin boundaries.  
- (+) Honest SoR split: e-commerce for orders, hub for relationships and reporting (see ADR-HUB-002 in case study).  
- (−) Sheets/AppSheet security is not OLTP-grade; production AuthZ gates remain Pending client pilot.

## Related

- [`case-studies/digital-business-hub/architecture/overview.md`](../../case-studies/digital-business-hub/architecture/overview.md)  
- Case-study ADRs: ADR-HUB-002 … ADR-HUB-004 under `case-studies/digital-business-hub/adr/`