# Playbook Chapter 06 — E06 Work-Item Routing

## Purpose

Work item lifecycle states; correlation ids for events; synthetic case generator seeded.

## Inputs

- `tenant_id`, operator role, queue metadata from fixtures  
- Policy pack and marco max-autonomy flag (E16)

## Outputs

- UI panels in enterprise workbench (Pending)  
- `OperationalEvent` records for E15/E10 when actions occur

## Domain rules

1. Every read path filters by `tenant_id`.  
2. Mutations route through E12 when not manual SoR simulation.  
3. Customer-facing generative text requires citation or `insufficient` grounding.

## TARGET cloud touchpoints

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Work-Item Routing mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e06.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E06 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E06.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).
