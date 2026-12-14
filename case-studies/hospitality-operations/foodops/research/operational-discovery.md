# Operational Discovery — FoodOps 365

> **Document ID:** FOPS-RES-001 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Directly Observed (qualitative) + Owner-reported (SRC-FOPS-004).  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Discovery Context

The FoodOps initiative originated from firsthand operational immersion during employment within a European hospitality organization (2026 Q3–Q4). The portfolio owner worked within daily operational cycles across front desk, evening-to-night-audit handovers, end-of-day financial closing, and morning breakfast service planning.

This was not an external consulting engagement or a theoretical architecture exercise. The observations recorded below emerged from direct participation in operational work over an extended period.

**Source:** `SRC-FOPS-004` — owner-reported professional initiative context.  
**Evidence:** `EVID-FOPS-006` — operational immersion origin.

---

## 2. Discovery Methodology

The discovery followed a Lean Gemba approach: understanding operational value streams by being physically present where work happens. The methodology comprised:

1. **Direct observation** of daily workflows across F&B-adjacent departments.
2. **Participation** in operational tasks (not purely observational).
3. **Informal stakeholder conversations** with colleagues in front desk, kitchen, procurement, and finance roles.
4. **Management consultation** — F&B/breakfast planning friction was raised independently by management as an operational pain point.

### 2.1 What This Discovery Was

- Qualitative field observation grounded in professional presence.
- Identification of process handoff defects through lived experience.
- Documentation of pain points as observed by a participant-observer.

### 2.2 What This Discovery Was Not

- **Not a formal time-and-motion study.** No stopwatch measurements or cycle-time logs were recorded.
- **Not an instrumented process mining exercise.** No system logs were analyzed for bottleneck quantification.
- **Not an error rate survey.** No systematic counting of receipt shortfalls, invoice mismatches, or waste events was conducted.
- **Not a management-commissioned audit.** The initiative arose organically from operational presence and was subsequently supported by management interest.

---

## 3. Observed Operational Patterns

### 3.1 Recording Fragmentation

Daily F&B operations relied on multiple disconnected systems, each maintaining its own partial view of operational state:

- **PMS** held reservation data, cover aggregates, and guest profiles.
- **POS** recorded food and beverage sales, item-level transactions, and outlet totals.
- **Supplier communication** happened via phone, email, and delivery notes — separate from digital ordering records.
- **Stock records** (where maintained) were managed through manual logs or spreadsheets — not integrated with POS consumption data.

No single system provided a unified view of "what was ordered, what was received, what was sold, what should remain."

### 3.2 Manual Handoff Overhead

Information transfer between systems required manual extraction, reformatting, and re-entry:

- Cover counts for breakfast preparation were extracted from PMS reports as static printouts. These printouts did not dynamically update with same-day cancellations or multi-occupancy changes.
- Delivery receipt quantities were compared against paper copies of orders. Discrepancies were noted informally rather than through structured exception processes.
- POS sales were not systematically reconciled against recipe-based expected consumption. Theoretical consumption was not a tracked metric.

### 3.3 Delayed Exception Detection

When discrepancies occurred — a shortfall in a delivery, a mismatch between an invoice and what was received, an unexpected stock variance — the gap between the event and its detection was significant:

- Delivery shortfalls were sometimes discovered only when physical counts revealed lower-than-expected stock days later.
- Invoice discrepancies were discovered during accounts-payable processing, not at the time of receipt.
- POS-related consumption variances were not tracked at all in a structured manner.

### 3.4 Informal Exception Handling

When problems were identified, there was no structured mechanism for:

- Assigning ownership to a specific person for resolution.
- Setting due dates for follow-up.
- Attaching evidence (photos, notes, supplier communications).
- Tracking resolution through a defined lifecycle.
- Learning from patterns across repeated exceptions.

### 3.5 Management-Initiated Interest

Management independently raised F&B / breakfast planning friction as a practical operational pain point. This was not solicited by the portfolio owner — it emerged from organizational awareness of daily friction. Management expressed initial interest in addressing the problem through a structured initiative (October 2026).

**What is claimed:** Management expressed operational interest.  
**What is not claimed:** Formal project approval, budget allocation, go-live authorization, or measured outcomes.

---

## 4. Epistemic Boundaries

| Observation | Classification | Confidence |
|-------------|---------------|-----------|
| Recording fragmentation across PMS/POS/supplier/stock systems | Directly Observed | High (qualitative) |
| Manual handoff overhead between systems | Directly Observed | High (qualitative) |
| Delayed exception detection for delivery and invoice discrepancies | Directly Observed | High (qualitative) |
| Informal exception handling without structured lifecycle | Directly Observed | Medium (observed but not systematically measured) |
| Static breakfast planning lists not reflecting dynamic changes | Directly Observed | High (qualitative) |
| Management interest in addressing F&B friction | Owner-reported | Medium (attested, not formally documented) |
| Exact error rates, time loss, financial impact | **Not observed** | — |
| Formal budget authority or go-live decision | **Not observed** | — |

---

## 5. From Discovery to Research Questions

The operational observations led to five structured research questions documented in [`hypotheses.md`](hypotheses.md):

1. Can atomic domain commands eliminate partial ledger corruption? (From §3.3 — delayed exception detection)
2. Can POS cancellation reverse consumption without rewriting history? (From §3.1 — POS fragmentation)
3. Can breakfast suggestions avoid posting physical stock movements? (From §3.2 — static planning lists)
4. Can three-way matching prevent premature invoice approval? (From §3.3 — invoice mismatch detection)
5. Can outbox-pattern notifications be isolated from domain state? (From §3.1 — system integration)

Each hypothesis was subsequently tested in the reference prototype. See [`../documents/03-operational-research-report.md`](../documents/03-operational-research-report.md) for the full research synthesis.

---

*Document FOPS-RES-001. Governance: GOV-005, GOV-006, GOV-011.*
