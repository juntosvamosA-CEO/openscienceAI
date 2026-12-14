# Google Sites Portal — Client Helix Hub

**Purpose:** Internal read-mostly portal for executive charts, marketing weekly view, and SOP handbook. Sites is a **navigation and embed layer** — not an authorization boundary.

## Site map

| Page | Audience group | Content |
|------|----------------|---------|
| Home | All internal | Mission, links to AppSheet apps, support |
| Executive dashboard | `hub-exec-readonly` | Embedded Sheets charts from `Management_Summary` |
| Marketing weekly | `hub-marketing`, exec | Campaign tables embed |
| Operations SOPs | `hub-ops` | Google Docs embeds: production, carriers |
| Sales playbook | `hub-sales` | Qualification rubric, pipeline stages |
| Admin | `hub-admin` | Links to workbooks, import folders, Script project |

Detail: [`../../architecture/sites-and-appsheet.md`](../../architecture/sites-and-appsheet.md)

## Publishing

1. Create Sites as **internal** to Client Helix Workspace domain.  
2. Restrict editors to `hub-admin`.  
3. Do not publish sensitive tabs via embed — aggregates only.

Reference: GDOC-005 (accessed 2026-12-14) in [`../../documents/14-references-methodology-register.md`](../../documents/14-references-methodology-register.md).

## Embed rules

- Use chart publish URLs from aggregate tabs only.  
- Never embed `Contacts`, `Consent records`, or `Product costs`.  
- Viewers with underlying Sheet access can still open full grid — use Drive ACLs.

## Weekly pack linkage

Automated PDF from playbook ch.7 stored under Drive `Weekly_Reports/`; link from Executive page index — live charts remain on Sheet embeds.

## Related

- [`../playbook/chapter-07.md`](../playbook/chapter-07.md)  
- [`../../presentation/slide-10.md`](../../presentation/slide-10.md)