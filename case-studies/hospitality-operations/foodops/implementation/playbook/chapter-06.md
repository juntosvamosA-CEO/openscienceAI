# Chapter 6: Power Apps UX

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Map reference workbench modules F01–F14 to proposed Canvas/Model-driven Power Apps surfaces.

## Requirements
- Today/Receive/Count/Waste/Transfer/My Exceptions mobile Canvas apps (proposed).
- Model-driven forms for master data and finance review.
- Keyboard-accessible forms; empty/error states.

## Dependencies
- Local FoodOpsWorkbench as UX prototype
- Dataverse tables from ch.4

## Detailed implementation procedure
1. Prototype interactions in React reference first.
2. Translate each module to Canvas screens with same field set.
3. Bind to Custom API actions for posts.
4. Keep simulation labels until Prod Gate 6.

## Data contracts
- Screen field → Dataverse column map in microsoft-mapping.md.
- Offline draft for counts maps to local draft status then sync.

## Business rules
- Hidden buttons ≠ authorization.
- Scenario runner is educational only in reference.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter6Input] --> b[Chapter6Process]
  b --> c[Chapter6Output]
```

## Failure modes
- Posting from Canvas without Custom API atomicity.

## Verification procedures
- Manual UI walkthrough F01–F14
- Playwright form workflows

## Acceptance criteria
- Each module operable without scenario buttons.

## Production-only dependencies
- Canvas app publish
- Offline profile configuration

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
