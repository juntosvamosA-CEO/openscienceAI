# Publication-Readiness & Confidentiality Checklist

Before publishing, deploying, or sharing this repository publicly, the portfolio owner must verify the following 10 mandatory checkpoints:

- [x] **1. Complete Client Anonymity:** Verify no real commercial hotel brand names, parent company identities, physical property addresses, or city locations are disclosed anywhere in the repository.
- [x] **2. Complete Guest & Staff PII Exclusion:** Ensure zero real guest names, passport numbers, email addresses, or phone numbers are present. All records must use synthetic tokens (e.g., `Guest A-101`).
- [x] **3. Complete Payment Card Data Exclusion:** Ensure no live or test credit card PANs, CVVs, or cardholder names are included.
- [x] **4. Zero Secrets in Git History:** Verify `.gitignore` excludes `.env`, `*.pem`, `*.key`, and credentials. Verify that `git log` contains no committed secrets.
- [x] **5. Epistemic Evidence Classification:** Verify every claim or performance benchmark is explicitly categorized using the NASA Open Science evidence taxonomy (no unverified claims presented as facts).
- [x] **6. Reproducibility & Determinism:** Verify that the Mulberry32 PRNG (Seed 42) produces identical test fixtures across environments.
- [x] **7. Currency Math Accuracy:** Verify all financial calculations utilize integer-cents arithmetic (`lib/currency.ts`) to avoid floating-point drift.
- [x] **8. Simulation Disclaimers Visible:** Ensure prominent disclaimers indicate the demonstrator operates on synthetic data and simulates human sign-off without external side effects.
- [x] **9. Automated Test Suite Green:** Run `npm test` and verify that 100% of unit and security tests pass.
- [x] **10. Owner Explicit Publication Sign-off:** Never push to GitHub, connect production hosting, or publish without explicit owner approval.
