# Test Plan — Warehouse Operations

## Scope
`src/features/warehouse` + workbench UI + case-study documentation accuracy (manual).

## Levels

| Level | Tool | Path | Covers |
|-------|------|------|--------|
| Unit / domain | Vitest | `tests/features/warehouse/invariants.test.ts` | Constraints, inventory, simulation, governance, knowledge |
| Acceptance | Vitest | `tests/features/warehouse/acceptance.test.ts` | W01–W12 smoke contracts |
| E2E | Playwright | `e2e/warehouse-workflows.spec.ts` | Navigation, critical flows |
| Build | `npm run build` | TypeScript compile | Types |
| Doc review | Manual | evidence.json vs markdown | Claim alignment |

## Entry / exit

| Gate | Entry | Exit |
|------|-------|------|
| PR merge | Tests off main branch | All green + no anonymization violations |
| Release tag | Full suite | Acceptance matrix updated |

## Test cases (summary)

| ID | Description | Req |
|----|-------------|-----|
| T-WH-01 | Dimension mismatch rejects slot | WH-R-003 |
| T-WH-02 | Inventory conservation | WH-R-004 |
| T-WH-03 | Four simulation arms deterministic | WH-R-010 |
| T-WH-04 | L4 action rejected | WH-R-014 |
| T-WH-05 | W06 disclaimer | WH-R-008 |
| T-WH-06 | W05 no inefficiency claim | WH-R-009 |
| T-WH-07 | W11 corpus-only | WH-R-013 |
| T-WH-08 | E2E module navigation | WH-R-015 |

## Environment
Node LTS per repo; no external services.

## Tag
(M) test planning · (N) warehouse-specific suite.