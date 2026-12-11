# Engineering Documentation Framework: NASA Open Science 101 Alignment

> **Disclaimer:** This portfolio applies open-science methodologies taught in the **NASA Open Science 101** curriculum as an engineering documentation and evidence-management standard. This repository is an independent software project and is **not affiliated with, sponsored by, or endorsed by NASA**.

---

## 1. Why Open Science for Enterprise Systems Architecture?
Traditional commercial portfolios often suffer from unverifiable claims: inflated seniority titles, invented client metrics ("saved 40% operating costs"), and decorative UI mockups that hide non-functioning software.

By adopting **NASA Open Science 101 principles**, this portfolio establishes a standard of **technical credibility, auditable claims, and reproducible software**:

1. **Transparency:** Making architectural choices, trade-offs, and operational limitations completely visible.
2. **Reproducibility:** Providing deterministic seeds, automated tests, and reproducible code fixtures so any reviewer can verify findings on their local machine.
3. **Epistemic Honesty:** Classifying every assertion into an explicit evidence tier (e.g. distinguishing a "Directly Observed" field issue from a "Proposed" future capability).
4. **FAIR Data:** Ensuring synthetic datasets are Findable, Accessible, Interoperable, and Reusable.
5. **Ethical Sharing & Privacy:** Protecting human subjects and commercial confidentiality while sharing reproducible reference designs.

---

## 2. The Nine-Tier Evidence Taxonomy
Every technical claim in this repository is mapped to one of nine epistemic tiers:

```
[ Fact & Direct Measurement ]
  ├── 1. Publicly Documented   (Vendor specifications, public RFCs, legal statutes)
  ├── 2. Directly Observed     (Witnessed directly during field audits/closings)
  ├── 3. Measured              (Quantified via telemetry, production logs, or benchmarks)
  └── 4. Tested                (Validated by automated unit/integration test suites)

[ Implementation State ]
  ├── 5. Implemented in Prototype (Functioning in client-side reference demonstrator)
  └── 6. User-Reported         (Reported by stakeholder during user interviews)

[ Forward-Looking / Hypothesis ]
  ├── 7. Inferred              (Logically derived from system constraints)
  ├── 8. Proposed              (Architectural recommendation awaiting deployment)
  └── 9. Not Verified          (Unconfirmed assumption flagged for future research)
```

**Rule of Integrity:** A proposal or architectural diagram must *never* be transformed into a verified implementation claim without passing an automated test or production measurement.

---

## 3. FAIR Data Implementation in Synthetic Demos
- **Findable:** Each synthetic entity has a permanent schema identifier (`SyntheticReservation`, `SyntheticPOSTransaction`).
- **Accessible:** Client-side execution with zero authentication walls, API paywalls, or private VPC dependencies.
- **Interoperable:** Conforms to ISO 8601 UTC datetimes, standard integer cents, and JSON serialization.
- **Reusable:** Parameterized Mulberry32 PRNG (Seed 42) ensures deterministic replication across any browser or Node.js environment.
