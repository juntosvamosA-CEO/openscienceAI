# C4 Context (Mermaid process flow — not formally validated BPMN)

```mermaid
flowchart LR
  Crew[Crew / Manager] --> FO[FoodOps Reference App]
  FO --> PMS[Synthetic PMS Adapter]
  FO --> POS[Synthetic POS Adapter]
  FO --> DOC[Synthetic Document Store]
  FO --> OUT[Simulated Notifications]
  FO -. proposed mapping .-> M365[Microsoft 365 / Power Platform Target]
```
