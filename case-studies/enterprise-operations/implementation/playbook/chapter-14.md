# Playbook Chapter 14 — E14 Data & Business Intelligence

## Purpose

Data and BI: operational indicators with honest null/`n/a` denominators; no invented AHT/CSAT deltas.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Implemented / Tested)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Autonomy & Approvals mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e14.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E14 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E14.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).
