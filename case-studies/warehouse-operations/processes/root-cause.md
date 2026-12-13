# Root Cause Analysis — Stow Search Waste

**Method:** Fishbone (Ishikawa) + 5-Why framing. **Tag:** (M) RCA · (H) problem from immersion · (N) synthetic validation.

---

## Fishbone categories

| Category | Contributors | Evidence |
|----------|--------------|----------|
| Method | No ranked feasible list; zone-only hints | OBSERVED |
| Machine/software | WMS may not expose real-time free bin | TO VALIDATE |
| Material | SKU dimension diversity, restrictions | OBSERVED (qualitative) |
| Manpower | Training on search heuristics | REPORTED difficulty of targets |
| Measurement | Raw rate KPIs without context | REPORTED |
| Environment | Congestion, multi-level travel | OBSERVED |

---

## 5-Why (illustrative — not proven production rates)

1. **Why** long stow cycle? → Operator walks multiple bays before success.  
2. **Why** multiple bays? → Several candidates fail hard fit.  
3. **Why** fail fit? → Occupancy and dimensions not visible until at bin.  
4. **Why** not visible? → Intelligence at L0–L1 maturity.  
5. **Why** accept L0? → Picking automation prioritized; stow decision left human.

**Stopping rule:** Stop at system/policy level — **not** individual operator blame.

---

## Countermeasures (linked)

| Cause cluster | Countermeasure | Module |
|---------------|----------------|--------|
| Low visibility | Occupancy summaries | W03 |
| Feasibility errors | Hard-constraint rank | W04 |
| Congestion | Score + simulation arm D | W08 |
| Unfair KPIs | Context adjustment | W06 |
| Repeat exceptions | Audited workflow | W07 |

FMEA: [`../project-management/fmea.md`](../project-management/fmea.md).