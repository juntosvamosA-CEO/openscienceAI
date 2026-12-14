# Phase 5 — Scientific Integrity & Case Study Validation Audit

**Audit ID:** GOV-AUD-005  
**Date:** 2026-12-11  
**Branch:** `docs/phase5-scientific-integrity` (branched from `origin/main` / `d2d7cb9`)  
**Governance Basis:** GOV-001 through GOV-011  
**Status:** Submitted for Owner Review (PR)

---

## 1. Executive Summary

This audit evaluates the factual, methodological, technical, and legal accuracy of every published case study and supporting governance document in the `openscienceAI` repository:

1. **Hospitality Operations Intelligence** (`case-studies/hospitality-operations/`, `src/content/caseStudiesData.ts`, `src/prototypes/hospitality/`)
2. **Digital Business Operations Hub** (`case-studies/digital-business-hub/`, `src/content/caseStudiesData.ts`)

All automated prototype assertions (`37/37` Vitest tests across `7` test files) were verified against actual code and test behavior. Several **editorial, legal, and technical overstatements** were identified and corrected without inflating claims or inventing supporting evidence. Remaining firsthand operational statements that lack contemporaneous written artefacts in this repository are catalogued in the **Owner-Verification Register** (§6).

---

## 2. Evidence-Quality Assessment

### 2.1 Hospitality Operations Intelligence

| Claim ID | Original / Audited Claim | Classification | Audit Finding | Remediation Applied |
|---|---|---|---|---|
| `EVID-HOSP-001` | Nightly financial closing relied on manual spreadsheet cross-referencing across PMS, POS, and card terminal totals. | `Directly Observed` | Qualitative firsthand immersion; no contemporaneous time-and-motion sheet or error-rate log retained in repo. | Qualified to avoid implying proven copy-paste error rates or measured time loss; formal baseline marked `Pending` (`OVR-001`). |
| `EVID-HOSP-002` | Integer cent arithmetic completely eliminates IEEE-754 floating-point inaccuracies in currency reconciliation. | `Tested` | Overstated scope ("completely eliminates"): integer-cent math eliminates binary float drift in addition/subtraction within `Number.MAX_SAFE_INTEGER`, while division/percentage allocation still requires explicit rounding. | Qualified claim to addition/subtraction within safe integer bounds (`caseStudiesData.ts`, `evidence-register.md`, `results/evidence-register.md`). |
| `EVID-HOSP-003` | Deterministic breakfast rules accurately exclude cancelled reservations and apply departure date boundaries. | `Tested` *(was `Implemented in Prototype`)* | Covered by 6 passing CI tests in `tests/hospitality/breakfast.test.ts` (`testedInCi: true`). | Updated classification to `Tested` and scoped explicitly to synthetic fixtures. |
| `EVID-HOSP-004` | Multi-property deployment will yield measurable enterprise-wide operational labor savings. | `Proposed` | Appropriately classified as unverified architectural hypothesis. | Preserved as `Proposed` (`OVR-003`). |
| `EVID-HOSP-005` | Synthetic datasets generated with Seedable PRNG (Seed: 42) are 100% reproducible across environments. | `Tested` | Verified over 100 iterations in `tests/hospitality/synthetic-data.test.ts`. | Preserved as `Tested`. |
| `EVID-HOSP-006` | KPI engine (Occupancy, ADR, RevPAR, TrevPAR) is protected against divide-by-zero NaN when total rooms or occupied rooms are zero. | `Tested` | Verified in `tests/hospitality/kpi.test.ts`. | Preserved as `Tested`. |
| `EVID-HOSP-007` | Governed workflow state machine correctly sequences stages with "immutable audit trail". | `Tested` | Overstated security property: browser prototype uses in-memory JS array + simulated SHA-256 hash chaining (`src/lib/sha256.ts`), not WORM/server-side immutable storage. | Qualified to `simulated SHA-256 hash-chained audit entries` across `caseStudiesData.ts`, `evidence-register.md`, `prototype-guide.md`, and `reference-architecture.md`. |
| `EVID-HOSP-008` / `009` | Midnight rollover in late-arrival triage & zero PII/vendor brands in synthetic fixtures. | `Tested` | Verified by `late-arrival.test.ts` and `privacy-audit.test.ts`. | Preserved as `Tested`. |

### 2.2 Digital Business Operations Hub

