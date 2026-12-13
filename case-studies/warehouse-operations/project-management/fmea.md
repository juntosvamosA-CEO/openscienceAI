# FMEA — Storage Decision & Governance

**Scope:** Stow location selection, slotting recommendations, autonomy gates, productivity views.  
**Tag:** (M) FMEA methodology · (N) applied to proposed AI-augmented flows.

Scale: Severity (S) 1–10, Occurrence (O) 1–10, Detection (D) 1–10, RPN = S×O×D (illustrative, not calibrated).

| ID | Failure mode | Effect | S | Cause | O | Controls | D | RPN | Action |
|----|--------------|--------|---|-------|---|----------|---|-----|--------|
| F-01 | Recommend infeasible location | Mis-slot, pick failure | 8 | Volume-only heuristic | 4 | Hard constraints W04 | 2 | 64 | Keep constraint tests in CI |
| F-02 | Auto-apply without approval | Wrong inventory placement | 9 | L4 enabled | 2 | L3 cap W12 | 1 | 18 | Block L4/L5 |
| F-03 | PLC / equipment write-back | Safety incident | 10 | Rogue integration | 1 | No connectors | 1 | 10 | Architecture review |
| F-04 | Individual performance ranking | HR harm, grievance | 8 | Raw KPI dashboard | 5 | W06 disclaimer, no leaderboard | 3 | 120 | DPIA before production |
| F-05 | Stale occupancy data | Bad rank list | 6 | Event lag | 5 | W03 timestamps, TO VALIDATE sync | 4 | 120 | Pilot shadow mode |
| F-06 | GenAI hallucinated SOP | Unsafe procedure | 7 | External LLM | 3 | W11 local corpus only | 2 | 42 | Corpus approval workflow |
| F-07 | Congestion ignored | Aisle gridlock | 6 | Rank without congestion | 4 | congestionScore in rank | 3 | 72 | W08 arm D validation |
| F-08 | Exception not audited | Repeat incidents | 5 | Missing log | 4 | W07 history | 2 | 40 | E2E exception test |
| F-09 | False pick inefficiency claim | Wrong investment | 4 | Premature optimize | 3 | W05 framing | 2 | 24 | Diagnose gates §7 |
| F-10 | Re-identification in docs | Privacy harm | 7 | Naming facility | 2 | Anonymization policy | 2 | 28 | Editorial review |

---

## Review cadence

| Event | Action |
|-------|--------|
| New autonomy level proposed | Re-score F-02, F-03 |
| Production pilot charter | Re-score F-04, F-05 |
| Corpus update | Re-score F-06 |

Link: [`risk-register.md`](risk-register.md) · [`../governance/responsible-ai.md`](../governance/responsible-ai.md).