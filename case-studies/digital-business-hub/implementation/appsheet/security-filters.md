# AppSheet Security Filters — Client Helix Hub

**Purpose:** Row-level **visibility** rules for Helix apps. These reduce accidental exposure; they do **not** replace Drive ACLs or database-grade authorization.

Reference: GDOC-006 AppSheet security filters (accessed **2026-12-14**).

## Applications

| App | Tables | Users |
|-----|--------|-------|
| Helix Leads | `Leads`, `Contacts` (slice), `Tasks` | Sales |
| Helix Production | `Production status`, `Orders` (header), `Order items` | Shop floor |
| Helix Fulfillment | `Fulfillment`, `Orders` | Logistics |
| Helix Exceptions | `Reconciliation exceptions`, `Tasks` | Coordinators |

## Filter patterns

### Helix Leads

```
[assigned_to] = USEREMAIL()
OR USERROLE() = "Coordinator"
OR USERROLE() = "SalesLead"
```

Slice `Contacts` to columns without full consent history for reps.

### Helix Production

```
[updated_by] = USEREMAIL()
OR USERROLE() = "OpsLead"
OR ANY(SELECT(Orders[order_id], [order_id] = [_THISROW].[order_id]))  -- restrict via valid order list slice
```

Prefer **read-only** financial fields on `Orders`; edits only on `Production status`.

### Helix Fulfillment

Region-based filter using mapping table `User_Regions`:

```
IN([region_code], LOOKUP(USEREMAIL(), User_Regions, email, allowed_regions_csv))
OR USERROLE() = "OpsLead"
```

### Helix Exceptions

```
[severity] <> "high"
OR USERROLE() = "Coordinator"
OR [assignee] = USEREMAIL()
```

Coordinators see all open exceptions.

## Platform settings

- Disable personal Gmail providers; Workspace accounts only.  
- Require app sign-in; enable audit if edition supports.  
- **AppSheet licensing:** verify edition with Client Helix before Phase 3 — not assumed included in base Workspace.

## Compensating controls

1. Split `Hub_Finance` workbook — not connected to field apps.  
2. No “anyone with link” on master operational workbook.  
3. Training: frontline uses AppSheet, not raw Sheet URL.  
4. Periodic group membership review (quarterly).

## Limitations (explicit)

| Pattern | Limitation |
|---------|------------|
| Security filter | Bypassed if user has Sheet editor URL |
| Hidden columns | Visible to Sheet editors |
| USERROLE() | Depends on AppSheet role config discipline |

Full discussion: [`../../architecture/sites-and-appsheet.md`](../../architecture/sites-and-appsheet.md) § “What is not complete data-level authorization”.

## Related

- [`../../documents/11-risk-security-compliance-assessment.md`](../../documents/11-risk-security-compliance-assessment.md)  
- [`../playbook/chapter-03.md`](../playbook/chapter-03.md)