# Requirements Traceability Matrix

**Req IDs** are portfolio-level; verification type: Doc, Domain, UI, Auto, Prod.

| Req ID | Requirement | Source | WBS | Module | Verification | Status |
|--------|-------------|--------|-----|--------|--------------|--------|
| WH-R-001 | Document stow/pick asymmetry (sanitized) | Field immersion | 0.2 | — | Doc + EVID-WH-001 | Met |
| WH-R-002 | No live WMS connector in public demo | Charter | 1.x | — | Code review | Met |
| WH-R-003 | Hard-constraint slotting before score | Blueprint §6 | 2.2 | W04 | Auto Vitest | Met |
| WH-R-004 | Inventory conservation on mutations | Domain | 1.2 | domain | Auto | Met |
| WH-R-005 | Zone storage summaries | Blueprint §6 | 2.1 | W03 | UI + Auto | Met |
| WH-R-006 | Control room null-safe KPIs | Blueprint §8 | 3.1 | W01 | Auto acceptance | Met |
| WH-R-007 | Exception audit trail | FMEA F-08 | 3.2 | W07 | Auto | Met |
| WH-R-008 | Productivity context adjustment | Blueprint §5 | 4.1 | W06 | Auto disclaimer | Met |
| WH-R-009 | Picking diagnose-not-optimize copy | Blueprint §7 | 4.2 | W05 | Auto acceptance | Met |
| WH-R-010 | Simulation arms A–D deterministic | Blueprint §11 | 5.1 | W08 | Auto | Met |
| WH-R-011 | Forecast exposes assumptions | — | 5.2 | W09 | Auto | Met |
| WH-R-012 | Sensitivity labeled illustrative | EVID-WH-010 | 5.3 | W10 | Auto | Met |
| WH-R-013 | Knowledge from approved docs only | Governance | 6.1 | W11 | Auto | Met |
| WH-R-014 | Autonomy capped at L3 | Blueprint §9 | 6.2 | W12 | Auto | Met |
| WH-R-015 | E2E workbench navigation | Charter O2 | 6.3 | UI | E2E | Met |
| WH-R-016 | Authorized production baseline | GAP-WH-001 | 7.1 | — | Prod | Pending |
| WH-R-017 | DPIA for worker metrics | GAP-WH-003 | 7.x | — | Prod | Pending |
| WH-R-018 | Shadow-mode pilot | Pilot gates | 7.2 | — | Prod | Pending |

---

## Test mapping

| Auto artifact | Covers |
|---------------|--------|
| tests/features/warehouse/invariants.test.ts | WH-R-003, 004, 010, 013, 014 |
| tests/features/warehouse/acceptance.test.ts | WH-R-006–012 |
| e2e/warehouse-workflows.spec.ts | WH-R-015 |

Full plan: [`../validation/test-plan.md`](../validation/test-plan.md).