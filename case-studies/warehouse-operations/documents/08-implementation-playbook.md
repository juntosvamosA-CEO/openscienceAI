# Implementation Playbook — Pointer Document

> **WH-DOC-008** · Version 1.0 · 2026-12-13  
> **Classification:** Pointer to primary artifact

---

## Primary Artifact

| Resource | Path |
|----------|------|
| Playbook index | [`../implementation/playbook/README.md`](../implementation/playbook/README.md) |
| Chapters 01–12 | [`../implementation/playbook/chapter-01.md`](../implementation/playbook/chapter-01.md) through `chapter-12.md` |

---

## Playbook Chapters

| Chapter | Module | Topic |
|---------|--------|-------|
| 01 | W01 | Control Room — unified operational snapshot |
| 02 | W02 | Warehouse Model — domain types, geometry, seed state |
| 03 | W03 | Storage Intelligence — zone occupancy summaries |
| 04 | W04 | Dynamic Slotting — constrained feasible-location ranking |
| 05 | W05 | Picking Analysis — diagnostic framing (not optimization) |
| 06 | W06 | Productivity — context-adjusted views with disclaimers |
| 07 | W07 | Exceptions — lifecycle management and audit |
| 08 | W08 | Simulation — paired CRN arms A–D |
| 09 | W09 | Capacity Forecast — peak planning assumptions |
| 10 | W10 | BI / Sensitivity — economic scenario exploration |
| 11 | W11 | Knowledge Assistant — SOP retrieval without external LLM |
| 12 | W12 | Governance — autonomy cap, approval workflows, role boundaries |

---

## Source Code

| Component | Path |
|-----------|------|
| Application engines | `src/features/warehouse/application/` |
| Domain core | `src/features/warehouse/domain/` |
| Fixtures & seed | `src/features/warehouse/fixtures/` |
| Workbench UI | `src/features/warehouse/components/` |
| Test suites | `tests/features/warehouse/` |

---

## Related Documents

- [07 Architecture Blueprint](07-architecture-blueprint.md) — architecture layers the playbook implements
- [13 Validation & Experimental Results](13-validation-experimental-results.md) — verification of modules
- [Document Library Index](README.md)
