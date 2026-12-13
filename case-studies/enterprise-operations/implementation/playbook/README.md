# Implementation Playbook — E01–E16

**Audience:** Engineers reproducing the enterprise operations synthetic laboratory.  
**Not:** A certified CCAI or CRM integration guide.

| Chapter | Module | Primary code (Pending) |
|---------|--------|------------------------|
| [01](chapter-01.md) | E01 Ops Command Center | `src/features/enterprise/application/*` |
| [02](chapter-02.md) | E02 Tenant & Client Boundary | `src/features/enterprise/application/*` |
| [03](chapter-03.md) | E03 Queue & Workforce Model | `src/features/enterprise/application/*` |
| [04](chapter-04.md) | E04 Real-Time Agent Assist | `src/features/enterprise/application/*` |
| [05](chapter-05.md) | E05 Knowledge & Policy Corpus | `src/features/enterprise/application/*` |
| [06](chapter-06.md) | E06 Work-Item Routing | `src/features/enterprise/application/*` |
| [07](chapter-07.md) | E07 Exceptions & Escalations | `src/features/enterprise/application/*` |
| [08](chapter-08.md) | E08 Quality & Compliance | `src/features/enterprise/application/*` |
| [09](chapter-09.md) | E09 Capacity & Forecast | `src/features/enterprise/application/*` |
| [10](chapter-10.md) | E10 Executive Analytics | `src/features/enterprise/application/*` |
| [11](chapter-11.md) | E11 Integration Fabric | `src/features/enterprise/application/*` |
| [12](chapter-12.md) | E12 Governed Tool Gateway | `src/features/enterprise/application/*` |
| [13](chapter-13.md) | E13 Agent Evaluation Lab | `src/features/enterprise/application/*` |
| [14](chapter-14.md) | E14 Autonomy & Approvals | `src/features/enterprise/application/*` |
| [15](chapter-15.md) | E15 FinOps Telemetry | `src/features/enterprise/application/*` |
| [16](chapter-16.md) | E16 Governance Console | `src/features/enterprise/application/*` |

## Conventions

- Deterministic `SEED = 42` for fixtures.  
- Financial and handle-time outputs labeled illustrative.  
- Requests above environment max autonomy must fail closed.

## Verification (when implemented)

```bash
npm test -- tests/features/enterprise
```

Traceability: [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md).
