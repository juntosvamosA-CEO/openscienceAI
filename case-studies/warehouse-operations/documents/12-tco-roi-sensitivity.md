# TCO & ROI Sensitivity — Pointer Document

> **WH-DOC-012** · Version 1.0 · 2026-12-13  
> **Classification:** Pointer to primary artifact  
> **⚠ SYNTHETIC / ILLUSTRATIVE:** All numeric scenarios are synthetic. No measured facility performance, approved budgets, or realized ROI (EVID-WH-010).

---

## Primary Artifact

| Resource | Path |
|----------|------|
| TCO / ROI sensitivity (expanded) | [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) |
| Business case | [`../project-management/business-case.md`](../project-management/business-case.md) |
| BI sensitivity engine | [`../../../src/features/warehouse/application/businessIntel.ts`](../../../src/features/warehouse/application/businessIntel.ts) |

---

## What the Expanded TCO Document Contains

The in-place expanded `tco-roi-sensitivity.md` now includes:

1. **Transparent formulas** matching the `businessIntel.ts` engine: `laborGain`, `failGain`, `net`, `payback`
2. **Conservative / Base / Optimistic scenario tables** with every input parameter and computed output — all labeled `⚠ SYNTHETIC`
3. **CAPEX / OPEX / TCO structure** with illustrative line items
4. **Sensitivity ranking** of which levers matter most
5. **Limitations** and decision-use guidance

---

## Related Documents

- [05 Business Case](05-business-case.md) — qualitative logic chain
- [06 Feasibility Study](06-feasibility-study.md) — go/no-go with economic lens
- [Document Library Index](README.md)
