# Autonomy Model — L1 Assist through L4 Execute

**Historical authority:** July 2026 blueprint used **L1 Assist, L2 Recommend, L3 Prepare, L4 Execute with approval**. Levels beyond L4 (unsupervised execute) are **out of pilot scope** and blocked in portfolio policy.

---

## Level definitions

| Level | Operator label | Machine affordances | SoR impact |
|-------|----------------|---------------------|------------|
| **L1** | Assist | Hints, links, read-only context highlights | None |
| **L2** | Recommend | Ranked next actions, draft text in sandbox | None until human acts in SoR |
| **L3** | Prepare | Validated draft payloads in gateway queue | Staged only |
| **L4** | Execute (approved) | Single POST/PATCH after approver action | Mutates SoR via integration |

---

## Incident / approval lifecycle

```mermaid
stateDiagram-v2
  [*] --> OpenWorkItem
  OpenWorkItem --> Assisting: L1-L2
  Assisting --> PreparePending: agent requests L3
  PreparePending --> AwaitingApproval: validation ok
  PreparePending --> Assisting: validation fail
  AwaitingApproval --> Executed: L4 approved
  AwaitingApproval --> Assisting: rejected
  Executed --> ClosedWorkItem
  Assisting --> Escalated: exception
  Escalated --> Assisting: coach takeover
```

Module **E14** owns state transitions; **E12** executes allowed transitions only.

---

## Progressive rollout (Marco alignment)

| Marco | Maximum autonomy |
|-------|------------------|
| 0–1 | L0 (instrumentation only) |
| 2–3 | L1–L2 |
| 4 | L3 on one mutation template |
| 5+ | L4 with approval for that template |

Rollback: downgrade max level via E16 policy flag without redeploying SoR.

---

## Fail-closed rules

1. Missing `tenant_id` → deny tool registration.  
2. Approval token reuse → reject and audit.alert.  
3. Generative customer email → requires L2+ human send in SoR; no L4 email in pilot design.  
4. Cross-tenant article citation → block suggestion.

Tests: [`../validation/test-plan.md`](../validation/test-plan.md) (Pending implementation).