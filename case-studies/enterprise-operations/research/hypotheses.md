# Research Hypotheses — Enterprise Operations Intelligence

**Program:** Enterprise Operations Intelligence (synthetic reference).  
**Evidence linkage:** Claims map to `EVID-EO-*` in [`../results/evidence.json`](../results/evidence.json).

---

## H-EO-01 — Context assembly reduces swivel-chair time

**Statement:** When read-only CRM and ITSM context is assembled into a single assist card (L1), agents spend less time on tab archaeology than when using disconnected point tools.

**Status:** Proposed — requires authorized time-motion study in a pilot.  
**Falsification:** No statistically significant reduction in observed navigation events vs control week.  
**Prototype path:** E04 + E11 synthetic event counters.

---

## H-EO-02 — Grounded retrieval lowers policy version errors

**Statement:** Queue-scoped knowledge with explicit version metadata reduces incorrect policy citations versus unstructured full-text search.

**Status:** Proposed.  
**Falsification:** QA rubric shows equal or higher policy-error rate vs baseline.  
**Prototype path:** E05 retrieval with tenant partition filters (`TEN-AURORA` / `TEN-BOREALIS`).

---

## H-EO-03 — L3 prepare improves data quality without auto-write risk

**Statement:** Pre-filled ITSM fields (L3) increase field completeness on first submit while keeping mutation risk at zero until human confirmation.

**Status:** Proposed.  
**Falsification:** Higher rework rate from invalid prepared payloads.  
**Prototype path:** E12 gateway validation schemas.

---

## H-EO-04 — Approval-gated L4 is auditable and coach-trusted

**Statement:** Supervisors approve L4 executes when correlation ids tie assist suggestion → gateway receipt → SoR ack in one view.

**Status:** Proposed.  
**Falsification:** Approvers bypass workflow or audit gaps appear in sampled tickets.  
**Prototype path:** E14 lifecycle tests.

---

## H-EO-05 — Tenant isolation prevents cross-client retrieval bleed

**Statement:** Hard tenant filters on corpus indices and integration credentials prevent Aurora articles appearing in Borealis sessions.

**Status:** Proposed; critical safety hypothesis.  
**Falsification:** Any cross-tenant artifact in evaluation harness.  
**Prototype path:** E02 + E16 negative tests.

---

## H-EO-06 — Shadow evaluation predicts offline replay rankings

**Statement:** Assist variants that win offline golden-set replay correlate with coach acceptance in shadow mode (directional only; no % claimed).

**Status:** Proposed.  
**Falsification:** Rank inversion between offline and shadow leaderboards.  
**Prototype path:** E13 protocols.

---

## H-EO-07 — Integration product pattern scales per client faster than bespoke scripts

**Statement:** Apigee-style API products (**TARGET**) reduce duplicate connector code across clients compared to ad-hoc scripts.

**Status:** Inferred from integration program patterns — not measured here.  
**Falsification:** Equal or lower delivery velocity in comparable Marco 2 milestones.

---

## H-EO-08 — FinOps visibility changes model routing decisions

**Statement:** Per-tenant token and minute telemetry (E15) enables informed tradeoffs between model tiers without surprise invoices.

**Status:** Proposed.  
**Falsification:** Stakeholders ignore telemetry; costs unexplainable post-pilot.

---

## Testing matrix

| Hypothesis | Unit tests (future) | Pilot instrument | Marco gate |
|------------|---------------------|------------------|------------|
| H-EO-01 | integration read mocks | navigation telemetry | 3 |
| H-EO-02 | retrieval partition | QA rubric | 3 |
| H-EO-03 | schema validation | field completeness | 4 |
| H-EO-04 | approval state machine | audit sample | 5 |
| H-EO-05 | tenancy negative | pen test | 1 |
| H-EO-06 | replay harness | shadow board | 6 |
| H-EO-07 | N/A | engineering retrospective | 2 |
| H-EO-08 | cost aggregation | FinOps review | 7 |