# Evidence Register: Hospitality Operations Intelligence

In accordance with **NASA Open Science 101 principles** and **GOV-005 / GOV-006**, every architectural assertion, operational finding, and metric is classified by its epistemic verification status:

| Claim ID | Claim Statement | Classification | Verification Artifact / Source | CI Verified |
| :--- | :--- | :--- | :--- | :--- |
| `EVID-HOSP-001` | Nightly financial closing relied on manual spreadsheet cross-referencing across PMS, POS, and card terminal totals (time overhead and copy-paste error risk noted qualitatively; not formally measured) | **Directly Observed** | Field observation of duty manager closing routines (qualitative; baseline duration `Pending` formal study) | No |
| `EVID-HOSP-002` | Integer-cent arithmetic eliminates IEEE-754 binary floating-point rounding drift in addition/subtraction within safe integer bounds | **Tested** | `tests/hospitality/reconciliation.test.ts` | Yes |
| `EVID-HOSP-003` | Deterministic breakfast rules exclude cancelled reservations and apply departure date boundaries on synthetic fixtures | **Tested** | `tests/hospitality/breakfast.test.ts` | Yes |
| `EVID-HOSP-004` | Multi-property deployment will yield measurable enterprise-wide operational labor savings | **Proposed** | Architectural hypothesis requiring multi-property production telemetry; not yet measured | No |
| `EVID-HOSP-005` | Synthetic datasets generated with Seedable PRNG (Seed: 42) are 100% reproducible across environments | **Tested** | `tests/hospitality/synthetic-data.test.ts` | Yes |
| `EVID-HOSP-006` | KPI engine (Occupancy, ADR, RevPAR, TrevPAR) is protected against divide-by-zero NaN when total rooms or occupied rooms are zero | **Tested** | `tests/hospitality/kpi.test.ts` | Yes |
| `EVID-HOSP-007` | Governed workflow state machine correctly sequences INGESTION → VALIDATION → DISCREPANCY_CHECK → REPORT_GENERATED → PENDING_APPROVAL → APPROVED with simulated SHA-256 hash-chained audit entries | **Tested** | `tests/hospitality/workflow.test.ts` | Yes |
| `EVID-HOSP-008` | Midnight rollover in late-arrival triage is correctly handled when clock crosses 00:00 | **Tested** | `tests/hospitality/late-arrival.test.ts` | Yes |
| `EVID-HOSP-009` | Zero PII, international phone numbers, or vendor proprietary brand names exist in public demonstrator fixtures | **Tested** | `tests/security/privacy-audit.test.ts` | Yes |

---

## Integrity Commitment
Claims marked as **Proposed** or **Pending** shall never be converted to **Implemented in Prototype**, **Tested**, or **Directly Observed** without verifiable code, passing automated tests, or independently measured production telemetry.
