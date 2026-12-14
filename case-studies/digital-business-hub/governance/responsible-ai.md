# Responsible AI & Governed Automation — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-GOV-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Phase** | 4 — Optimization & governed AI (not Phase 1 default) |

---

## 1. Scope

Client Helix baseline (Option B) is **deterministic automation first**: Apps Script validation, scheduled KPI rolls, AppSheet workflows. **Generative AI** is optional Phase 4 capability — never for arithmetic reconciliation, financial totals, or consent decisions ([`../../AGENTS.md`](../../../AGENTS.md) portfolio rule mirrored here).

---

## 2. Principles

| # | Principle | Implementation |
|---|-----------|----------------|
| P1 | **Human accountability** | Owner remains accountable for customer communications and KPI narrative |
| P2 | **Deterministic financial logic** | KPI formulas in Sheets — not LLM-generated totals |
| P3 | **Transparency** | AI-assisted weekly memo marked `DRAFT — AI ASSISTED` until human edit |
| P4 | **Consent before outreach** | No AI-generated bulk email without consent subprocess ([`../processes/bpmn.md`](../processes/bpmn.md) §5) |
| P5 | **Data minimization** | Prompts include only fields necessary; no full workbook dumps to external models |
| P6 | **Fail closed** | If assist service unavailable, publish human-only narrative |

---

## 3. Permitted use cases (Phase 4 — proposed)

| Use case | Input | Output | Human gate |
|----------|-------|--------|------------|
| Weekly narrative draft | Locked KPI tab + bullet notes | Draft prose in Doc | Ops Lead edits + Owner optional review |
| Exception summarization | Open reconciliation list | Summary paragraph | Finance confirms before sharing |
| Task title cleanup | Free-text operator notes | Normalized subject line | User accepts edit |

---

## 4. Prohibited use cases

| Prohibited | Reason |
|------------|--------|
| Autonomous customer email without review | Brand + GDPR risk |
| LLM-calculated revenue, ROAS, tax | Rounding / hallucination risk |
| Lead scoring as sole auto-discard | Fairness and audit |
| Training on customer PII in public models | Processor policy violation |

---

## 5. Controls

| Control | Owner |
|---------|-------|
| Written AI use policy in Drive | Owner |
| Allowlist of features enabled in Workspace Gemini (if used) | IT Admin |
| Logging: who generated, who approved | Ops Lead |
| Quarterly review of prompts for PII leakage | IT Admin |
| Link to DPIA if personal data in prompts | Owner |

---

## 6. Evidence classification

All AI-assisted efficiency claims remain **Proposed** until measured in pilot — do not upgrade to Tested without A/B or time study.

---

## 7. References

- [`gdpr-dpia-screening.md`](gdpr-dpia-screening.md)  
- [`../project-management/security-privacy.md`](../project-management/security-privacy.md)  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)