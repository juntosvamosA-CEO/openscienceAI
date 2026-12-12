# Testing Strategy & Quality Assurance

## 1. Test Levels & Execution

```
[ Security & Privacy Audit ] ──► Zero PII, phone, card, or brand leakage
               ▲
[ Integration & Chaining ]  ──► SHA-256 hash linkage, workflow state machines
               ▲
[ Business Logic Engines ]  ──► Date boundaries, cancellations, midnight rollover
               ▲
[ Mathematical Primitives ] ──► Integer-cent arithmetic, divide-by-zero guards
```

---

## 2. Test Execution Command
```bash
npm test
```

## 3. Test Matrix

Run `npm test` for authoritative current totals. Per-file counts below are descriptive and may drift:

| Suite | File | Focus | Tests |
| :--- | :--- | :--- | :--- |
| **Reconciliation** | `tests/features/hospitality/reconciliation.test.ts` | Currency math, variance attribution, duplicates, date mismatches | 9 |
| **Breakfast** | `tests/features/hospitality/breakfast.test.ts` | Date boundaries, multi-occupancy, dynamic cancellations, inverted dates | 6 |
| **Late Arrival** | `tests/features/hospitality/late-arrival.test.ts` | Cutoff filtering, urgency ranking, midnight rollover (22:30 -> 01:30) | 5 |
| **Workflow** | `tests/features/hospitality/workflow.test.ts` | 7-stage state machine, SHA-256 hash chaining, idempotency, XSS sanitization | 5 |
| **KPI Engine** | `tests/features/hospitality/kpi.test.ts` | Divide-by-zero safety, zero occupancy ADR, RevPAR formulas | 4 |
| **Determinism** | `tests/features/hospitality/synthetic-data.test.ts` | Mulberry32 PRNG seed invariance | 2 |
| **Privacy Audit** | `tests/security/privacy-audit.test.ts` | Zero emails, PANs, phone numbers, vendor brands, anonymized IDs | 6 |
