# Requirement-Level Acceptance Matrix — Phase 9

| # | Requirement | Doc | Code | Vitest | E2E | Production |
|---|-------------|-----|------|--------|-----|------------|
| R1 | Case study tree `case-studies/enterprise-operations/` with blueprint §1–26 | ✓ | n/a | n/a | n/a | n/a |
| R2 | Feature + tests paths; FoodOps/Warehouse preserved | ✓ | ✓ | ✓ (166 total) | ✓ | n/a |
| R3 | No unrelated external/proprietary product access/import/reference (AGENTS.md §2.2) | ✓ | ✓ | n/a | n/a | n/a |
| R4 | Synthetic-only executable data; no real client/employer identity | ✓ | ✓ | ✓ | ✓ | n/a |
| R5 | Historical proposal ≠ approved strategy ≠ live deployment | ✓ | ✓ UI copy | ✓ EVID-EO-010 | ✓ | **Not Verified** |
| R6 | Provider ops intelligence; client SoR retained | ✓ | ✓ adapters | ✓ integration | ✓ | Pending |
| R7 | Google target architecture mappings (not deployed) | ✓ | n/a | n/a | n/a | Pending |
| R8 | E01–E16 independently operable modules with forms/tables/state | ✓ playbook | ✓ workbench | ✓ | ✓ | Pending |
| R9 | ≥2 tenants with distinct contracts/queues/KB/cases/integrations | ✓ | ✓ fixtures | ✓ isolation | ✓ | Pending |
| R10 | Eight-agent catalog with contracts; deterministic/lexical only | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R11 | Lexical knowledge; abstention; injection defense; no fake generative RAG | ✓ | ✓ | ✓ knowledge | ✓ | Pending |
| R12 | MCP-inspired gateway: allowlist, L4 bind/consume/expire/revoke, idempotency | ✓ | ✓ | ✓ gateway | ✓ | Pending |
| R13 | Tenant isolation at domain command/query boundary | ✓ | ✓ | ✓ isolation | ✓ | Pending (prod IAM/VPC-SC) |
| R14 | Canonical KPIs; resolved≠FCR; CSAT unavailable without surveys | ✓ | ✓ | ✓ kpis | ✓ | Pending |
| R15 | Evaluation lab scenarios + limitations (no fake LLM hallucination rates) | ✓ | ✓ | ✓ evaluation | ✓ | Pending |
| R16 | PM dossier + Marco 0–7 + pilot parameters as historical proposals | ✓ | n/a | n/a | n/a | Pending |
| R17 | Three sanitized PDF exports with editable sources | ✓ exports | ✓ script | n/a | n/a | n/a |
| R18 | CI includes enterprise suites; private PR; no auto-merge; no cloud deploy | ✓ | ✓ workflow | ✓ | ✓ | n/a |
| R19 | GOV-001…011; evidence SSOT; changelog GOV-CHG-015/016 | ✓ | ✓ | ✓ | n/a | n/a |
| R20 | Failed external sync ≠ silent SoR success (`delivery_failed`) | ✓ | ✓ | ✓ integration | ✓ | Pending |
| R21 | Identity-derived permissions; no role elevation; SoD on L4 | ✓ | ✓ | ✓ gateway/isolation | ✓ | Pending |
| R22 | Snapshot import rejects elevated/incoherent simulated state | ✓ | ✓ | ✓ domain | ✓ | n/a |

**Explicit non-claims:** measured AHT/FCR/CSAT improvements, financial savings, corporate strategy approval, live CCAI/ADK/Apigee deployment, production authentication.

**Browser role/tenant simulation is not production authN/authZ.**

Phase 9.1 acceptance: [`phase91-acceptance.md`](phase91-acceptance.md) · defect matrix: [`phase91-defect-to-test-matrix.md`](phase91-defect-to-test-matrix.md).