| Claim ID | Original / Audited Claim | Classification | Audit Finding | Remediation Applied |
|---|---|---|---|---|
| `EVID-HUB-001` | Fragmented across `12+` disconnected Google Sheets; `File inventory and schema comparison report`. | `Directly Observed` | No file inventory or schema comparison report exists in this repository; `12+`, `6–8 hours/week`, and `24–48 hours` are consulting discovery estimates without retained measurement logs. | **Phase 10 closed (`GOV-AUD-010`):** qualitative centralization gap only; sprawl numerics → `EVID-HUB-010` / H-HUB-01. See [phase10-ovr-004-006-resolution.md](./phase10-ovr-004-006-resolution.md). |
| `EVID-HUB-002` | Event-driven Apps Script webhooks reduce lead routing latency from `>24 hours` to `<2 minutes` (`Simulated Apps Script trigger execution in benchmark sandbox`). | `Proposed` | No Apps Script benchmark sandbox exists in this repository. | **Phase 10 closed:** `<2 min` retained as **Proposed** design target only; no paired baseline (`OVR-006`). See [phase10-ovr-004-006-resolution.md](./phase10-ovr-004-006-resolution.md). |
| `EVID-HUB-003` | Google AppSheet provides native mobile-friendly access with role-based permissions without server maintenance. | `Publicly Documented` | Supported by general Google Workspace / AppSheet platform capabilities; no client-specific deployment claimed. | Preserved as `Publicly Documented`; unchanged in Phase 10. |

---

## 3. Operational Discovery & Narrative Integrity

- **Strengths preserved:** The Hospitality case study clearly separates (1) the overarching 6-layer reference architecture, (2) the October 2026 **FoodOps** early implementation stream with positive management interest, and (3) the independent synthetic browser prototype.
- **No numerical fabrication:** Qualitative observations remain qualitative (`problem-formulation.md`, `hospitality-operations/README.md`, `operational-discovery.md`). Unverified consulting estimates in `digital-business-hub/README.md` are now explicitly labeled as discovery estimates rather than measured production outcomes.

---

## 4. Methodological Integrity Review

