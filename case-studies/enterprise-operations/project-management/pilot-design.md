# Pilot Design — Historical July 2026 Parameters

**Status:** Design only. **Not** executed in OpenscienceAI (EVID-EO-006).

---

## Scope envelope

| Dimension | Parameter |
|-----------|-----------|
| Operations | Single operation (one geographic or logical site) |
| Queue | One queue type (e.g., retail chat **or** field voice — not both) |
| Language | One language (pilot design assumed `en-US`) |
| Knowledge domain | One corpus partition per tenant policy |
| Integration | One read-only context product + one L4 write template |
| Agents | Approximately **20–50** |
| Calendar | **6–8 weeks** of instrumented operation after shadow week |

Synthetic illustration: `TEN-AURORA` queue `AUR-RET-CHAT-EN` **or** `TEN-BOREALIS` `BOR-FLD-VOICE-EN` — pick one for a real pilot, not both simultaneously in v1.

---

## Phases within pilot

| Week block | Activity | Autonomy cap |
|------------|----------|--------------|
| 0 | Shadow instrumentation, coach training | L0–L1 |
| 1–2 | Context card + L1 hints live | L1 |
| 3–4 | L2 recommendations + citations | L2 |
| 5–6 | L3 prepare on selected fields | L3 |
| 7–8 | L4 on same template with approvals | L4 |

---

## Instrumentation (minimum)

- Assist suggestion shown / accepted / overridden.  
- Integration latency and error class.  
- Approval queue time and rejection reasons.  
- **No** individual performance ranking in sponsor dashboards (responsible-AI).

Gates: [`../validation/pilot-gates.md`](../validation/pilot-gates.md).