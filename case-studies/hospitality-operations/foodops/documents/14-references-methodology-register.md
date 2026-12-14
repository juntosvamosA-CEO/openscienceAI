# FoodOps 365 — References & Methodology Register

> **Document ID:** FOPS-DOC-014 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference documentation — sources and methodology provenance.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Source Register

Sources are classified by their relationship to the FoodOps program:

| Source ID | Type | Description | Availability | Usage in FoodOps |
|-----------|------|------------|-------------|-----------------|
| SRC-FOPS-001 | Recovered planning source | Executive presentation original (sanitized) | Private — sanitized derivatives only | Presentation slides 1–12 |
| SRC-FOPS-002 | Recovered planning source | Technical implementation playbook original (sanitized) | Private — sanitized derivatives only | Playbook chapters 1–17 |
| SRC-FOPS-003 | Recovered planning source | Project management dossier original (sanitized) | Private — sanitized derivatives only | PM documents |
| SRC-FOPS-004 | Owner-reported | Professional initiative context (Oct 2026) | Portfolio owner attestation | `EVID-FOPS-006` immersion + `EVID-FOPS-012` stakeholder interest |

### 1.1 Source Provenance Notes

- **SRC-FOPS-001 through SRC-FOPS-003** are sanitized derivatives of planning documents created during the professional initiative. All client-identifying information, proprietary vendor details, and personal names have been removed. The public repository contains only anonymized reconstructions.
- **SRC-FOPS-004** is owner-reported context about the professional origin of the initiative. It attests that management expressed operational interest but does not claim formal budget authority, go-live approval, or measured outcomes.

---

## 2. Methodology Register

Each methodology referenced in FoodOps documentation is tagged for transparency:

| Methodology | Tag | Application Level | Where Applied | Artifact | Limitations |
|-------------|-----|-------------------|--------------|----------|-------------|
| Lean Gemba / Operational Immersion | **H** (High confidence) | Direct application | Operational discovery phase — physical presence in hotel operations | [`../research/operational-discovery.md`](../research/operational-discovery.md) | Qualitative only; no instrumented measurements |
| DMAIC (Define-Measure-Analyze-Improve-Control) | **M** (Medium confidence) | Prospective structuring | Reference program phase structure | [`../research/dmaic-plan.md`](../research/dmaic-plan.md) | Applied prospectively; no formal tollgate reviews with organizational sponsors |
| SIPOC | **H** (High confidence) | Direct application | F&B recording process boundary definition | [`../processes/sipoc.md`](../processes/sipoc.md) | Applied to reference scope; production boundary may differ |
| BPMN (Mermaid notation) | **M** (Medium confidence) | Reference modeling | Procurement, POS, exception lifecycle flows | [`../processes/bpmn.md`](../processes/bpmn.md) | Mermaid flowchart, not formally validated BPMN 2.0 |
| FMEA (Failure Mode & Effects Analysis) | **M** (Medium confidence) | Prospective analysis | Domain command failure mode identification | [`../project-management/fmea.md`](../project-management/fmea.md) | Expert-estimated ratings; not production-calibrated |
| Architecture Decision Records (ADR) | **H** (High confidence) | Direct application | Technical decision documentation (ADR-0001–ADR-0008) | Portfolio ADR index | Decisions documented with alternatives and trade-offs |
| NASA Open Science 101 | **H** (High confidence) | Framework alignment | Evidence taxonomy, reproducibility, FAIR data principles | Portfolio methodology register | Alignment, not formal certification |
| STRIDE Threat Modeling | **M** (Medium confidence) | Reference analysis | Security posture assessment | `docs/security/threat-model.md` | Reference-scope analysis; production threat model required |
| Project Charter | **H** (High confidence) | Direct application | Program scope, objectives, constraints | [`../project-management/charter.md`](../project-management/charter.md) | Organizational approvals Pending |
| RACI Matrix | **H** (High confidence) | Direct application | Responsibility assignment for reference delivery | [`../project-management/stakeholders-raci.md`](../project-management/stakeholders-raci.md) | Anonymized roles; production RACI requires organizational confirmation |
| Requirements Traceability Matrix | **H** (High confidence) | Direct application | Multi-status tracking of F01–F14 requirements | [`../results/implementation-matrix.md`](../results/implementation-matrix.md) | Statuses are independent per dimension |
| Control Plan | **M** (Medium confidence) | Prospective mapping | Reference controls → production controls | [`../project-management/control-plan.md`](../project-management/control-plan.md) | Production controls are proposed, not implemented |
| Integer-Cent Arithmetic | **H** (High confidence) | Direct implementation | Financial calculations in domain commands | `src/lib/currency.ts`, ADR-0001 | Eliminates IEEE-754 rounding; tested in CI |
| Seedable PRNG | **H** (High confidence) | Direct implementation | Deterministic synthetic data generation (Seed = 42) | `src/lib/prng.ts`, ADR-0002 | FAIR reproducibility verified over 100 iterations |

### 2.1 Methodology Tag Definitions

