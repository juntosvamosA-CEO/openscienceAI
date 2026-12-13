# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|----|------|------------|--------|------------|-------|
| R-EO-01 | Cross-tenant data leakage | M | Critical | Partition tests TISO-*; VPC-SC TARGET | Platform eng |
| R-EO-02 | Unsupervised generative reply to customer | M | High | Cap L2 in pilot; no L4 messaging | Product |
| R-EO-03 | Integration over-permissioned writes | M | High | Apigee scopes; L4 only | Integration |
| R-EO-04 | Approval fatigue / rubber-stamping | M | Med | UX + sampling audits | Ops QA |
| R-EO-05 | Model drift breaks citations | L | Med | E13 replay gates | ML ops |
| R-EO-06 | Cost overrun on CCAI/Gemini | M | Med | E15 telemetry | FinOps |
| R-EO-07 | Conflicting client policy on corpus | M | Med | Client A on corpus publish | Client PM |
| R-EO-08 | Inflated portfolio claims | L | High | EVID-EO-010; governance review | Portfolio owner |

Review cadence: each Marco gate.