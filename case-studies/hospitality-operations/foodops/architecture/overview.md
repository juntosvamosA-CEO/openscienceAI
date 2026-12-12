# Architecture Overview — FoodOps Reference vs Proposed Microsoft Target

| Concern | Proposed enterprise | Local reference |
|---------|---------------------|-----------------|
| Transaction store | Dataverse | Versioned JSON snapshot / in-memory state |
| Apps | Canvas + model-driven | React FoodOpsWorkbench |
| Automation | Power Automate FL-01–10 | Domain orchestration + outbox |
| PMS/POS | Authorized connectors | Synthetic adapters |
| AuthZ | Entra / Dataverse roles | Simulated role switch (not security-grade) |

See ADR-0008.
