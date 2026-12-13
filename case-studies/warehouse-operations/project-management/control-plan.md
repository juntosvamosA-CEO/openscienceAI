# Control Plan — PDCA & Operational Controls

**Tag:** (M) PDCA / control plan practice · (N) applied to synthetic prototype with production hooks documented.

---

## Plan

| Control objective | Metric | Target (portfolio) |
|-------------------|--------|---------------------|
| Domain correctness | Vitest warehouse suite | 100% pass in CI |
| Evidence honesty | Register classification audit | No inflated claims |
| Autonomy boundary | L4/L5 actions rejected | Tested |
| UX transparency | Simulation banners | Visible on workbench |
| Worker fairness | W06 disclaimer present | Unit tested |

---

## Do

| Activity | Frequency | Owner |
|----------|-----------|-------|
| Run `npm test -- tests/features/warehouse` | Per PR | Engineering |
| E2E warehouse workflows | Per PR / nightly | CI |
| Evidence.json review on claim changes | Per edit | Portfolio |
| FMEA spot check on autonomy change | Ad hoc | Governance |

---

## Check

| Checkpoint | Method |
|------------|--------|
| Acceptance matrix | [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md) |
| Implementation matrix | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) |
| Pilot gate readiness | [`../validation/pilot-gates.md`](../validation/pilot-gates.md) |

---

## Act

| Signal | Action |
|--------|--------|
| CI failure | Block merge; root-cause in PR |
| New OBSERVED field note | Propose evidence record; do not auto-publish as Tested |
| Pilot sponsor engaged | Activate Phase 7 WBS; legal review |

---

## Statistical controls (production — Pending)

| Metric | Chart type | Trigger |
|--------|------------|---------|
| SDS | X-bar by zone | > control limit → slotting review |
| FLA | p-chart | Spike → occupancy audit |
| Exception MTTR | Run chart | Trend → training |

Not active without authorized data.

---

## Document control

| Version | Change | GOV |
|---------|--------|-----|
| 1.0 | Initial warehouse control plan | GOV-001 doc trace |

CHANGELOG.md at repo root for portfolio-wide changes.