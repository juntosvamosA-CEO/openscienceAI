# Sheets Templates — Client Helix Hub

**Purpose:** Describe workbook template structure for provisioning the master hub. This repository does not ship live Google Sheet binaries — only the logical model.

## Authoritative schema

Tab-by-tab dictionary: [`../../architecture/data-model.md`](../../architecture/data-model.md)

## Workbook layout (recommended)

| Workbook | Tabs (examples) | Audience |
|----------|-----------------|----------|
| `Hub_Operational` | Leads, Contacts, Orders, Production, Fulfillment, Tasks | `hub-ops`, `hub-sales` |
| `Hub_Marketing` | Advertising spend, Campaign performance, Marketing_Weekly | `hub-marketing` |
| `Hub_Finance` | Product costs, margin columns, KPI definitions | `hub-finance` only |
| `Hub_Admin` | Import logs, Import_Config, Reconciliation exceptions | `hub-admin` |

## Template mechanics

- Row 1 frozen headers; `table_id` named ranges for AppSheet.  
- `record_version` on editable operational tabs.  
- Protected ranges on formula columns and finance metrics.  
- `KPI definitions` includes `version`, `effective_from`, formula text.

## Charts (Sheets BI)

- `Management_Summary`: net revenue trend, funnel, open exceptions.  
- `Marketing_Weekly`: spend vs plan by channel.  
- No Looker connectors — ADR-HUB-004.

## Provisioning checklist

1. Copy structure from data model — do not rename tabs without updating AppSheet and Script.  
2. Set locale and timezone (Europe/Berlin default design).  
3. Remove sample rows before production.  
4. Link Forms responses to staging or direct Leads pipeline.

## Related

- [`../playbook/README.md`](../playbook/README.md)  
- [`../../documents/07-architecture-blueprint.md`](../../documents/07-architecture-blueprint.md)