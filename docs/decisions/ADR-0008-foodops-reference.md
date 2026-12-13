# ADR-0008 — FoodOps 365 local synthetic reference + Microsoft mapping

| Field | Value |
|-------|--------|
| **ADR ID** | ADR-0008 |
| **Status** | Accepted |
| **Date** | 2026 (portfolio record) |
| **Canonical viewer record** | `src/content/openScienceData.ts` (`ADR_RECORDS`) |

## Context

FoodOps requires a publishable, anonymized laboratory that proves F&B domain invariants without a live Microsoft tenant, while preserving a clear production TARGET mapping for hospitality estates already invested in Microsoft 365 / Power Platform.

## Decision

1. Ship a **local React/TypeScript synthetic reference** (Dataverse-shaped domain model, single-writer snapshot persistence) as the verified laboratory.  
2. Document **Microsoft Power Platform / Dataverse / Power Automate** as the **TARGET** production mapping — not as a deployed tenant in this repository.  
3. Keep PMS/POS/accounting as systems of record; FoodOps is a control/recording plane.

## Consequences

- (+) Reproducible CI-tested domain behavior without cloud credentials.  
- (+) Honest separation of laboratory vs production AuthZ and connectors.  
- (−) Browser role simulation ≠ Entra/Dataverse security; production gates remain Pending.

## Related

- [`case-studies/hospitality-operations/foodops/architecture/overview.md`](../../case-studies/hospitality-operations/foodops/architecture/overview.md)  
- [`case-studies/hospitality-operations/foodops/implementation/microsoft-mapping.md`](../../case-studies/hospitality-operations/foodops/implementation/microsoft-mapping.md)
