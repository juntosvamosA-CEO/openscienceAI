# SIPOC — Stow and Pick (Anonymized Facility)

**Tag:** (M) SIPOC · (H) process shape from August 2026 immersion.

---

## Stow SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Inbound decant stations | Tote/container with SKU identity | Operator searches aisle structure for feasible bin → confirm scan | Occupancy updated; tote cleared | WMS/WES (external), transport system, team leader, problem solver |
| Prior shift slotting outcomes | Zone congestion state | | Stow task complete event | Control room pacing |
| Master data (dims/restrictions) | Safety rules | | | |

**Supplier notes:** Synthetic master data in W02; production interfaces **Pending**.

---

## Pick SIPOC

| S | I | P | O | C |
|---|---|---|---|---|
| Outbound order release | Pick tour queue | Scanner-directed sequential pick at bins | Picked units to pack buffer | WMS pick engine (external), pack stations |
| Inventory records | Location IDs | | Pick confirm events | Control room on exceptions |
| Slotting / forward pick | Handheld UI | | | Problem solvers |

---

## SIPOC — Control room exception coordination

| S | I | P | O | C |
|---|---|---|---|---|
| Floor scanners | Exception alerts | Triage, reroute, escalate | Resolved exception log | Operators, team leaders, maintenance |
| Transport backlog signals | KPI boards (qualitative) | | Restored flow | IT support |

---

## Portfolio intelligence overlay (N)

| Process step | W module augmentation |
|--------------|----------------------|
| Pre-stow feasibility | W03 occupancy, W04 rank |
| Exception | W07 lifecycle |
| Shift review | W01 snapshot, W06 context rates |
| Policy what-if | W08 simulation |

BPMN detail: [`bpmn.md`](bpmn.md).