# Research Problem Formulation & Lifecycle

Following the **NASA Open Science 101 Research Lifecycle**:

## 1. Problem
Hotel operations in Europe face friction arising from fragmented, heterogeneous operational software. Even when modern cloud PMS and POS tools exist, they operate in silos, requiring frontline staff to execute manual spreadsheet reconciliations, hand-copied breakfast manifests, and informal handover notes.

## 2. Research Questions
1. **RQ-1 (Determinism):** Can cross-system hotel financial closing and exception attribution be executed 100% deterministically using standardized data contracts without introducing database synchronization deadlocks?
2. **RQ-2 (Privacy by Design):** How can operational intelligence and forecasting be achieved while strictly adhering to GDPR Article 25 (Data Minimization) and European hospitality registration laws (*Bundesmeldegesetz*)?
3. **RQ-3 (Human-AI Governance):** Can generative AI assistance improve duty manager briefing speed without introducing unauthorized financial execution risks?

## 3. Existing Evidence & Gaps
- `[Directly Observed]` Direct field observations of duty manager shift closings confirmed manual spreadsheet consolidation across PMS folios, POS reports, and card terminal batch slips created recurring reconciliation friction and copy-paste risk. *(Note: No formal time-and-motion study was conducted; quantitative baseline labor duration remains `Pending` formal measurement.)*
- `[Directly Observed]` Kitchen breakfast preparation relied on static occupancy printouts that omitted multi-occupancy room ratios, afternoon cancellations, and departure date boundaries, leading to morning shortages or overproduction. *(Exact waste/shortage volume remains `Pending` production telemetry.)*

## 4. Architectural Hypotheses
- **H-1:** Enforcing integer-cent data contracts at the integration layer eliminates financial rounding discrepancies down to €0.00 (`Tested` in synthetic prototype via `reconciliation.test.ts`; production impact `Proposed`).
- **H-2:** Stripping guest PII at the integration layer preserves GDPR Article 25 compliance without degrading operational triage accuracy (`Proposed` at architectural level; synthetic fixture non-PII verified in `privacy-audit.test.ts`).
- **H-3:** A read-only circuit breaker on AI models prevents hallucinations from corrupting ledger folios (`Proposed` architectural guardrail; deterministic state machine gate verified in `workflow.test.ts`).
