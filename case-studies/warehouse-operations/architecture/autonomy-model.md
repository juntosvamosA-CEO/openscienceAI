# Autonomy Model L0–L5

Aligned with `AutonomyLevel` in `src/features/warehouse/domain/types.ts` and W12 Governance.

| Level | Name | Operator experience | System writes | Reference |
|-------|------|---------------------|---------------|-----------|
| L0 | Manual | No recommendations | None | Default |
| L1 | Inform | Dashboards, zone % | None | W03 |
| L2 | Recommend | Ranked feasible locations + rationale | None persistent | W04 |
| L3 | Approve | Proposed action queue | **After human approval** | W07 + governance |
| L4 | Automated policy | Auto-apply within rules | Automatic | **Blocked** |
| L5 | Closed loop | Equipment orchestration | Real-time control | **Blocked** |

---

## Progressive gates

| Gate | Requirement to advance |
|------|------------------------|
| G-A1 → L1 | Occupancy feed accuracy validated |
| G-A2 → L2 | Shadow non-inferiority vs human search |
| G-A3 → L3 | Audit log, rollback, role model |
| G-A4 → L4 | Legal, safety FMEA, works council |
| G-A5 → L5 | OT security, PLC segregation review |

Portfolio demonstrates **L0–L3 only** (EVID-WH-006).

---

## Human-in-the-loop (L3)

```mermaid
sequenceDiagram
  participant Op as Operator/Lead
  participant CR as Control Room W01
  participant Slot as W04 Ranker
  participant Gov as W12 Governance
  Slot->>CR: Proposed location + explain
  CR->>Op: Present for approval
  Op->>Gov: Approve action
  Gov->>Gov: Record audit + apply command
```

---

## Blocked capabilities

| Action | Max level in reference | Test |
|--------|------------------------|------|
| Auto-slot without approval | L3 | governance tests |
| PLC dispatch | L0 (none) | no connector |
| Silent KPI ranking | N/A forbidden | W06 disclaimer |

FMEA: F-02, F-03 · [`../governance/responsible-ai.md`](../governance/responsible-ai.md).