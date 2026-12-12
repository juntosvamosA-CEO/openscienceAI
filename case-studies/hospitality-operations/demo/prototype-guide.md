# Interactive Reference Prototype Guide

## 1. Overview
The interactive demonstrator is an independent, browser-based implementation of the Hospitality Operations Intelligence reference architecture. It requires zero cloud databases, credentials, or paid API keys.

---

## 2. Operational Modules & Test Scenarios

### Module A — Daily Closing Dashboard
- **Inputs:** Synthetic PMS folios, POS transactions, Payment Terminal batch slips.
- **Engine:** `src/features/hospitality/engines/reconciliationEngine.ts`
- **Output:** Exact cent totals, POS-to-PMS variance, Acquirer desync alerts, and automated exception attribution.

### Module B — Breakfast Demand Planning (FoodOps Sub-System)
- **Inputs:** Multi-occupancy room records, entitlement flags, date boundaries.
- **Engine:** `src/features/hospitality/engines/breakfastEngine.ts`
- **Output:** Total in-house guests, contracted breakfasts, estimated walk-in count, 5% kitchen buffer prep covers, and dynamic cancellation tracking.

### Module C — Late Arrival Detection
- **Inputs:** Confirmed arrivals, simulated clock, guarantee status.
- **Engine:** `src/features/hospitality/engines/lateArrivalEngine.ts`
- **Output:** Triage queue sorted by urgency (Critical, Medium, Low), handling midnight rollovers and pre-cutoff afternoon states.

### Module D — Workflow & Audit Trail
- **Inputs:** 7-stage state machine, SHA-256 cryptographic chain.
- **Engine:** `src/features/hospitality/engines/workflowEngine.ts`
- **Output:** Simulated in-memory SHA-256 hash-chained audit log with simulated human duty manager sign-off (demonstrates audit-chain structure; not tamper-resistant enterprise storage).

### Module E — Management Intelligence
- **Inputs:** Consolidated daily totals.
- **Engine:** `src/features/hospitality/engines/kpiEngine.ts`
- **Output:** Occupancy %, ADR, RevPAR, and TrevPAR with clickable formula definitions.

---

## 3. Seeded Reproducibility (Mulberry32)
By parameterizing the PRNG with a seed (`Seed = 42`), every reviewer obtains identical datasets:
```typescript
const dataset = generateSyntheticHospitalityData('balanced', 42);
```
Reviewers can toggle to `Seed = 101` in the UI to confirm that algorithmic logic holds across distinct generated scenarios.
