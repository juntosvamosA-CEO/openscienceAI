# Google Sites Portal & AppSheet Access Architecture

**Client Helix** uses **Sites** for read-mostly executive and handbook surfaces, and **AppSheet** for operational CRUD on hub tables. Neither replaces database-grade authorization.

---

## Google Sites — page and access model

### Site structure (proposed)

| Page | Audience | Content | Data exposure |
|------|----------|---------|---------------|
| **Home** | All internal | Mission, links to apps, support contacts | None |
| **Executive dashboard** | `hub-exec-readonly` | Embedded Sheets charts: net revenue, ROAS, funnel, exceptions count | Aggregates only |
| **Marketing weekly** | `hub-marketing`, exec | Campaign tables, spend vs plan | No PII columns |
| **Operations SOPs** | `hub-ops` | Docs embeds: production standards, carrier matrix | None |
| **Sales playbook** | `hub-sales` | Pipeline definitions, qualification rubric | No raw consent dump |
| **Admin** | `hub-admin` | Links to workbooks, import folders, Script project | URLs only — not “security” |

### Sharing mechanics

- Sites published **internal** to Client Helix Workspace domain (or specific groups).  
- **Private Sites** prevents public internet discovery but **does not encrypt** embedded Sheet data beyond Workspace controls.  
- Anyone with **edit access to the underlying Sheet** can open the full grid via the embed source — Sites is a **navigation layer**, not an AuthZ boundary.

### Embeds

- Use published chart URLs or “Entire sheet” embed only for aggregate tabs (`Management_Summary`).  
- Never embed `Contacts`, `Consent records`, or `Product costs` tabs.

---

## AppSheet — data sources and security filters

### Applications (proposed)

| App | Tables | Primary users |
|-----|--------|---------------|
| **Helix Leads** | `Leads`, `Contacts` (slice), `Tasks` | Sales |
| **Helix Production** | `Production status`, `Orders` (header only), `Order items` | Shop floor |
| **Helix Fulfillment** | `Fulfillment`, `Orders` | Logistics |
| **Helix Exceptions** | `Reconciliation exceptions`, `Tasks` | Coordinators |

### Data source wiring

- Connect to master workbook via Google Sheets connector.  
- Use **table identifiers** (`named ranges`) matching `data-model.md`.  
- Disable adds on read-only tables (`Orders` financial columns).

### Security filters (examples)

| App | Filter expression intent |
|-----|-------------------------|
| Leads | `[assigned_to] = USEREMAIL()` OR USERROLE() = "Coordinator" |
| Production | `[updated_by] = USEREMAIL()` OR role OpsLead |
| Fulfillment | Region column matches `USERSHEET(Regions)` mapping table |

**AppSheet licensing:** Capability and pricing depend on edition (Core vs Enterprise features, SSO, audit). **Do not assume** full Enterprise security is included in base Workspace without Client Helix subscription verification.

---

## What is *not* complete data-level authorization

The following patterns **reduce accidental exposure** but **do not** constitute full row-level security equivalent to a CRM/database:

| Pattern | Limitation |
|---------|------------|
| **Hidden rows** in Sheets | Editors and Apps Script see full tab |
| **Protected ranges** | Users without edit can still view if they have Viewer on workbook |
| **AppSheet slices / filters** | Bypass if user opens Sheet directly or duplicates app |
| **Sites private** | Does not scope Sheet ACLs |
| **UI filters** | Cosmetic for direct Sheet access |

### Compensating controls (design target)

1. **Separate workbooks:** `Hub_Operational` vs `Hub_Finance` with COGS; finance workbook shared only to `hub-finance`.  
2. **Group-based Drive ACLs** — no “anyone with link.”  
3. **AppSheet allowed providers** list — disable personal Gmail.  
4. **Audit:** Drive activity + `Import logs` + exception resolution history.  
5. **Training:** “Open in AppSheet, not raw Sheet” policy for frontline.

---

## Sites ↔ AppSheet navigation

- Sites header links deep-link to AppSheet `start` views per role.  
- Executive Site does **not** link to operational apps (role confusion reduction).

---

## Related

- [`overview.md`](overview.md)  
- [`data-model.md`](data-model.md)  
- [`../adr/ADR-HUB-004-sheets-bi-baseline.md`](../adr/ADR-HUB-004-sheets-bi-baseline.md)