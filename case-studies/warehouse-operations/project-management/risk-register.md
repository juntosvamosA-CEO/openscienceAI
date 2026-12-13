# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner | Tag |
|----|------|------------|--------|------------|-------|-----|
| R-01 | Evidence over-claim (prototype as production) | Med | High | acceptance-matrix, EVID-WH-010 | Portfolio | M |
| R-02 | Re-identification via doc combinations | Low | High | Anonymization notice, no site names | Portfolio | M |
| R-03 | Worker analytics without DPIA | Med | High | GAP-WH-003, block production W06 IDs | Legal/HR | M |
| R-04 | Integration touches safety systems | Low | Critical | No PLC path, L5 blocked | Engineering | N |
| R-05 | Pilot denied — no baseline data | Med | Med | Observation agenda O-1 | Sponsor | H |
| R-06 | WMS team unavailable for GAP-WH-002 | Med | Med | Synthetic pick diagnostics only | IT | N |
| R-07 | Target culture ignores context | Med | Med | W06 education materials | IE/HR | H |
| R-08 | Simulation miscalibrated | Med | Low | Label synthetic; recalibrate after field | IE | N |
| R-09 | Scope creep into pick optimizers | Med | Med | Blueprint §7 gates | Portfolio | M |
| R-10 | Open-source credential leak | Low | High | No secrets in repo; CI scans | Engineering | M |

---

## Risk response matrix

| Strategy | Risks |
|----------|-------|
| Avoid | R-04 (no industrial control) |
| Mitigate | R-01, R-03, R-07 |
| Transfer | R-05 (sponsor authorization) |
| Accept | R-08 (until calibration data) |

Review: monthly in active pilot; quarterly in portfolio-only mode.