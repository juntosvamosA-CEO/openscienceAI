# BPMN (Mermaid) — Client Helix Hub Processes

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-003 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

**Tag:** (M) modeled process · (H) discovery narrative · (N) target design

---

## 1. Lead intake (to-be)

```mermaid
flowchart TD
  Start((Lead submits form)) --> Validate[Script: validate email & required fields]
  Validate -->|Invalid| Reject[Log reject + optional auto-reply]
  Reject --> End1((End))
  Validate -->|Valid| Dedupe{Dedupe key exists?}
  Dedupe -->|Yes| Merge[Attach submission note to existing lead]
  Dedupe -->|No| Create[Insert Leads row HUB-LED-*]
  Merge --> Consent[Upsert Consent if marketing opt-in]
  Create --> Consent
  Consent --> Alert[Notify coordinator]
  Alert --> Task[Create Task for assignment]
  Task --> AppSheet[Sales works in AppSheet]
  AppSheet --> Qualify{Qualified?}
  Qualify -->|No| Nurture[Schedule nurture / close lost]
  Qualify -->|Yes| Opp[Create Opportunity]
  Opp --> End2((End))
```

---

## 2. Order import & reconciliation

```mermaid
flowchart TD
  Start((Scheduled trigger)) --> Fetch[UrlFetch or read CSV from Drive]
  Fetch -->|Fail| LogF[Import log FAILED + alert]
  LogF --> End1((End))
  Fetch -->|OK| Parse[Parse rows vs schema version]
  Parse -->|Schema mismatch| LogP[FAILED + exception task]
  LogP --> End1
  Parse -->|OK| Upsert[Upsert Orders / Items]
  Upsert --> Match{Keys match marketing?}
  Match -->|No| Exc[Create Reconciliation exception]
  Match -->|Yes| KPI[Refresh KPI staging]
  Exc --> KPI
  KPI --> LogS[Import log SUCCESS]
  LogS --> End2((End))
```

---

## 3. Production status update (AppSheet)

```mermaid
flowchart TD
  Start((Operator opens app)) --> Filter[Security filter: queue slice]
  Filter --> Select[Select order / job]
  Select --> Edit[Update stage + notes]
  Edit --> Ver{record_version match?}
  Ver -->|No| Conflict[Show conflict - refresh]
  Conflict --> Select
  Ver -->|Yes| Commit[Increment version + timestamp]
  Commit --> Notify{Exception flag?}
  Notify -->|Yes| Task[Create coordinator task]
  Notify -->|No| End((End))
  Task --> End
```

---

## 4. Weekly KPI publish

```mermaid
flowchart TD
  Start((Sunday 23:59 trigger)) --> Pull[Aggregate KPI formulas]
  Pull --> Quota{Within execution quota?}
  Quota -->|No| Resume[Schedule continuation chunk]
  Resume --> Pull
  Quota -->|Yes| Lock[Write Management summary + protect tab]
  Lock --> Sites[Sites embed reflects chart range]
  Sites --> Notify[Email Owner + Finance link]
  Notify --> End((End))
```

---

## 5. Consent check before outbound (subprocess)

```mermaid
flowchart LR
  A[Outbound task requested] --> B{marketing_email TRUE?}
  B -->|No| Block[Block + log reason]
  B -->|Yes| C{withdrawn_at empty?}
  C -->|No| Block
  C -->|Yes| D[Allow human-approved send]
```

---

## 6. Legend

| Symbol | Meaning |
|--------|---------|
| Rounded | Start / End |
| Rectangle | Activity |
| Diamond | Decision |

Cross-walk: [`as-is-to-be.md`](as-is-to-be.md) · [`../architecture/workflows.md`](../architecture/workflows.md).