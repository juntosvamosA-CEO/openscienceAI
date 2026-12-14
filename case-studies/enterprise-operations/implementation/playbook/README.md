# Implementation Playbook — E01–E16

**Audience:** Engineers reproducing the enterprise operations synthetic laboratory.  
**Not:** A certified CCAI or CRM integration guide.

**Canonical module names / IDs:** [`../../data/module-manifest.json`](../../data/module-manifest.json)  
**Code path:** `src/features/enterprise-operations/`  
**Maturity:** Domain engines + workbench **Implemented / Tested** (Phase 9 / 9.1). Live CRM/ITSM connectors and measured outcomes remain **Pending**.

| Chapter | Module (SSOT) | Primary code |
|---------|---------------|--------------|
| [01](chapter-01.md) | E01 Enterprise Operations Command Center | `src/features/enterprise-operations/` |
| [02](chapter-02.md) | E02 Client & Contract Management | `src/features/enterprise-operations/` |
| [03](chapter-03.md) | E03 Contact Center Operations | `src/features/enterprise-operations/` |
| [04](chapter-04.md) | E04 Agent Workspace & Copilot | `src/features/enterprise-operations/` |
| [05](chapter-05.md) | E05 Ticketing & Incident Lifecycle | `src/features/enterprise-operations/` |
| [06](chapter-06.md) | E06 Knowledge Management | `src/features/enterprise-operations/` |
| [07](chapter-07.md) | E07 QA Intelligence | `src/features/enterprise-operations/` |
| [08](chapter-08.md) | E08 SLA Risk & Capacity Planning | `src/features/enterprise-operations/` |
| [09](chapter-09.md) | E09 Root Cause Analysis | `src/features/enterprise-operations/` |
| [10](chapter-10.md) | E10 Client Portal | `src/features/enterprise-operations/` |
| [11](chapter-11.md) | E11 AI Agent Registry & Evaluation | `src/features/enterprise-operations/` |
| [12](chapter-12.md) | E12 Governed Tool Gateway | `src/features/enterprise-operations/` |
| [13](chapter-13.md) | E13 Integration Center | `src/features/enterprise-operations/` |
| [14](chapter-14.md) | E14 Data & Business Intelligence | `src/features/enterprise-operations/` |
| [15](chapter-15.md) | E15 Identity, Security & Governance | `src/features/enterprise-operations/` |
| [16](chapter-16.md) | E16 FinOps & Commercial Intelligence | `src/features/enterprise-operations/` |

## Conventions

- Deterministic `SEED = 42` for fixtures.  
- Financial and handle-time outputs labeled illustrative (EVID-EO-010).  
- Requests above environment max autonomy must fail closed (L4 requires explicit human approval).

## Verification

```bash
npm test -- tests/features/enterprise-operations
npm run test:e2e -- e2e/enterprise-workflows.spec.ts
```

Traceability: [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md).  
Phase 9.1 acceptance: [`../../results/phase91-acceptance.md`](../../results/phase91-acceptance.md).