| Tag | Meaning | Confidence Basis |
|-----|---------|-----------------|
| **H** (High) | Methodology directly applied with demonstrable artifacts and verifiable results | Artifacts exist in repository; application is traceable |
| **M** (Medium) | Methodology applied prospectively or in adapted form; results are expert-assessed rather than externally validated | Artifacts exist but are reference-scope estimates or prospective plans |
| **N** (Not applicable) | Methodology referenced for context but not applied in this program | Mentioned for completeness; no FoodOps artifact |

---

## 3. Evidence Provenance

The FoodOps evidence register (`../results/evidence.json`) contains 11 records. Each record's provenance:

| Evidence ID | Classification | Provenance | CI Verified |
|-------------|---------------|-----------|------------|
| `EVID-FOPS-001` | Tested | Vitest T01/T03 — atomic goods-receipt posting | Yes |
| `EVID-FOPS-002` | Tested | Vitest T04/T06 — POS cancel with recipe version retention | Yes |
| `EVID-FOPS-003` | Tested | Vitest T11 — breakfast forecast no stock posting | Yes |
| `EVID-FOPS-004` | Tested | Vitest T01 — three-way match blocks unresolved approval | Yes |
| `EVID-FOPS-005` | Tested | Vitest T12 — outbox notification failure isolation | Yes |
| `EVID-FOPS-006` | Directly Observed | Owner attestation — operational immersion origin | No (qualitative) |
| `EVID-FOPS-012` | User-Reported | Stakeholder interest (SRC-FOPS-004 interest component) | No (qualitative) |
| `EVID-FOPS-007` | Tested | Vitest invariants.test.ts + acceptance T01–T12 | Yes |
| `EVID-FOPS-008` | Tested | Vitest T09 — document attachment quarantine | Yes |
| `EVID-FOPS-009` | Tested | Playwright WF01–WF11 — 24 E2E executions | Yes |
| `EVID-FOPS-010` | Tested | Vitest + Playwright WF11 — analytics honest availability | Yes |
| `EVID-FOPS-011` | Implemented in Prototype | PDF export script — artifact presence review | No (manual) |

### 3.1 Parent Case Study Evidence

The parent hospitality case study (`../../results/evidence.json`) contains additional evidence relevant to FoodOps:

| Evidence ID | Classification | Relevance |
|-------------|---------------|-----------|
| `EVID-HOSP-001` | Directly Observed | Nightly reconciliation manual overhead — operational context |
| `EVID-HOSP-002` | Tested | Integer-cent arithmetic — shared infrastructure |
| `EVID-HOSP-005` | Tested | Seedable PRNG reproducibility — shared infrastructure |
| `EVID-HOSP-009` | Tested | Zero PII in fixtures — shared security control |

---

## 4. External References

| Reference | Type | Relevance | URL / Citation |
|-----------|------|-----------|---------------|
| NASA TOPS Open Science 101 | Framework | Evidence taxonomy and reproducibility principles | [https://nasa.github.io/Transform-to-Open-Science/](https://nasa.github.io/Transform-to-Open-Science/) |
| GDPR (Regulation EU 2016/679) | Regulation | Data protection requirements for guest-adjacent data | Official Journal of the EU, L 119, 04.05.2016 |
| Bundesmeldegesetz §§ 29–30 | Regulation | German guest registration requirements | German Federal Law Gazette |
| IEEE 754-2019 | Standard | Floating-point arithmetic — motivation for integer-cent approach | IEEE Standard for Floating-Point Arithmetic |
| Microsoft Power Platform documentation | Platform | Proposed production target platform capabilities | [https://learn.microsoft.com/power-platform/](https://learn.microsoft.com/power-platform/) |
| Microsoft Dataverse documentation | Platform | Proposed transactional store for production | [https://learn.microsoft.com/power-apps/maker/data-platform/](https://learn.microsoft.com/power-apps/maker/data-platform/) |
| Vitest documentation | Testing framework | Unit and acceptance test execution | [https://vitest.dev/](https://vitest.dev/) |
| Playwright documentation | Testing framework | Browser E2E test execution | [https://playwright.dev/](https://playwright.dev/) |

---

## 5. Links to Portfolio Methodology Register

FoodOps methodology application is documented within the broader OpenscienceAI portfolio:

- Portfolio methodology framework: [`docs/methodology/`](../../../../docs/methodology/)
- Governance framework: [`docs/governance/governance-framework.md`](../../../../docs/governance/governance-framework.md)
- Architecture Decision Records: portfolio ADR index
- Open Science alignment: [`docs/methodology/nasa-open-science-framework.md`](../../../../docs/methodology/nasa-open-science-framework.md)

---

## 6. Limitations

- Source documents SRC-FOPS-001 through SRC-FOPS-003 are not publicly available; only sanitized derivatives exist in the repository.
- Methodology tag assignments are self-assessed by the portfolio owner, not externally audited.
- External references are cited for context; FoodOps does not claim certification or compliance status beyond what is documented.
- Production methodology application (e.g., DMAIC tollgate reviews, formal FMEA calibration) would require organizational participation.

---

*Document FOPS-DOC-014. Governance: GOV-004, GOV-005, GOV-006, GOV-008.*
