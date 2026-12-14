# Methodology Register

**Document ID:** GOV-DOC-003  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## Purpose

This register documents the engineering, scientific, and operational methodologies applied within the OpenscienceAI portfolio. To prevent retrospective attribution bias (**GOV-004**, **GOV-006**), each entry explicitly distinguishes:
- **Execution Mode:** `Formally Executed` (verified by code/tests/artefacts in this repository) vs. `Methodology-Aligned Practice` (practices aligned with an established framework or reconstructed retrospectively without formal contemporaneous artefacts).

---

## Summary Classification

| ID | Methodology | Execution Mode | Primary Evidence |
|---|---|---|---|
| `METH-001` | NASA Open Science 101 Framework | `Methodology-Aligned Practice` | Portfolio documentation & evidence taxonomy |
| `METH-002` | Operational Immersion / Lean Gemba | `Methodology-Aligned Practice` *(Retrospective)* | Qualitative field immersion (no formal Gemba logs retained) |
| `METH-003` | Architecture Decision Records (ADR) | `Formally Executed` | `src/content/openScienceData.ts` (`ADR-0001`–`0004`, `0006`, `0007`) |
| `METH-004` | Integer-Cent Currency Arithmetic | `Formally Executed` | `src/lib/currency.ts`, `tests/features/hospitality/reconciliation.test.ts` |
| `METH-005` | GDPR Article 25 — Privacy by Design | `Methodology-Aligned Practice` *(Design-Level)* | `governance/gdpr-and-compliance.md` (preliminary screening only) |
| `METH-006` | STRIDE Threat Modelling | `Methodology-Aligned Practice` *(Design-Level)* | `docs/security/threat-model.md` (no formal pen-test) |
| `METH-007` | Deterministic Synthetic Data (PRNG Seed 42) | `Formally Executed` | `src/lib/seedableRandom.ts`, `tests/features/hospitality/synthetic-data.test.ts` |
| `METH-008` | Governed Workflow State Machine | `Formally Executed` | `src/features/hospitality/engines/workflowEngine.ts`, `tests/features/hospitality/workflow.test.ts` |

---

## Methods used in the flagship dossiers

The entries below are the portfolio-level methods with execution evidence in this repository. Each flagship also has `documents/14-references-methodology-register.md`.

| Method | Why it was selected | How it appears here |
|--------|---------------------|---------------------|
| Lean, Gemba, DMAIC | Separate what was seen, what caused it, and what might improve it, without treating a narrative as a measured result | Methodology-aligned or reconstructed. Hospitality immersion was direct participation without retained formal Gemba logs (METH-002). Warehouse and hub dossiers reconstruct discovery. They are not certified contemporaneous corporate DMAIC projects. |
| SIPOC, BPMN, FMEA | Make scope, flow, and failure modes reviewable | Process dossiers and risk assessments. These are engineering reconstructions, not extracts from a certified management system. |
| Project charter, WBS, RACI | Make scope, work breakdown, and accountability explicit | Portfolio project-management artifacts. Organizational approval and budget authority stay Pending unless an evidence record says otherwise. |
| Financial feasibility and sensitivity | Show economic logic without presenting illustrative figures as achieved savings | Integer-cent code where it exists (METH-004). Scenario tables are synthetic or illustrative unless classified otherwise. |
| ADR, STRIDE, privacy by design | Record decisions and design-time threats | Written in this repository (METH-003, METH-005, METH-006). No penetration test or production DPIA is claimed. |
| Open Science and FAIR | Keep claims, seeds, and limitations inspectable | Documentation practice (METH-001, METH-007). This is not a NASA endorsement or an accreditation. |

---

## Methodology Entries

---

### METH-001 — NASA Open Science 101 Framework

| Field | Value |
|-------|-------|
| **Category** | Research & Documentation |
| **Source** | NASA Open Science 101 (Transform to Open Science initiative) |
| **Application Scope** | Portfolio-wide documentation structure |
| **Application Maturity** | Implemented in documentation practices |
| **Rationale** | Provides a structured, reproducible research lifecycle aligned with open-science principles: Problem → Research Question → Evidence → Hypotheses → Architecture → Prototype → Validation → Results → Limitations → Future Work. |
| **Limitations** | This portfolio applies the *documentation and transparency principles* of NASA OS 101, not the full research grant or publication workflow. This portfolio is not affiliated with, sponsored by, or endorsed by NASA. |

---

### METH-002 — Operational Immersion / Lean Gemba

| Field | Value |
|-------|-------|
| **Category** | Operations Discovery |
| **Source** | Lean Manufacturing (Taiichi Ohno, Toyota Production System); "Gemba" = the real place where work happens |
| **Application Scope** | Hospitality Operations Intelligence case study — initial discovery |
| **Application Maturity** | Directly applied during operational assessment |
| **Rationale** | Direct presence in the operational environment (front desk, F&B closing, night audit handoff) enabled identification of actual workflow bottlenecks that would not have been visible through interviews alone. |
| **Application** | Portfolio owner directly participated in hospitality operations (2026 Q3–Q4), observing nightly reconciliation routines, breakfast planning processes, and late-arrival handoff procedures. |
| **Limitations** | Observations were performed by a single observer. No formal Gemba Walk documentation was retained at the time. Records are reconstructed retrospectively from notes and memory. |

