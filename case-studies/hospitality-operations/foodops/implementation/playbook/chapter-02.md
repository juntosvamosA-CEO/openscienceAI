# Chapter 2: Discovery & Lean DMAIC

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Capture how operational immersion and DMAIC structure the FoodOps problem without fabricating measured savings.

## Requirements
- Preserve firsthand immersion vs owner-reported vs proposed design classes.
- SIPOC for purchasing, receiving, POS consumption, breakfast, waste, counts, exceptions.
- Voice-of-customer themes limited to anonymized qualitative notes.

## Dependencies
- SRC-FOPS-004 qualitative discovery notes (sanitized)
- Existing hospitality case study context

## Detailed implementation procedure
1. Define: charter problem statement and in/out scope.
2. Measure: fixture baselines and exception counts in synthetic scenarios only.
3. Analyze: FMEA for partial receipt, unmapped POS, bad attachments.
4. Improve: domain invariants + operable modules.
5. Control: Vitest, Playwright, evidence register.

## Data contracts
- Evidence category vocabulary: Directly Observed / Proposed / Implemented / Tested.
- No ROI numeric claim without Gate 5–6 measurement.

## Business rules
- Do not elevate design proposals to Directly Observed.
- Separate AS-IS qualitative narrative from TO-BE reference behavior.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter2Input] --> b[Chapter2Process]
  b --> c[Chapter2Output]
```

## Failure modes
- Conflating forecast covers with served covers in KPI claims.
- Treating scenario buttons as UAT evidence for module acceptance.

## Verification procedures
- phase71-gap-analysis.md and evidence.json categories.
- DMAIC roadmap file consistency.

## Acceptance criteria
- DMAIC artifacts exist with prospective/retrospective labels.
- SIPOC and FMEA present.

## Production-only dependencies
- On-property time studies
- Approved VoC survey instruments

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
