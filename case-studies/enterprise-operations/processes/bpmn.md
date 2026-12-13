# BPMN — Interaction with Governed Assist

```mermaid
flowchart TD
  Start([Work item offered]) --> Assign[Assign to agent]
  Assign --> ReadCtx[Read integration assemble card]
  ReadCtx --> L1[L1 hints shown]
  L1 --> Decision{Agent needs mutation?}
  Decision -->|No| SoRManual[Agent updates SoR manually]
  Decision -->|Yes L2| Rec[L2 recommendation]
  Rec --> AcceptRec{Accept?}
  AcceptRec -->|No| SoRManual
  AcceptRec -->|Yes prepare| L3[L3 draft in gateway]
  L3 --> Valid{Schema valid?}
  Valid -->|No| L1
  Valid -->|Yes| L4req[L4 approval request]
  L4req --> Appr{Approver}
  Appr -->|Reject| L1
  Appr -->|Approve| Execute[Gateway execute SoR]
  Execute --> Close([Resolve + events])
  SoRManual --> Close
```

**Pools (conceptual):** Agent desktop | Provider gateway | Client SoR (external).