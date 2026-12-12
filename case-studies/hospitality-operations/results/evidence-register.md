# Hospitality Operations — Evidence Register (Human Index)

**Canonical source of truth:** [`evidence.json`](./evidence.json)  
**Schema:** `schemaVersion` + unique `EVID-HOSP-###` records with epistemic `category`, provenance `context`, and `verificationMethod`.

Do **not** edit claim wording in this markdown file. Update `evidence.json` only, then refresh this index if IDs change.

| Evidence ID | Classification | CI Tested | Artifact / Source |
| :--- | :--- | :---: | :--- |
| `EVID-HOSP-001` | Directly Observed | No | Operational immersion (qualitative) |
| `EVID-HOSP-002` | Tested | Yes | `tests/features/hospitality/reconciliation.test.ts` |
| `EVID-HOSP-003` | Tested | Yes | `tests/features/hospitality/breakfast.test.ts` |
| `EVID-HOSP-004` | Proposed | No | Architectural hypothesis |
| `EVID-HOSP-005` | Tested | Yes | `tests/features/hospitality/synthetic-data.test.ts` |
| `EVID-HOSP-006` | Tested | Yes | `tests/features/hospitality/kpi.test.ts` |
| `EVID-HOSP-007` | Tested | Yes | `tests/features/hospitality/workflow.test.ts` |
| `EVID-HOSP-008` | Tested | Yes | `tests/features/hospitality/late-arrival.test.ts` |
| `EVID-HOSP-009` | Tested | Yes | `tests/security/privacy-audit.test.ts` |

## Integrity Commitment

Claim text, classifications, and provenance live exclusively in `evidence.json`. The portfolio UI consumes that file via `src/content/evidenceCatalog.ts`. The global index at [`docs/governance/evidence-register.md`](../../../docs/governance/evidence-register.md) references these IDs without maintaining a second claim corpus.
