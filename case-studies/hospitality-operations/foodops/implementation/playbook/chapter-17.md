# Chapter 17: Roadmap, RACI & go-live gates

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Sequence discovery→foundation→core ops→POS→procurement→breakfast→stabilize and define RACI/gates.

## Requirements
- Waves A–G / Phase 7.x documented.
- RACI for Eng/F&B/Proc/Fin/IT.
- Pilot gates 0–6; single-property acceptance before scale.

## Dependencies
- wbs-roadmap.md
- stakeholders-raci.md
- pilot-gates.md

## Detailed implementation procedure
1. Complete reference acceptance on PR.
2. Run property pilot only after tenant ready (Pending).
3. Measure benefits before Gate 6.
4. Scale only after go decision.

## Data contracts
- Gate checklist items
- RACI matrix

## Business rules
- No fabricated ROI.
- Reference acceptance ≠ production go-live.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter17Input] --> b[Chapter17Process]
  b --> c[Chapter17Output]
```

## Failure modes
- Scaling before Gate 6

## Verification procedures
- Matrix multi-status
- CI green on PR #3

## Acceptance criteria
- Reference DoD met; production explicitly Pending.

## Production-only dependencies
- Executive go/no-go
- Budget authority
- Support model

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
