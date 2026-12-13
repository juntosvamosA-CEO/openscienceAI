# Browser E2E Results (Phase 7.2)

Command: `npm run build && npm run test:e2e`  
Runner: Playwright Chromium — projects `desktop` (1280×800) and `mobile` (390×844 viewport)

## Distinct test cases (12)

| Case | Title | Result |
|------|-------|--------|
| SMOKE01 | Module navigation + analytics n/a | Passed |
| WF01 | Procurement multi-line + partial receiving | Passed |
| WF02 | Inventory transfer | Passed |
| WF03 | Physical count → approved_posted + stock adjustment | Passed (Phase 7.3 strengthened) |
| WF04 | Waste recording | Passed |
| WF05 | POS sale and cancellation | Passed |
| WF06 | Invoice match → staged → finance approve simulated | Passed (Phase 7.3 strengthened) |
| WF07 | Breakfast planning + standards | Passed |
| WF08 | Exception ownership/resolution | Passed |
| WF09 | Snapshot persistence after reload | Passed |
| WF10 | Invalid snapshot rejection | Passed |
| WF11 | Breakfast cost metric unavailable | Passed |

## Viewport executions

| Project | Executions | Passed |
|---------|------------|--------|
| desktop | 12 | 12 |
| mobile | 12 | 12 |
| **Total runs** | **24** | **24** |

CI job: `Playwright E2E (FoodOps)` in `.github/workflows/ci.yml` (installs Chromium with deps after validate job).

Reference UI only — not production Microsoft tenant validation.