Updated [docs/governance/methodology-register.md](file:///Users/toezera/OpenscienceAI/docs/governance/methodology-register.md) to eliminate retrospective attribution ambiguity by classifying every methodology under one of two execution modes:

- **Formally Executed (verified by code/tests/artefacts in repo):**
  - `METH-003` Architecture Decision Records (`ADR-0001`–`0004`, `0006`)
  - `METH-004` Integer-Cent Currency Arithmetic (`currency.ts`, `reconciliation.test.ts`)
  - `METH-007` Deterministic Synthetic Data (`seedableRandom.ts`, `synthetic-data.test.ts`)
  - `METH-008` Governed Workflow State Machine (`workflowEngine.ts`, `workflow.test.ts`)
- **Methodology-Aligned Practice (design-level or retrospective):**
  - `METH-001` NASA Open Science 101 Framework *(aligned documentation practices; not affiliated with or audited by NASA)*
  - `METH-002` Operational Immersion / Lean Gemba *(qualitative firsthand immersion reconstructed retrospectively; no contemporaneous Gemba sheets retained)*
  - `METH-005` GDPR Article 25 Privacy by Design *(architectural design + preliminary DPIA screening; not a formal controller DPIA)*
  - `METH-006` STRIDE Threat Modelling *(architectural threat analysis; no commissioned penetration test)*

---

## 5. Technical & Legal Accuracy Remediations

1. **GDPR Article 35 — Conditional High-Risk Threshold & DPIA Screening:**
   - Updated [src/content/securityData.ts](file:///Users/toezera/OpenscienceAI/src/content/securityData.ts) (Articles 5(1)(e), 28, and 35 set to `Requires Production Validation`), [gdpr-and-compliance.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/governance/gdpr-and-compliance.md), and [methodology-register.md](file:///Users/toezera/OpenscienceAI/docs/governance/methodology-register.md) to clarify that under **Regulation (EU) 2016/679 (GDPR) Art. 35(1)/(3)/(4)** and **EDPB / WP29 Guidelines on DPIA (WP 248 rev.01)**, a full controller-executed DPIA is legally required only when processing is *"likely to result in a high risk to the rights and freedoms of natural persons"*—not for every production system unconditionally.
2. **German *Bundesmeldegesetz* (§ 29 BMG):**
   - Updated [gdpr-and-compliance.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/governance/gdpr-and-compliance.md) and [securityData.ts](file:///Users/toezera/OpenscienceAI/src/content/securityData.ts) (`RISK-02`) to reflect current **§ 29 Abs. 2 BMG** (as amended by the *Viertes Bürokratieentlastungsgesetz*, effective 2025-01-01): German nationals are exempt from hotel registration forms (*Meldescheine*) for domestic stays; statutory obligations apply to **foreign nationals** (*ausländische Gäste*) subject to statutory exceptions, with **electronic registration procedures** (§ 29 Abs. 5 / § 30 BMG) permitted where statutory conditions are met.
3. **Data Retention Period (30-Day Assumption):**
   - Reclassified the proposed 30-day operational log retention window in [gdpr-and-compliance.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/governance/gdpr-and-compliance.md), [reference-architecture.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/architecture/reference-architecture.md), and [securityData.ts](file:///Users/toezera/OpenscienceAI/src/content/securityData.ts) as an **architectural assumption requiring legal, tax, and operational validation**—not an approved retention policy.
2. **Simulated Hash Chaining vs. Tamper-Resistant Enterprise Audit Infrastructure:**
   - Updated [reference-architecture.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/architecture/reference-architecture.md), [prototype-guide.md](file:///Users/toezera/OpenscienceAI/case-studies/hospitality-operations/demo/prototype-guide.md), [caseStudiesData.ts](file:///Users/toezera/OpenscienceAI/src/content/caseStudiesData.ts), and [securityData.ts](file:///Users/toezera/OpenscienceAI/src/content/securityData.ts) to distinguish the browser prototype's **simulated in-memory SHA-256 hash chaining** from production WORM storage, server-side signing, and enterprise non-repudiation infrastructure.
3. **STRIDE Threat Model Status Accuracy:**
   - Updated [docs/security/threat-model.md](file:///Users/toezera/OpenscienceAI/docs/security/threat-model.md) so production-only controls (HMAC webhooks, TLS 1.3 pinning, DLQ rate limiting, WORM audit storage, 2FA) are marked `Design Control (Pending Prod)` or `Design Control (Simulated in Prototype)` rather than `Mitigated`.
4. **Absolute Mathematical / AI Claims:**
   - Softened `"100% mathematical accuracy"`, `"completely eliminates"`, `"guarantees"`, and `"eliminates the risk"` in `caseStudiesData.ts` and `openScienceData.ts` to technically precise statements.

---

## 6. Owner-Verification Register

The following statements remain in the portfolio as firsthand context or discovery estimates and require explicit **owner confirmation** (or supporting anonymized artefact references) before any future public release:

| OVR ID | Case Study & File | Statement Requiring Verification | Current Classification | Uncertainty / Gap | Required Owner Action |
|---|---|---|---|---|---|
| `OVR-001` | Hospitality (`caseStudiesData.ts`, `hospitality-operations/README.md`) | Nightly manual reconciliation caused staff delay and copy-paste errors (`EVID-HOSP-001`). | `Directly Observed` | Qualitative recollection; no written field notes or time-motion log retained. | Confirm firsthand observation accuracy; keep qualitative or supply anonymized time log if available. |
| `OVR-002` | Hospitality (`hospitality-operations/README.md`) | FoodOps operational stream conceived/guided by owner, received positive management interest, and entered early implementation in October 2026. | `Directly Observed` | No internal meeting minutes or project charter stored in public repo (appropriately withheld for confidentiality). | Confirm exact phrasing accurately reflects initiative scope and October 2026 status without overstating budget/deployment authority. |
| `OVR-003` | Hospitality (`caseStudiesData.ts`) | Multi-property rollout discussed as strategic objective (`EVID-HOSP-004`). | `Proposed` | Strategic discussion only; no commitment or measured savings. | Confirm phrasing remains strictly scoped as a strategic objective. |
| `OVR-004` | Digital Business Hub (`digital-business-hub/README.md`, `caseStudiesData.ts`) | `12+` disconnected Google Sheets with conflicting schemas (`EVID-HUB-001`). | `Directly Observed` | No file inventory artifact in repo. | **Resolved Phase 10** — qualitative fragmentation in `EVID-HUB-001`; unverified numerics in `EVID-HUB-010`. [phase10-ovr-004-006-resolution.md](./phase10-ovr-004-006-resolution.md) |
| `OVR-005` | Digital Business Hub (`digital-business-hub/README.md`, `caseStudiesData.ts`) | `6–8 hours/week` manual reporting and `24–48 hours` lead routing delay (`RAT`, `LPD`). | `Discovery Estimate` | Self-reported / sampled outside repo; no audit log retained here. | **Resolved Phase 10** — RAT/LPD removed from `caseStudiesData.ts`; hypotheses H-HUB-02/03. [phase10-ovr-004-006-resolution.md](./phase10-ovr-004-006-resolution.md) |
| `OVR-006` | Digital Business Hub (`caseStudiesData.ts`) | Target `<2 minutes` lead routing latency via Apps Script (`EVID-HUB-002`). | `Proposed` | No Apps Script sandbox/benchmark exists in this repo. | **Resolved Phase 10** — strictly **Proposed** design target (`LAL_TARGET`); no measured improvement claimed. [phase10-ovr-004-006-resolution.md](./phase10-ovr-004-006-resolution.md) |

---

## 7. Verification Summary

- `./node_modules/.bin/tsc --noEmit` — **0 errors**
- `npm test` (`vitest run`) — **7 test files, 37/37 tests passing**
- `npm run build` (`tsc -b && vite build`) — **clean production bundle**
- `./node_modules/.bin/oxlint` — **0 errors** (2 pre-existing warnings in `CredentialsView.tsx:14` and `Footer.tsx:82`)
