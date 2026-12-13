# Phase 9.1 — Defect-to-Test Traceability Matrix

| Defect theme | Correction | Primary tests |
|--------------|------------|---------------|
| Arbitrary role elevation | `setRole` throws; role derived from identity | `gateway.test.ts` (setRole blocked); `domain.test.ts` (snapshot elevation rejected) |
| Broad mutation permission | Operation-specific `permissions.ts` matrix | `isolation.test.ts` (viewer/QA/client_viewer negatives) |
| Missing tenant checks on KPIs/queues/reports | `assertActiveTenant` + `assertAgentTenantAccess` + permission | `isolation.test.ts` KPI/queue/portal; `kpis.test.ts` |
| Non-crypto fingerprint | SHA-256 canonical digest (`domain/hash.ts`) | `gateway.test.ts` Node crypto parity |
| Idempotency without identity/tenant scope | Scoped receipt lookup + payload mismatch reject | `gateway.test.ts`; evaluation `conflicting_idempotency_keys` |
| Approval replay / expiry / revoke / SoD | Consume-once, clock expiry, revoke, requester≠approver | `gateway.test.ts`; evaluation expired/revoked |
| Gateway success ≡ SoR sync | `delivery_failed` when external delivery≠delivered | `integration.test.ts`; evaluation `integration_failure_delivery` |
| Integration UI bypassed L4 | E13 uses prepare/approve/execute via gateway | `e2e/enterprise-workflows.spec.ts` E13 |
| QA coverage counted assessments not interactions | Distinct interaction IDs | `kpis.test.ts` |
| Reopen rate wrong denominator | Previously resolved tickets | `kpis.test.ts` |
| AHT included ACW | AHT excludes ACW; ACW separate | `kpis.test.ts` |
| Partial mutation on failed transition | Snapshot/restore atomicity | `domain.test.ts` negative handle time |
| Invalid / elevated snapshots | `enforceImportSecurity` | `domain.test.ts` |
| Eval treated any throw as control success | Specific message/class assertions | `evaluationLab.ts` + `evaluation.test.ts` |
| Cross-tenant domain invocation | Negative domain tests beyond UI | `isolation.test.ts` |
| localStorage as security boundary | Explicit disclaimer | EVID-EO-018; UI E15 / E13 notes |

**Not claimed:** production IAM, real MCP transport, live LLM evaluation, measured commercial outcomes.
