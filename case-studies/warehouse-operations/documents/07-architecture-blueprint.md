# Architecture Blueprint — Pointer Document

> **WH-DOC-007** · Version 1.0 · 2026-12-13  
> **Classification:** Pointer to primary artifacts

---

## Primary Artifacts

| Resource | Path |
|----------|------|
| Architecture overview | [`../architecture/overview.md`](../architecture/overview.md) |
| C4 context diagram | [`../architecture/c4-context.md`](../architecture/c4-context.md) |
| Autonomy model (L0–L5) | [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md) |
| Data model | [`../architecture/data-model.md`](../architecture/data-model.md) |
| PDF export | [`../exports/Warehouse-Technical-Blueprint.pdf`](../exports/Warehouse-Technical-Blueprint.pdf) |
| Editable export | [`../exports/Warehouse-Technical-Blueprint.md`](../exports/Warehouse-Technical-Blueprint.md) |

---

## Architecture Summary

The reference architecture is a six-layer model for a synthetic fulfillment intelligence laboratory:

| Layer | Name | Implementation status |
|-------|------|-----------------------|
| A | Systems of record (external WMS/WES/WCS) | Assumed only; no connectors (EVID-WH-009) |
| B | Event & state fabric | Synthetic fixtures (`seedState.ts`, commands, local snapshot) |
| C | Warehouse digital model | W02 + domain types, graph, geometry |
| D | Workflow automation | W04 slotting, W07 exceptions, governance approvals |
| E | BI & control room | W01, W09, W10 |
| F | Governed AI assistance | W11 knowledge, explain text on W04 |

**Key design decisions:**
- **Control room as first AI interface:** Operators and supervisors interact with recommendations here — not silent auto-slotting (EVID-WH-003).
- **Autonomy cap L3:** Human-approved actions only; L4/L5 blocked by governance gates (EVID-WH-006).
- **GenAI as interface layer:** Explain, retrieve, narrate — not replace deterministic optimization (EVID-WH-012).

---

## Related Documents

- [10 Process Engineering Dossier](10-process-engineering-dossier.md) — process flows the architecture serves
- [08 Implementation Playbook](08-implementation-playbook.md) — W01–W12 build chapters
- [Document Library Index](README.md)