---

### METH-003 — Architecture Decision Records (ADR)

| Field | Value |
|-------|-------|
| **Category** | Technical Decision Documentation |
| **Source** | Michael Nygard, "Documenting Architecture Decisions" (2011); widespread industry adoption |
| **Application Scope** | Technology choices documented in `src/content/openScienceData.ts` and `docs/decisions/` |
| **Application Maturity** | Implemented in prototype documentation |
| **Rationale** | ADRs provide lightweight, structured records of significant architectural decisions — capturing context, decision, and consequences — enabling future contributors to understand why decisions were made. |
| **Application** | Core ADRs implemented covering: React+TypeScript SPA, integer-cent currency, synthetic PRNG data, Vite build toolchain, and Google Workspace automation approach. |
| **Limitations** | ADRs are currently focused on the reference prototype and portfolio architecture; additional domain ADRs may be added as case studies expand. |

---

### METH-004 — Integer-Cent Currency Arithmetic

| Field | Value |
|-------|-------|
| **Category** | Financial Engineering |
| **Source** | IEEE 754 floating-point standard documentation; Martin Fowler, "Money" pattern |
| **Application Scope** | All financial reconciliation in `src/lib/currency.ts` and `src/features/hospitality/engines/reconciliationEngine.ts` |
| **Application Maturity** | Tested — automated Vitest assertions verify elimination of floating-point rounding errors |
| **Rationale** | IEEE 754 double-precision floating point cannot represent all decimal currency values exactly. For financial reconciliation, even sub-cent rounding errors can accumulate into material discrepancies. Integer-cent arithmetic completely avoids this class of defect. |
| **Evidence** | `EVID-HOSP-002` — Tested in `tests/features/hospitality/reconciliation.test.ts`. |

---

### METH-005 — GDPR Article 25 — Privacy by Design

| Field | Value |
|-------|-------|
| **Category** | Privacy & Compliance |
| **Source** | EU General Data Protection Regulation (GDPR), Article 25: Data protection by design and by default |
| **Application Scope** | Reference architecture design for hospitality operations system |
| **Application Maturity** | Architectural specification; applied to the reference prototype design |
| **Rationale** | Hospitality systems handle personal guest data including names, payment references, and stay records. Designing privacy controls into the architecture from the outset (data minimization, retention limits, encryption) is legally required under GDPR and reduces remediation risk. |
| **Limitations** | Article 25 assessment is applied to the reference architecture design. The prototype operates on synthetic data and does not process personal data. Under GDPR Art. 35(1)/(3)/(4) (EDPB/WP29 WP 248 rev.01), a full controller-executed DPIA is required in production only if the conditional high-risk threshold is met. |

---

### METH-006 — STRIDE Threat Modelling

| Field | Value |
|-------|-------|
| **Category** | Security Engineering |
| **Source** | Microsoft STRIDE framework (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) |
| **Application Scope** | Threat model for the reference architecture in `docs/security/threat-model.md` |
| **Application Maturity** | Architectural specification |
| **Rationale** | STRIDE provides a systematic approach to identifying security threats in system designs, ensuring that all six threat categories are considered before implementing security controls. |
| **Limitations** | The threat model applies to the architectural design. No formal penetration test has been commissioned. |

---

### METH-007 — Deterministic Synthetic Data (PRNG Seed 42)

| Field | Value |
|-------|-------|
| **Category** | Reproducibility / Open Science |
| **Source** | FAIR data principles (Findable, Accessible, Interoperable, Reusable); Mulberry32 PRNG algorithm |
| **Application Scope** | All demonstration data in `src/lib/seedableRandom.ts` and hospitality engines |
| **Application Maturity** | Tested — `tests/features/hospitality/synthetic-data.test.ts` verifies byte-for-byte reproducibility over 100 iterations |
| **Rationale** | Reproducible synthetic data enables any contributor, reviewer, or evaluator to independently regenerate identical test scenarios, satisfying the FAIR reusability principle and supporting open-science transparency. |
| **Evidence** | `EVID-HOSP-005` — Tested in CI. |

---

### METH-008 — Governed Workflow State Machine

| Field | Value |
|-------|-------|
| **Category** | Workflow Automation |
| **Source** | Finite State Machine (FSM) design pattern; workflow orchestration literature |
| **Application Scope** | Nightly closing workflow in `src/features/hospitality/engines/workflowEngine.ts` |
| **Application Maturity** | Tested — `tests/features/hospitality/workflow.test.ts` verifies all state transitions |
| **Rationale** | A deterministic FSM ensures that the closing process always follows the defined sequence (INGESTION → VALIDATION → DISCREPANCY_CHECK → REPORT_GENERATED → PENDING_APPROVAL → APPROVED) and halts with a traceable audit entry if any step fails. This eliminates the ambiguity and inconsistency of manual processes. |
| **Evidence** | `EVID-HOSP-007` — Tested in CI. |

