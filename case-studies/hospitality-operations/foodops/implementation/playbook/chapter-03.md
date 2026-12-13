# Chapter 3: Microsoft environments & ALM

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Describe the proposed Dev/Test/Prod ALM path for a future Microsoft implementation without claiming tenant existence.

## Requirements
- Solution layering strategy (unmanaged Dev → managed Test/Prod).
- Environment variables for connector endpoints stored outside git.
- ALM pipeline gates tied to pilot gates 0–6.

## Dependencies
- Power Platform pipelines (proposed)
- Azure DevOps or GitHub Actions for solution import (proposed)

## Detailed implementation procedure
1. Create Dev environment with synthetic publisher prefix.
2. Build unmanaged solution containing tables/apps/flows.
3. Export managed to Test; run UAT gates.
4. Promote to Prod only after Gate 6 go/no-go.

## Data contracts
- Solution unique name: openscienceai_foodops (proposed).
- Connection references parameterized; no secrets in repo.

## Business rules
- Local React reference is NOT a substitute for Dataverse ALM.
- No production connector credentials in portfolio.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter3Input] --> b[Chapter3Process]
  b --> c[Chapter3Output]
```

## Failure modes
- Unmanaged solution in Prod → drift.
- Hard-coded org URLs in flows.

## Verification procedures
- implementation/microsoft-mapping.md reviewed as Proposed only.

## Acceptance criteria
- ALM narrative published; production status remains Pending.

## Production-only dependencies
- Actual Power Platform tenant
- Pipeline service principal
- Environment DLP policies

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
