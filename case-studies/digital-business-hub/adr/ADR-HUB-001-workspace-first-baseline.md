# ADR-HUB-001 — Workspace-first baseline architecture

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-HUB-001 |
| **Status** | Accepted (design engagement) |
| **Date** | 2026-12-14 |
| **Case study** | Client Helix — Digital Business Operations Hub |

## Context

Client Helix is a small-to-mid European made-to-order e-commerce operator. The team already pays for Google Workspace and runs core operations in Sheets and email. Discovery surfaced fragmentation and manual reporting, not absence of a data platform team.

Competing proposals included BigQuery + Looker Studio or a standalone CRM. Those options increase cost, credential surface, and ongoing admin burden disproportionate to current transaction volume (< 100k order lines/year design assumption; verify with Client Helix).

## Decision

**Design baseline (not an authorized investment decision):** Option **B** Workspace-first automation is the selected **technical architecture** for documentation and engineering artifacts. Synthetic TCO still shows Option **A** ahead at three years; therefore implementation guidance is **staged**: standardize processes (A) first, then automate conditionally where measured baselines justify incremental spend (see `tco-roi-sensitivity.md` § incremental B vs A).

Adopt a **Workspace-first design baseline**:

1. **Google Sheets** as the consolidated logical data store for CRM-lite, operational status, marketing imports, and KPI views.  
2. **Google Apps Script** as the integration and orchestration layer (forms, schedules, UrlFetch).  
3. **AppSheet** for mobile-friendly, role-filtered operational apps where direct Sheet editing is unsafe.  
4. **Google Sites** as the executive and handbook portal (embedded Sheets charts, links to AppSheet).  
5. **Google Forms** and **Drive** for intake and file landing zones.

**Reject for baseline** (defer unless volumes or compliance force reconsideration):

- Looker Studio as primary BI  
- BigQuery or Cloud SQL as system of record  
- Cloud Run / dedicated GCP compute tiers  
- Standalone CRM SaaS  
- Paid middleware iPaaS  
- E-commerce platform replacement  

**Allow:** Minimal Google Cloud project configuration solely to enable APIs (GA4 Data API, Google Ads API) with service accounts — this is not treated as “dedicated cloud infrastructure.”

## Consequences

### Positive

- Aligns with existing skills and Workspace admin model.  
- Quota and runtime limits are documented and predictable ([Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas), accessed 2026-12-14).  
- Single audit path via Drive version history + `Import logs` + Script execution transcripts.

### Negative

- Sheets is not ACID transactional; concurrent edits and formula drift require process discipline.  
- Row-level authorization is approximate (AppSheet filters, protected ranges) — not database-grade RBAC.  
- Heavy marketing API polling must be chunked to respect 6-minute execution limits.

## Compliance

- GOV-006: This ADR documents a **proposed** target; production verification remains Pending client pilot.  
- Portfolio index: [`docs/decisions/ADR-HUB-001.md`](../../../docs/decisions/ADR-HUB-001.md)

## Related

- [`../architecture/overview.md`](../architecture/overview.md)  
- ADR-HUB-004 (Sheets BI baseline)