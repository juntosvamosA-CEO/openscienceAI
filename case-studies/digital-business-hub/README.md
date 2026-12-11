# Digital Business Operations Hub
## Centralizing Information, Workflows & Reporting for a European Business

> **Classification:** Anonymized technology consulting and solution-design case study.  
> **Maturity Status:** Solution Design & Consulting.  
> **Important Note:** This case study represents a consulting and architecture advisory engagement. No production deployment is claimed without independent client verification. All client details remain strictly anonymous.

---

## 1. Business Problem & Current Workflow Limitations
A European commercial business experienced severe information fragmentation across departmental silos. Over several years of growth, operational units had independently adopted disconnected spreadsheets, third-party marketing tools, and ad-hoc email communications.

Key operational bottlenecks identified during technical discovery *(qualitative and consulting-estimate figures below are marked `Pending` formal client artifact verification)*:
1. **Decentralized Spreadsheet Silos:** Multiple disconnected Google Sheets (estimated at 12+ during discovery; formal inventory `Pending` owner confirmation) existed across sales, marketing, and inventory, containing conflicting product codes and contradictory customer statuses.
2. **Manual Weekly Reporting Overhead:** Administrative coordinators reported spending an estimated 6 to 8 hours each week extracting, cleaning, and copy-pasting numbers from marketing channels and sales logs to prepare an executive summary *(self-reported estimate; formal time-motion log `Pending`)*.
3. **Delayed Inbound Lead Routing:** Web inquiry forms routed entries to an unmonitored spreadsheet, introducing multi-day delays (estimated at 24–48 hours during discovery; timestamp audit sample `Pending` owner confirmation) before sales representatives contacted prospective clients.
4. **Lack of Access Control & Version Governance:** Sensitive pricing spreadsheets were shared via open links, risking accidental deletion and unauthorized overwrites.

---

## 2. Proposed Target Architecture
Rather than proposing an unnecessarily complex and expensive enterprise data warehouse (e.g. Snowflake or BigQuery) that the small team could not maintain, the solution leverages a **governed Google Workspace architecture**:

```
[ Inbound Lead Forms & Marketing Webhooks ]
                     │
                     ▼
[ Layer B: Google Apps Script Event Triggers ] ──► Schema validation & deduplication
                     │
                     ▼
[ Layer A & C: Master Governed Google Sheets ] ──► Named ranges, protected cells, change log
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
[ Layer D: Google AppSheet ]   [ Layer E: Google Sites & Looker Studio ]
 Frontline Mobile/Web CRUD      Executive KPI & Marketing Performance Portal
```

---

## 3. Automation Candidates & Governance Model (Proposed Design)
1. **Event-Driven Lead Dispatch:** Apps Script trigger (`onFormSubmit`) normalizes inbound leads, validates email formatting, and targets near-real-time alert routing (< 2 minutes design target) to the on-duty sales coordinator.
2. **Automated Weekly Management Snapshot:** Time-driven cron trigger aggregates weekly transaction metrics into a locked `Management_Summary` sheet every Sunday night at 23:59.
3. **Role-Based Row Security via AppSheet:** Field technicians and sales reps access operational data through AppSheet, ensuring they can only edit assigned records without direct access to sensitive financial master sheets.

---

## 4. Target Expectations & Technical Limitations

| Metric / Dimension | Discovery Baseline (Self-Reported / Estimate) | Proposed Target Architecture (Unverified Target) |
| :--- | :--- | :--- |
| Weekly Report Assembly | ~6–8 hours/week manual compilation (`Pending` log) | Automated in Looker Studio (< 15 mins review target) |
| Inbound Lead Handoff | ~24–48 hours latency (`Pending` sample) | < 2 minutes automated trigger target |
| System Maintenance Cost | Fragmented SaaS subscriptions | Included in existing Google Workspace licensing |
| Infrastructure Complexity | Decentralized permissions | Centralized Workspace admin with 2SV & audit logs |

**Technical Dependencies & Quotas:**
- Google Apps Script daily execution quota: 90 min/day runtime limit and 6 min/execution timeout.
- Maximum cell limit of 10 million cells per Google Spreadsheet.
- Scalability boundary: Sufficient for organizations with under 100,000 annual transaction rows; larger volumes warrant migration to Cloud SQL / BigQuery.
