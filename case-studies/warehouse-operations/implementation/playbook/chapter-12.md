# Chapter 12 — W12 Governance

**Tag:** (M) policy enforcement · EVID-WH-006.

## Purpose
Enforce autonomy cap L3, human approval boundaries, and responsible-AI policy surfacing.

## Requirements
- Reject L4/L5 action requests in reference.
- Record approval metadata on L3 commands.
- Surface links to responsible-AI SOP.

## Dependencies
- `application/governance.ts`
- Command path in `application/commands.ts`

## Procedure
1. Validate requested autonomy on each governed command.
2. Require approver role for L3 mutations.
3. Display current cap and blocked levels in UI.

## Verification
- Vitest human approval boundary tests.

## Acceptance
- L4/L5 attempts fail closed with explicit reason.

## References
- [`../../architecture/autonomy-model.md`](../../architecture/autonomy-model.md)
- [`../../governance/responsible-ai.md`](../../governance/responsible-ai.md)