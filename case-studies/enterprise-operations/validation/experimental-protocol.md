# Experimental Protocol — Assist Evaluation

**Module:** E13 Agent Evaluation Lab (EVID-EO-012).

---

## Design

| Arm | Description |
|-----|-------------|
| Control | No assist (or status quo tools — external) |
| Treatment A | L1 context only |
| Treatment B | L1 + L2 grounded recommendations |

Assignment: queue-day or agent cohort randomization — **sponsor protocol**; not run in repo.

---

## Offline replay

1. Curate golden transcripts (synthetic in portfolio).  
2. Replay through assist pipelines with fixed `SEED`.  
3. Score: citation correctness, policy-block triggers, forbidden mutation attempts.

```mermaid
flowchart LR
  GOLD[Golden set] --> REPLAY[Deterministic replay]
  REPLAY --> SCORE[Scoring rubric]
  SCORE --> BOARD[Leaderboard]
```

---

## Shadow mode

Coaches view suggestions **not** shown to agents; record would-have-accepted judgments.

---

## Ethics

No deception of end customers; shadow is internal-only. Production ethics review Pending (GAP-EO-003).