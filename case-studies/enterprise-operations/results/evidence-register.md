# Evidence Register (Human Index) — Enterprise Operations

**SSOT for claim text:** [`evidence.json`](evidence.json) — edit claims there only. Human index categories must match JSON.

| ID | Category | Summary |
|----|----------|---------|
| EVID-EO-001 | Directly Observed | In large multi-client enterprise operations environments, agents frequen… |
| EVID-EO-002 | User-Reported | Supervisors reported that policy lookup during live interactions is sens… |
| EVID-EO-003 | Inferred | Staging autonomy as L1 Assist through L4 Execute with explicit approval … |
| EVID-EO-004 | Proposed | July 2026 blueprint assigned provider ownership of the operational intel… |
| EVID-EO-005 | Proposed | Target architecture maps experience to Google CCAI Platform / Agent Assi… |
| EVID-EO-006 | Proposed | Proposed pilot envelope: one operation, one queue, one language, one kno… |
| EVID-EO-007 | Tested | Synthetic tenants Client Aurora (TEN-AURORA) and Client Borealis (TEN-BO… |
| EVID-EO-008 | Implemented in Prototype | E01–E16 reference modules implement domain logic, operational interfaces… |
| EVID-EO-009 | Tested | MCP-inspired tool gateway enforces allowlist, tenant/role checks, input … |
| EVID-EO-010 | Not Verified | Measured handle-time improvement, first-contact resolution deltas, custo… |
| EVID-EO-011 | Proposed | Marco 0–7 roadmap sequences discovery, identity/Workspace, contact-cente… |
| EVID-EO-012 | Tested | Approved knowledge retrieval is lexical (keyword), tenant-scoped, versio… |
| EVID-EO-013 | Tested | Canonical KPI registry computes AHT (excludes ACW), ACW, FCR (explicit f… |
| EVID-EO-014 | Tested | Failed synthetic ITSM synchronization leaves external projection failed;… |
| EVID-EO-015 | Tested | Eight specialized agents (Knowledge, Triage, QA, SLA Risk, Reporting, RC… |
| EVID-EO-016 | Tested | Deterministic evaluation laboratory covers grounded answers, abstention,… |
| EVID-EO-017 | Tested | RCA reports include correlated symptoms and candidate explanations with … |
| EVID-EO-018 | Implemented in Prototype | Browser role and tenant simulation is not production authentication or a… |
| EVID-EO-019 | Tested | Phase 9.1 corrects simulated authorization to identity-derived operation… |

## Gaps

| ID | Priority | Description |
|----|----------|-------------|
| GAP-EO-001 | P1 | Authorized time-motion baseline for multi-system reconciliat… |
| GAP-EO-002 | P1 | Legal/privacy review for interaction logging, Sensitive Data… |
| GAP-EO-003 | P2 | Live CCAI Platform / Agent Assist / ADK deployment and measu… |

## Maintenance

On claim changes: edit `evidence.json` only, then refresh this index. Extend `tests/evidence/evidence-schema.test.ts` index parity checks when adding IDs.
