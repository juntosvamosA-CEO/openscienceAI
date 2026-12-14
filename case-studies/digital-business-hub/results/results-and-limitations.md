# Results & Limitations — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-RES-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Engagement maturity statement

This case study documents **solution design, architecture, and delivery planning** (Phases 9–10) for Client Helix. **No production deployment** of the hub in Client Helix tenant is claimed in the OpenscienceAI portfolio repository.

| Maturity layer | Status |
|----------------|--------|
| Discovery observation (fragmented Sheets) | Documented — EVID-HUB-001 (`Directly Observed` in consulting context; formal inventory Pending) |
| Architecture & ADRs (Option B baseline) | **Designed** — ADR-HUB-001 through 004 |
| Project management dossier (Phase 10) | **Authored** — this release |
| Pilot / UAT execution | **Pending** |
| Measured operational outcomes | **Pending** — hypotheses only |

---

## 2. Documented results (what exists today)

| Result | Classification | Notes |
|--------|----------------|-------|
| Workspace-first target architecture agreed in design engagement | Proposed / design acceptance | Not production verified |
| Explicit exclusion of Looker, BigQuery, Cloud Run, standalone CRM | Implemented in documentation | ADR-HUB-001 |
| CRM-lite data model and workflow specifications | Designed | architecture/ |
| FMEA on import, consent, concurrency, quotas | Designed | project-management/fmea.md |
| Synthetic TCO comparison Options A–D | Illustrative only | No measured savings |
| Responsible AI guardrails for Phase 4 | Proposed | governance/responsible-ai.md |

---

## 3. Hypotheses (unsupported until pilot)

| Hypothesis | Risk if stated as fact |
|------------|------------------------|
| Weekly reporting reduced from ~6–8 h to &lt; 15 min review | Overstates benefit without time study |
| Lead alert within 2 minutes | Design target only (EVID-HUB-002) |
| 12+ disconnected Sheets | Discovery estimate Pending inventory |
| 24–48 h lead latency | Timestamp audit Pending |
| Positive 3-year ROI for Option B | Sensitive model may still be negative at measured benefit |

These appear in README and business case **only** with Pending/hypothesis labeling.

---

## 4. Technical limitations (inherent)

| Limitation | Impact |
|------------|--------|
| Google Sheets not ACID | Concurrent write / formula drift |
| Apps Script 6 min / quota caps | Large imports need chunking |
| ~10M cell workbook limit | Long-horizon archival required |
| AppSheet security ≠ database RLS | Hidden rows misleading |
| Marketing attribution | Approximate without UTM discipline |
| WooCommerce/plugin stack unverified | Integration template may need adjustment |

---

## 5. Organizational limitations

| Limitation | Impact |
|------------|--------|
| Discovery workshop **proposed, not completed** | KPI and RACI may drift |
| Marketing agency CSV SLA not yet contractual | Stale dashboards |
| Small team capacity | Phase 4 AI may be deferred |

---

## 6. Portfolio prototype boundary

OpenscienceAI may implement synthetic laboratory features elsewhere in `src/` for portfolio demonstration. That code is **not** evidence of Client Helix production behavior unless separately classified in [`evidence.json`](evidence.json).

---

## 7. Future work

1. Complete 60–90 min discovery workshop or formal waiver.  
2. Execute pilot per [`../validation/experimental-protocol.md`](../validation/experimental-protocol.md).  
3. Run UAT and update acceptance matrix.  
4. Complete DPIA before production PII scale-up.  
5. Revisit Option D triggers if volume or compliance demands.

---

## 8. References

- [`evidence.json`](evidence.json) · [`acceptance-matrix.md`](acceptance-matrix.md)  
- [`../project-management/charter.md`](../project-management/charter.md)