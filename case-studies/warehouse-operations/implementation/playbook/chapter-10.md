# Chapter 10 — W10 BI / Sensitivity

**Tag:** (N) illustrative economics · EVID-WH-010 guardrails.

## Purpose
Scenario sliders for payback **structure** without asserting realized ROI.

## Requirements
- Banner: illustrative only.
- Integer-safe money math if cents used in UI helpers.
- Link parameters to [`../../project-management/tco-roi-sensitivity.md`](../../project-management/tco-roi-sensitivity.md).

## Dependencies
- `application/businessIntel.ts`

## Procedure
1. Render scenario inputs.
2. Compute derived payback formula deterministically.
3. Never persist scenarios as factual records.

## Verification
- Acceptance: illustrative flag in output.

## Acceptance
- Scenarios reproducible for same inputs.

## References
- [`../../project-management/business-case.md`](../../project-management/business-case.md)