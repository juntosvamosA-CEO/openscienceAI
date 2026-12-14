# Playbook Chapter 02 — E02 Client & Contract Management

## Purpose

Client/contract registry for Aurora/Borealis-style tenants: membership, contract scope, and SoR ownership boundaries.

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

See [`../../architecture/google-reference.md`](../../architecture/google-reference.md) for Tenant & Client Boundary mapping.

## Verification hooks

| Test (planned) | Assertion |
|----------------|-----------|
| `e02.smoke` | Module renders with synthetic data |
| `tenancy.test.ts` | No cross-tenant leakage via E02 |

## Related requirements

REQ-EO-* rows in [`../../project-management/requirements-traceability.md`](../../project-management/requirements-traceability.md) referencing E02.

## Operator notes

Coaches validate UX in UAT-EO scenarios before any external pilot (see [`../../validation/uat-acceptance.md`](../../validation/uat-acceptance.md)).
