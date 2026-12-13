# Chapter 15: Security & compliance

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Document simulation vs production security boundaries and confidentiality controls.

## Requirements
- Browser roles are simulation only.
- No real hotel names, addresses, credentials.
- Private repository; no public release automation.

## Dependencies
- GOV-009
- SECURITY.md

## Detailed implementation procedure
1. Label every role switch as simulated.
2. Scan commits for secrets.
3. Keep adapters free of real endpoints.

## Data contracts
- FoodOpsRole enum
- ADAPTER_DISCLAIMER constant

## Business rules
- Hidden UI ≠ authZ.
- Evidence must not invent approvals.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter15Input] --> b[Chapter15Process]
  b --> c[Chapter15Output]
```

## Failure modes
- Leaking identifying combinations of systems

## Verification procedures
- npm audit
- manual confidential scan

## Acceptance criteria
- Disclaimers present; audit trail readable.

## Production-only dependencies
- Entra Conditional Access
- Dataverse field-level security
- Penetration test

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
