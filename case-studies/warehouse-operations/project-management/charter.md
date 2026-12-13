# Project Charter — AI-Augmented Warehouse Operations

| Field | Value |
|-------|--------|
| Project name | AI-Augmented Warehouse Operations (portfolio reference) |
| Type | Independent field-based engineering concept |
| Sponsor (portfolio) | OpenscienceAI portfolio owner |
| Facility context | Highly automated European e-commerce fulfillment environment (anonymized) |
| Immersion anchor | August 2026 operational immersion |
| Production sponsor | **Not established** in this repository |

---

## Problem statement

High automation does not eliminate human decision load. **OBSERVED** asymmetry: picking is scanner-guided; stow requires search for feasible storage. **REPORTED** productivity targets (exact rates withheld from public derivatives) may ignore occupancy and exception context.

---

## Objectives

| # | Objective | Success criteria (portfolio) |
|---|-----------|------------------------------|
| O1 | Document sanitized field blueprint | 18-section blueprint + evidence register |
| O2 | Implement testable synthetic laboratory | W01–W12 + Vitest/E2E green |
| O3 | Demonstrate constrained slotting & simulation | EVID-WH-004, EVID-WH-005 |
| O4 | Govern autonomy & worker analytics | L3 cap, W06 disclaimers |
| O5 | Prepare pilot **design** (not execution) | Pilot gates documented |

**Out of scope:** Live WMS integration, measured ROI claims, management sign-off.

---

## Methodology classification

| Activity | Tag |
|----------|-----|
| August 2026 gemba and trainer dialogue | (H) |
| DMAIC, SIPOC, BPMN, FMEA framing | (M) |
| Synthetic twin, W08 experiments, W10 scenarios | (N) |

---

## Deliverables

| Deliverable | Location | Status |
|-------------|----------|--------|
| Field blueprint | research/field-blueprint.md | Done |
| Architecture & autonomy | architecture/ | Done |
| Playbook W01–W12 | implementation/playbook/ | Done |
| Validation package | validation/ | Done |
| Workbench prototype | src/features/warehouse | Implemented |

---

## Assumptions & constraints

- Synthetic data only in public demo.  
- No vendor or client identifiers in docs.  
- Evidence accuracy per AGENTS.md classifications.

---

## Authority

Portfolio owner approves publication. Production deployment authority **Pending** external sponsor.

---

## References

- [`wbs-roadmap.md`](wbs-roadmap.md)  
- [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../results/evidence.json`](../results/evidence.json)