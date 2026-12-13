# UAT Acceptance — Reference Prototype

**Users:** Portfolio reviewers, operations researchers—not production floor sign-off.

---

## UAT scenarios

| ID | Scenario | Steps | Pass |
|----|----------|-------|------|
| UAT-1 | Control room overview | Open #warehouse → W01 | KPIs render, links work |
| UAT-2 | Slotting rank | W04 → select SKU | Feasible list, explanations |
| UAT-3 | Simulation compare | W08 → run experiment | Four arms, labeled synthetic |
| UAT-4 | Productivity disclaimer | W06 | Disclaimer visible |
| UAT-5 | Governance cap | W12 → attempt L4 | Blocked message |
| UAT-6 | Knowledge cite | W11 query | Returns corpus doc id |
| UAT-7 | Exception history | W07 transition | History grows |
| UAT-8 | Snapshot export | Toolbar export | Valid JSON |

---

## Defect severity

| Sev | Definition |
|-----|------------|
| S1 | Wrong domain invariant / safety copy |
| S2 | Module unusable |
| S3 | Cosmetic |

---

## Sign-off (portfolio)

| Role | Criteria | Status |
|------|----------|--------|
| Portfolio owner | Evidence alignment | Prototype accepted |
| Production ops | **Not solicited** | Pending |

Automated pre-check: `npm test -- tests/features/warehouse && npm run test:e2e`.