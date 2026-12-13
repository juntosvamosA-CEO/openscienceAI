# Historical Design Choices vs Portfolio Implementation

**Purpose:** Separate what was framed in the **July 2026 independent strategic blueprint** from what this OpenscienceAI repository actually implements, tests, or claims.

| Dimension | July 2026 historical blueprint | OpenscienceAI Phase 9 portfolio |
|-----------|--------------------------------|----------------------------------|
| Authority | Personal strategic proposal; not corporate approval | Documentation + synthetic reference (Implemented / Tested in Phase 9 / 9.1; live connectors Pending) |
| Tenants | Abstract multi-client BPO pattern | `TEN-AURORA`, `TEN-BOREALIS` synthetic fixtures only |
| Google Cloud | **Target** mapping (CCAI, Gemini, ADK, Apigee, etc.) | No live GCP project; diagrams labeled TARGET |
| Client systems | CRM / ITSM / ERP remain client-owned | Simulated event stubs in future `fixtures/` |
| Autonomy | L1 Assist → L4 Execute **with approval** | Portfolio will cap unsupervised execute; L4 gated |
| Pilot scope | One op, one queue, one language, one KB domain, one integration, ~20–50 agents, 6–8 weeks | **Design parameters only** — not executed in repo |
| Roadmap | Marco 0–7 | Documented; not a program plan with dates |
| Evidence | Professional observations of fragmented assist tools | `evidence.json`; **Directly Observed** used sparingly |
| Metrics | No committed AHT, FCR, CSAT, or savings % | Sensitivity **models** without baseline measurements |

---

## Historical choices locked in July 2026 (do not retroactively “deploy”)

1. **Intelligence layer ownership:** Provider operates cross-client operational intelligence; clients keep authoritative transactional records.
2. **Assist-first, execute-last:** Default posture L1–L2; L3 prepares mutations; L4 never silent for financial, identity, or contractual writes.
3. **Single integration pilot:** Prove one read-heavy + one write-with-approval path before expanding connector surface.
4. **Knowledge domain isolation:** One approved corpus per pilot queue; no cross-client retrieval without explicit tenancy filters.
5. **Human-in-the-loop for tool calls:** MCP-inspired gateway pattern with policy, audit, and dual-control for high-risk tools.
6. **Evaluation before scale:** Offline transcript replay + shadow mode before widening agent population.

---

## New portfolio implementation details (Phase 9+)

| Item | Rationale |
|------|-----------|
| E01–E16 module taxonomy | Aligns warehouse W01–W12 pattern to enterprise ops domains |
| `module-manifest.json` | Traceability for future Vitest and E2E |
| Synthetic queue/case generators | Deterministic seed; no production exports |
| Local keyword knowledge retrieval | Mirrors W11 pattern — no mandatory external LLM for public demo |
| Evidence register `EVID-EO-*` | GOV-005/006 compliance; no inflated categories |
| Export bundle markdown | Executive, technical blueprint, PM dossier consolidation |

---

## Explicit non-decisions

- **Not chosen:** Replace client CRM/ITSM with provider datastore.  
- **Not chosen:** Unsupervised generative replies to end customers in pilot.  
- **Not chosen:** Commingle Aurora and Borealis training or retrieval indices.  
- **Not chosen:** Publish numeric ROI or satisfaction improvements without measurement (EVID-EO-010).

---

## References

- [`strategic-blueprint.md`](strategic-blueprint.md)  
- [`../architecture/google-reference.md`](../architecture/google-reference.md)  
- [`../results/evidence.json`](../results/evidence.json)