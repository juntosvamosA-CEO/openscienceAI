# Changelog

All notable changes to this project will be documented in this file.

This project adheres to [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Release milestones

| Version | Date | What this version is |
|---------|------|----------------------|
| 1.0.1 | 2026-12-14 | Repository organization and maintenance. Laboratories moved under `labs/`; historical audits under `docs/archive/`. |
| 1.0.0 | 2026-12-14 | First public release. Entries below keep their original headings, including pre-release “Unreleased” phase records, so earlier work is not rewritten as if it had shipped under its own version. |

Change identifiers from GOV-CHG-001 onward stay in those entries.

---

## [1.0.1] — 2026-12-14

### Changed
- Consolidated application toolchain under [`labs/`](labs/) (`src/`, `tests/`, `e2e/`, `scripts/`, package and build configs).
- Moved historical Phase 5 / 9.2 / 10 / 11 audit records to [`docs/archive/`](docs/archive/).
- Root README and CI now treat case studies and documentation as primary; laboratories are secondary.
- Updated publication rights, licensing mappings, evidence `artifactRef` paths, and the inventory generator for the new layout.
- Hardened root `.gitignore` for caches, TypeScript build info, and temporary files.

### Removed
- Unused `public/favicon.svg` and the empty `public/` directory.
- Unused `.env.example` (no application environment variables were consumed).
- Historical Phase 12.1 register writer `scripts/apply-phase121-registers.mjs` and snapshot `scripts/lib/phase121-registers.mjs` from the executable toolchain (traceability remains in Git history).

### Preserved
- All four flagship document libraries, evidence IDs, ADRs, PDF exports, and substantive unit / E2E coverage.
- Public release tag `v1.0.0` and its GitHub Release (unchanged).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-026 |
| Objective | Make the public repository documentation-first by consolidating the executable laboratory under `labs/` without changing research substance. |
| Motivation | Visitors should find case studies and methodology before frontend configuration. |
| Methodology | Ordinary Git moves; path-scoped license and inventory updates; fail-closed publication validation; clean-environment CI in `labs/`. |
| Verification | `cd labs && npm ci && npm run typecheck && npm test && npm run lint && npm run build && npm run verify:financial && npm run verify:publication && npm run test:e2e && npm audit --audit-level=high`; PR and post-merge CI. |
| Limitations | Synthetic laboratory results remain non-production; no Zenodo deposit or DOI in this release. |

---

## [1.0.0] — 2026-12-14

### Added
- Release readiness **READY** for the v1.0.0 publication package.
- Confirmed CITATION.cff authorship (Luiz Paulo Estevez Todeschini / ODR-012) and `date-released` 2026-12-14.
- Tracked-file ↔ inventory reconciliation gate in `verify:publication`, including a failure when `git ls-files` cannot run.
- Final public-release authorization **ODR-013** / DEC-013 for this existing repository.
- GitHub-first portfolio entrance and historical audit index at `docs/audits/README.md`.

### Changed
- Version bump to **1.0.0**.
- Public display name finalized: **F&B Operations Intelligence** (ODR-006 residual risk accepted; `foodops` paths/IDs unchanged).
- Brand shell: openscienceAI / Applied Engineering & Open Research.
- Inventory coverage extended to `public/`, `.env.example`, and `.github/`.
- Third-party notices verified against installed package licenses.
- `publicReleaseAuthorized` is true only when ODR-013 is `AUTHORIZED`.
- Phase 12.1 register writer `scripts/apply-phase121-registers.mjs` retired so it cannot overwrite current registers.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-025 |
| Objective | Publish openscienceAI v1.0.0 from the existing repository: organize the public entrance, keep the four flagship libraries, reconcile the inventory, and release only after safety gates pass. |
| Methodology | Inventory reconciliation; third-party license verification; confidentiality review of history, pull requests, and Actions; authorship and naming finalization; retirement of the obsolete register writer; standard merge (no history rewrite). |
| Verification | `npm run generate:publication-inventory`, `npm run verify:publication`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run verify:financial`, `npm audit --audit-level=high`, `npm run test:e2e`, then pull-request and post-merge CI. |
| Limitations | No formal trademark opinion; no ORCID or DOI; synthetic results are not production measurements; visibility, tag, and GitHub Release are applied only after those gates pass. |

---

## [Unreleased] — Phase 12.1 owner decisions & final publication preparation

### Added
- ODR-010 independent-development confirmation and ODR-011 namespace/author-history acceptance; ODR-008 updated to existing-repository hosting.
- Cleared artifact inventory (21 CLEARED), remaining restricted list, package inventory with path+sha256, final confidentiality report, PR #8/#9 integration prep.
- Applied split licenses: `LICENSE-APACHE-2.0`, `LICENSE-DOCUMENTATION`, `LICENSE-DATA`, `LICENSING.md`, `NOTICE`, `THIRD-PARTY-NOTICES`.
- Hardened `verify:publication` (clearance, hashes, restricted exclusions, overlaps, license consistency) with positive/negative tests; CI enforcement.

### Changed
- Publication-rights register: eligible independently developed materials → CLEARED; EXCLUDED/THIRD_PARTY preserved.
- Risk register: prior P0 IP/licensing/hosting/package items resolved; **P0-REL-001** (public-release authorization) remains open → verdict **NOT READY**.
- F&B Operations Intelligence rename still withheld (ODR-006).

### Fixed
- N/A (no application/lab expansion).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-024 |
| Objective | Record owner confirmations, clear eligible artifacts, apply path-scoped licenses, decide existing-repo hosting, complete confidentiality + validator/CI gates without public release. |
| Methodology | Fail-closed rights verification against development history + ODR-010 attestation; split SPDX application; confidentiality review of history/PRs/Actions/docs/PDFs/data; sequential PR integration prep. |
| Verification | `npm run generate:publication-inventory`, `npm run verify:publication`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run verify:financial`, `npm audit --audit-level=high`; CI includes publication validation. |
| Limitations | Public release/visibility not authorized; citation personal authorship pending; FoodOps rename residual risk open; no Phase 13. |

---

## [Unreleased] — Phase 12 identity, licensing & publication package preparation

### Added
- Phase 12 publication package under `docs/publication/phase-12/`: owner decision register (ODR-001…009), machine-readable publication-rights register, licensing manifest with authentic Apache-2.0 / CC-BY-4.0 / CC0-1.0 texts, naming verification report, professional identity guidelines, citation guidance, contribution/DCO package, fail-closed publication candidate manifest, updated risk register, release readiness report.
- `npm run verify:publication` + Vitest gate preventing uncleared artifacts from entering an approved publication set.
- Governance decisions DEC-006…DEC-010 in `docs/governance/decision-log.md`.

### Changed
- Institutional display name standardized to **openscienceAI** with subtitle **Applied Engineering & Open Research**; GitHub remains primary portfolio experience.
- `CITATION.cff` updated for openscienceAI without inventing authors, ORCID, DOI, or release dates (`license: NOASSERTION`).
- FoodOps public rename to **F&B Operations Intelligence** prepared but **withheld** after preliminary naming screening residual risk.
- Sanitized historical derivatives accepted as portfolio reference documentation (ODR-007) without certifying fidelity, corporate approval, production implementation, measured outcomes, or publication rights.
- CONTRIBUTING.md provenance/licensing declaration + proposed DCO pointer; Phase 11 risk register points to Phase 12 status update.

### Fixed
- N/A (editorial/IP preparation phase; no laboratory expansion).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-023 |
| Objective | Integrate owner publication decisions into governance; prepare licensing/identity/citation/collaboration packages and a fail-closed private staging candidate without public release. |
| Methodology | Restrictive fail-closed publication policy; artifact-level rights verification; SPDX architecture preparation without blanket root license; preliminary trademark/commercial name screening distinguished from formal legal clearance; GOV-001…011 preserved. |
| Verification | `npm run verify:publication`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run verify:financial`, `npm audit --audit-level=high`; rights/licensing/candidate consistency checks; no visibility change; no public remote; no release. |
| Limitations | P0 rights clearance, license application, hosting (deferred), and empty approved package remain open; naming residual risk open; verdict **NOT READY**; no Phase 13. |

---

## [Unreleased] — Phase 11.1 publication blocker remediation

### Added
- Phase 11.1 packages: evidence reclassification log, historical fidelity review, FoodOps naming proposal, material rights register, proposed licensing architecture, public repository allowlist strategy (`docs/audit/phase-11/11`–`16`).
- `EVID-FOPS-012` (User-Reported stakeholder interest) split from immersion claim.

### Changed
- GOV-005 / AGENTS.md aligned to nine-tier evidence schema + `testedInCi` authority.
- Qualified `EVID-FOPS-009`, `EVID-HOSP-009`, `EVID-WH-011`, `EVID-EO-008`, `EVID-WH-013`, `EVID-EO-009`; reclassified WH-008/011 and EO-008/018 to Tested where CI asserts claims.
- Simulated audit semantics clarified in hospitality/warehouse/enterprise narratives.
- Proposed public FoodOps display name: **F&B Operations Intelligence** (no global rename executed).

### Fixed
- Human evidence indexes regenerated (including FoodOps through FOPS-012).
- Enterprise Operations PDF exports regenerated from canonical Markdown (Phase 11.1).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-022 |
| Objective | Resolve technically actionable Phase 11 publication findings and prepare owner decision packages for remaining P0 legal/licensing/hosting blockers. |
| Methodology | Evidence integrity remediation; historical fidelity documentation; naming/licensing/public-export proposals without applying licenses or publishing. |
| Verification | `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run verify:financial`, `npm audit --audit-level=high`, Playwright as feasible, enterprise PDF export, documentation path checks, confidentiality scan. |
| Limitations | P0 rights/license/hosting and P1 naming/fidelity acceptance remain owner decisions; verdict remains NOT READY; no Phase 12. |

---

## [Unreleased] — Phase 11 pre-publication audit

### Added
- Phase 11 portfolio integrity audit suite under `docs/audit/phase-11/` (confidentiality, IP rights register, evidence, documentation matrix, reproducibility, FAIR, licensing options, risk register, release readiness).
- Proposed `CITATION.cff` draft with **NOASSERTION** license and placeholder authorship (owner authorization required; no DOI invented).
- Restricted local-only audit companion path (`docs/audit/phase-11/restricted/`, gitignored except README).

### Fixed
- Root README: Digital Business Hub architecture blueprint and PDF export navigation; Phase 9.2 gap matrix labeled historical; Phase 11 audit linked.
- Phase 5 scientific integrity audit: replaced local absolute `file://` links with repo-relative paths.
- Evidence master index completeness (warehouse + enterprise IDs) and nine-tier taxonomy notes (`docs/governance/evidence-register.md` v2.2).
- Enterprise and warehouse human evidence indexes regenerated from canonical `evidence.json` (EO-001–019, WH-001–016).
- Hub synthetic contact email domain hygiene (`@example.invalid`).
- Publication readiness checklist: audit-gated items no longer marked verified prematurely.
- Neutralized excluded-product token in selected governance/acceptance surfaces (AGENTS.md §2.2 language).

### Changed
- Phase 11 recorded recommendations only; Phase 11.1 applied authorized evidence qualifications (GOV-CHG-022).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-021 |
| Objective | Pre-publication integrity audit for first public release readiness without publishing, force-pushing, or Phase 12. |
| Methodology | Independent multi-role audit (confidentiality, IP, evidence, docs/PDF, reproducibility, FAIR, licensing); sanitized tree corrections only. |
| Verification | `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run verify:financial`, `npm audit --audit-level=high`, Playwright e2e, README link path check. |
| Limitations | Publication rights / license / hosting metadata remain owner decisions; verdict NOT READY while P0 open. |

---

## [0.9.1] — 2026-12-14

### Changed
- Phase 10.1 **Digital Business Hub** acceptance: incremental B-vs-A synthetic economics (A remains ahead at 3Y); staged A→conditional B; design baseline ≠ authorized investment.
- Hub evidence: `EVID-HUB-001`, `004`–`006` → **User-Reported**; `EVID-HUB-008` and `011` → **Tested** (`testedInCi: true`).
- KPI semantics: MER vs attributed ROAS; blended CAC; quarantine duplicate order IDs; missing COGS → unavailable margin; attribution conflicts flagged.
- Apps Script four-layer classification (local TS / illustrative GS / no Google execution claimed / no client deploy).
- CI enforces `npm run verify:financial`.

### Fixed
- Revenue inflation from duplicate `store_order_id`; reconciliation missing-from-either-source and incomplete-import; attribution `Math.max` silent conflict.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-020 |
| Objective | Phase 10.1 final acceptance gates before merging PR #7. |
| Methodology | Incremental TCO honesty; reference-logic defect correction; evidence reclassification; PDF regen; private merge. |
| Verification | Full Vitest, Playwright, typecheck, build, lint, audit, verify:financial, evidence schema, hub PDF export; GitHub Actions on PR. |

---

## [0.9.0] — 2026-12-14

### Added
- Phase 10 **Digital Business Operations Hub** flagship: GitHub-first consulting document library for anonymized Client Helix (European made-to-order e-commerce).
- Full `documents/` deliverables 01–14, architecture pack, ADRs (HUB-001–004), PM pack, processes, presentation slides, eight-capability playbook, governance/privacy, synthetic CSV fixtures, Apps Script examples (not deployed), and local TypeScript reference logic with Vitest coverage.
- PDF export pipeline `npm run export:hub-pdfs`; slides included in `export:presentation-slides`.
- OVR-004–006 resolution audit (`docs/audits/phase10-ovr-004-006-resolution.md`).

### Fixed
- Phase 10 slide PDF export (`export:presentation-slides`): render fenced `mermaid` blocks on landscape slides (Hub slide 4 architecture diagram was previously dumped as raw source text).

### Changed
- Corrected hub evidence classifications and retired unsupported numeric baselines (`12+` sheets, `6–8h` reporting, `24–48h` lead delay) to hypotheses requiring verification.
- Architecture baseline: Sheets / Apps Script / AppSheet / Forms / Sites / Drive; **Looker Studio, BigQuery, and Cloud Run excluded** from approved baseline; Sheets dashboards replace Looker for BI.
- Portfolio root index and evidence master register updated for hub IDs `EVID-HUB-001`–`012`.
- Version bump `0.8.3` → `0.9.0`.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-019 |
| Objective | Complete fourth flagship as a professional consulting/engineering case study readable from GitHub without a large React application. |
| Methodology | Historical proposal reconstruction (Simplified Architecture authoritative) → epistemic correction (OVR-004–006) → document library → synthetic validation → PDF exports → private PR. |
| Verification | `npm test`, `npm run build`, `npm run lint`, `npm run verify:financial`, `npm run export:hub-pdfs`, `npm audit`; remote CI on private PR. |
| Limitations | No client Workspace deployment; discovery workshop proposed not completed; financial scenarios synthetic; no measured savings. FoodOps, Warehouse, and Enterprise preserved. |

---

## [0.8.3] — 2026-12-14

### Fixed
- Phase 9.3 financial model corrections: FoodOps same-horizon ROI, CAPEX-based simple payback, and **Never** when recurring net cash ≤ 0; Warehouse gross benefit vs OPEX vs CAPEX with 1/12/36-month horizons and capacity≠cash distinction; Enterprise per-agent-hour interaction definition (no double-counted `N`), BigQuery ingest/storage/query split, reproducible synthetic scenario totals.
- Calculation verification script `npm run verify:financial` ensures formulas and published tables agree.

### Changed
- PDF export pipeline (Phase 9.3): HTML tables, hyperlinks, inline emphasis, Mermaid rendering, TOC, page numbers, overflow-aware CSS; executive slides use visual compositions with real tables (not landscape Markdown dumps).
- Case-study landings link priority Markdown deliverables to PDF equivalents; standalone Business Case and Financial Analysis PDFs added for all three flagships.
- PR #5 (Enterprise Operations) integrated to `main`; PR #6 retargeted and completed as documentation quality gate.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-018 |
| Objective | Documentation quality gate + sequential integration of Enterprise (#5) and GitHub-first docs (#6); financial/PDF/navigation acceptance without frontend refactors. |
| Methodology | Enterprise acceptance re-verification → merge #5 → retarget #6 → financial audit/fix → PDF pipeline upgrade → regenerate exports → full regression → merge #6. |
| Verification | `npm run verify:financial`, `npm test`, `npm run build`, `npm run export:all-pdfs`, Playwright E2E via CI; visual PDF spot-check; repository remains PRIVATE. |
| Limitations | Empirical gaps unchanged (measured ROI, live connectors, DPIA, signed charters). Synthetic financial figures only. No public release. |

---

## [0.8.2] — 2026-12-13

### Added
- Phase 9.2 GitHub-first portfolio documentation: professional `documents/` libraries (deliverables 01–14) for FoodOps, Warehouse, and Enterprise Operations.
- Standalone feasibility studies, consolidated validation reports, case-level methodology/provenance registers, and role-based case-study landing READMEs.
- Documentation audits: `docs/audits/phase92-documentation-gap-matrix.md`, `docs/audits/phase92-source-provenance-audit.md`.
- Shared PDF export helpers (`scripts/lib/pdf-export-common.mjs`) with cover metadata; expanded export scripts; landscape slide-layout PDF exporter (`npm run export:presentation-slides`, `npm run export:all-pdfs`).

### Changed
- Root `README.md` redesigned as a professional portfolio index (research/docs first; install/stack secondary).
- Transparent financial sensitivity models expanded for FoodOps, Warehouse (aligned to `businessIntel.ts`), and Enterprise (explicit zero unverified AHT benefit).
- FoodOps research/architecture/charter/business-case stubs expanded for independent readability.
- Enterprise playbook/blueprint module taxonomy aligned to `data/module-manifest.json` (SSOT); stale “Pending” laboratory language corrected to Implemented/Tested where Phase 9.1 applies; ADR-0008 markdown stub restored under `docs/decisions/`.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-017 |
| Objective | Make every flagship project evaluable on GitHub without running software or visiting an external site; stop prioritizing frontend features. |
| Methodology | Documentation audit → gap matrix → reuse/expand artifacts → publication PDFs; GOV-001…011; evidence SSOT preserved. |
| Verification | `npm test`, `npm run build`, documentation link checks, PDF export regeneration; PR opened (not auto-merged). Depends on unmerged PR #5 for Enterprise baseline. |
| Limitations | Empirical gaps (field time studies, live connectors, measured ROI, signed charters) remain Pending — documentation completeness ≠ empirical closure. No open-source license change. Repository stays private. |

---

## [0.8.1] — 2026-12-13

### Fixed
- Phase 9.1 enterprise governance/security acceptance: identity-derived permissions (setRole elevation blocked), operation-specific authZ, tenant membership on queries/commands, SHA-256 approval/idempotency digests, SoD on L4, delivery_failed ≠ SoR sync, KPI definitions (QA coverage distinct interactions, reopen denominator, AHT excludes ACW, SLA vs SLA_RISK), snapshot import validation, atomic gateway rollback for execution errors.
- Integration UI retry no longer bypasses L4 gateway approval.
- Advisory integration agent no longer offers a direct sync helper that skipped the gateway.

### Added
- Expanded Vitest isolation/gateway/evaluation coverage; Playwright resolve/reopen, QA, SLA, client portal, integration L4, viewer rejection paths.
- ADR-0012; EVID-EO-019; defect-to-test matrix and Phase 9.1 acceptance report.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-016 |
| Objective | Close independent-review defects so the enterprise laboratory demonstrates coherent simulated governance without overstating production security or AI capability. |
| Methodology | Defect-driven correction; GOV-001…011; ADR-0012. |
| Verification | Full Vitest (all case studies), Playwright, typecheck, build, lint, npm audit; GitHub Actions on PR #5. |
| Limitations | Browser simulation ≠ production auth; lexical/deterministic agents only; no live MCP; no cloud deploy; commercial outcomes unverified. |

---

## [0.8.0] — 2026-12-13

### Added
- Phase 9 — AI-Native Enterprise Operations third flagship (`case-studies/enterprise-operations`, `src/features/enterprise-operations`, `tests/features/enterprise-operations`, `e2e/enterprise-workflows.spec.ts`).
- E01–E16 modules with domain logic: command center, clients/contracts, contact center, agent workspace, ticketing, knowledge, QA, SLA/capacity, RCA, client portal, agent registry, MCP-inspired tool gateway, integrations, BI, security/governance, FinOps.
- Synthetic multi-tenant fixtures (Aurora / Borealis), eight deterministic specialized agents, lexical knowledge retrieval with prompt-injection defenses, L1–L4 authority model, evaluation laboratory, PDF export script.
- ADR-0011; evidence EVID-EO-001…018; reconstructed strategic blueprint, PM dossier, and executive presentation.

### Changed
- Portfolio App/Navbar/case-study catalog wire Enterprise workbench; CI E2E covers FoodOps + Warehouse + Enterprise.
- Package version 0.8.0.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-015 |
| Objective | Deliver a scientifically defensible enterprise AI operations reference platform grounded in the July 2026 strategic blueprint without claiming corporate approval or production outcomes. |
| Methodology | Open Science lifecycle; ADR; domain-boundary tenant isolation; GOV-001…011. |
| Verification | Full Vitest (incl. FoodOps/Warehouse), Playwright enterprise workflows, typecheck, build, lint, audit; GitHub Actions on PR. |
| Limitations | Synthetic only; Google CCAI/ADK mappings are targets; no measured savings/CSAT; browser role simulation ≠ production auth. |

---

## [0.7.2] — 2026-12-13

### Fixed
- Phase 8.2 final acceptance: simulation uses the same contiguous-compartment `applyStow` path as operational inventory.
- W04 recommendations bound to selected task product/quantity; manual vs recommendation-driven stow modes with L3 required only for recommendation execution.
- Throughput = 0 when completed=0 and elapsed>0; null only when elapsed time is zero.
- Duplicate replication seeds rejected; non-overridable HARD_MAX_SEEDS / HARD_MAX_TASKS_PER_SEED.
- Hypothesis-aligned paired contrasts H1/H2/H3; Student-t CI for small n.
- Snapshot import rejects elevated autonomy, unbound L3 approvals, and invalid weights.

### Added
- `tests/features/warehouse/phase82-acceptance.test.ts`; regenerated warehouse PDF exports.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-014 |
| Objective | Close final scientific/integration gates and authorize merge of Warehouse Operations to main. |
| Methodology | Defect-driven acceptance; paired CRN preserved; GOV-001…011. |
| Verification | Full Vitest + Playwright (FoodOps+Warehouse), typecheck, build, lint, audit; GitHub Actions on PR #4. |
| Limitations | See backlog.md — not a validated real-world warehouse deployment. |

---

## [0.7.1] — 2026-12-13

### Fixed
- Phase 8.1 scientific validity: paired CRN experimental design, Fisher–Yates policy shuffle, replication-level sample size, null throughput when undefined, identical safety/quality rules across arms.
- Physical fit: contiguous compartment fragmentation, reserved-product exclusivity, documented geometry assumptions (not full 3D packing); safety non-overridable by approval.
- Transactional inventory: positive safe-integer quantities, container sufficiency, duplicate completion rejection, atomic rollback, conservation across container→storage→pick.
- Optimization: finite non-negative weights, unreachable candidates excluded, normalized score components, heuristic ≠ optimum (routing counterexample support).
- Governance: L3 approvals bound to immutable operations, consume-once, stale/unrelated rejection, role enforcement at domain commands; autonomy labels aligned to Observe→…→Autonomous orchestration.
- Productivity: illustrative configurable synthetic bases; field-reported exact rates withheld from executable model/public docs; unavailable when observations missing.

### Added
- `tests/features/warehouse/phase81-validity.test.ts`; experimental protocol; ADR-0010; EVID-WH-013…015; known-issues backlog.
- Regenerated sanitized warehouse PDF exports.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-013 |
| Objective | Make the warehouse laboratory scientifically defensible and transactionally correct without claiming measured facility outcomes. |
| Methodology | Defect-driven correction; paired experimental design; GOV-005/006/010. |
| Verification | `npm test`, `npm run test:e2e`, typecheck, build, lint, audit; GitHub Actions on PR #4. |
| Limitations | See `case-studies/warehouse-operations/results/backlog.md`. |

---

## [0.7.0] — 2026-12-13

### Added
- Phase 8: AI-Augmented Warehouse Operations independent case study (`case-studies/warehouse-operations/`) with sanitized field blueprint reconstruction, PM/methodology dossier, W01–W12 playbook, and three PDF export artifacts (`npm run export:warehouse-pdfs`).
- Executable synthetic warehouse laboratory (`src/features/warehouse/`): facility model, constrained slotting, storage intelligence, picking analysis, context-adjusted productivity, exceptions, simulation arms A–D, capacity forecast, BI sensitivity, knowledge assistant, governance (L0–L3 cap).
- Vitest invariant/acceptance suites and Playwright warehouse E2E workflows; ADR-0009; evidence register EVID-WH-001…012.

### Changed
- Portfolio registration: warehouse case study card, `#warehouse` workbench, navbar links; evidence catalog includes warehouse register.
- CI E2E job covers FoodOps and Warehouse suites.

### Preserved
- FoodOps 365 reference platform and hospitality demos unchanged in behavior.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-012 |
| Objective | Deliver second flagship applied-engineering case study as a reproducible warehouse operational-intelligence laboratory grounded in anonymized August 2026 field immersion. |
| Methodology | Operational immersion → evidence classification → OR constrained slotting → DMAIC/Lean dossier → synthetic experimental design; GOV-001…011. |
| Verification | `npm test` (FoodOps + warehouse), `npm run test:e2e`, typecheck, build, lint, audit, PDF export. |
| Limitations | Synthetic results ≠ measured facility improvements; live WMS/WES/WCS, DPIA, and pilot outcomes remain Pending / Not Verified. |

---

## [0.6.3] — 2026-12-13

### Changed
- Phase 7.3 acceptance: strengthen Playwright WF03 (approved_posted + stock adjustment) and WF06 (matched → staged → approved_simulated).
- Record FoodOps reference backlog for deferred documentation polish and production-only validation.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-011 |
| Objective | Final reference baseline acceptance gates before merging PR #3 to main. |
| Methodology | Acceptance-gate strengthening; GOV-001/010 verification; no production claims. |
| Verification | `npm test`, `npm run test:e2e`, typecheck, build, lint, audit; GitHub Actions on PR. |
| Limitations | Production Microsoft tenant and live integrations remain Pending. |

---

## [0.6.3] — 2026-12-13

### Changed
- Phase 7.3 acceptance: strengthen Playwright WF03 (approved_posted + stock adjustment) and WF06 (matched → staged → approved_simulated).
- Record FoodOps reference backlog for deferred documentation polish and production-only validation.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-011 |
| Objective | Final reference baseline acceptance gates before merging PR #3 to main. |
| Methodology | Acceptance-gate strengthening; GOV-001/010 verification; no production claims. |
| Verification | `npm test`, `npm run test:e2e`, typecheck, build, lint, audit; GitHub Actions on PR. |
| Limitations | Production Microsoft tenant and live integrations remain Pending. |

---

## [0.6.2] — 2026-12-13

### Added
- Phase 7.2 final acceptance: unique playbook chapters/slides, sanitized PDF exports (`npm run export:foodops-pdfs`), expanded Playwright workflows WF01–WF11 + CI e2e job.
- Master-data commands (suppliers, packs, prices, recipes, POS maps, breakfast standards); multi-line PO with supplier selection; invoice PO/GR selection with editable lines.
- Exception owner assignment and integration reconcile; configurable count sessions and breakfast service dates/standards.

### Fixed
- KPI honesty: breakfast cost/served cover classified **unavailable** (forecast ≠ served; egg waste ≠ COGS); mixed-unit waste quantity not aggregated; SLA label demoted to closure **ratio** proxy.
- E2E persistence (avoid clearing localStorage on reload); invalid import assertion specificity.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-010 |
| Objective | Phase 7.2 FoodOps final reference acceptance & documentation recovery on PR #3. |
| Methodology | Defect/KPI honesty pass; Documentation-as-Code with unique chapter content; GOV-005/006. |
| Verification | `npm test` (76), `npm run test:e2e` (12 cases / 24 viewport runs), typecheck, build, lint, audit, PDF export. |
| Limitations | Not a live Microsoft tenant; PDF is sanitized print of Markdown sources. |

---

## [0.6.1] — 2026-12-13

### Added
- Phase 7.1 domain invariant suite (`tests/features/hospitality/foodops/invariants.test.ts`).
- `ingestSupplierDocument` for T09 attachment/quarantine path; breakfast consumption standards; F12 `computeFoodOpsAnalytics`.
- Operable F01–F14 module forms (tables/forms replacing JSON-primary UI).
- Playwright E2E (`e2e/foodops-workflow.spec.ts`, `npm run test:e2e`).
- Substantive playbook chapters, executive slides, PM dossier (BPMN, FMEA, risk, TCO/ROI, control plan, lessons).
- `phase71-gap-analysis.md` and multi-status implementation matrix.

### Fixed
- Transfer/receipt/count/POS/invoice/breakfast transactional guards (idempotency, cumulative outstanding, null analytics denominators).
- Snapshot load on workbench init, import validation, id-sequence hydration, confirmed reset.
- T09 restored to supplier-document failure (snapshot schema is a separate test).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-009 |
| Objective | Phase 7.1 FoodOps completion, correctness & acceptance on PR #3. |
| Methodology | Defect-driven domain hardening; Documentation-as-Code; GOV-005/006 multi-status claims. |
| Verification | `npm test`, `npm run typecheck`, `npm run build`, `npm run lint`, `npm run test:e2e`. |
| Limitations | Not a live Microsoft tenant; E2E is reference UI only; production gates Pending. |

---

## [0.6.0] — 2026-12-13

### Added
- `src/features/hospitality/foodops/` — FoodOps 365 reference platform: domain model, commands, synthetic adapters, local snapshot storage, scenarios A–F, workbench F01–F14.
- `tests/features/hospitality/foodops/acceptance.test.ts` — Acceptance T01–T12 + scenario suite.
- `case-studies/hospitality-operations/foodops/` — Executive dossier: PM, research, processes, architecture, 17-chapter playbook, 12-section presentation, validation, evidence `EVID-FOPS-001`–`006`.
- `ADR-0008` — FoodOps local synthetic reference with Microsoft target mapping.

### Changed
- Portfolio UI `#foodops` workbench entry; evidence catalog imports FoodOps register.
- Package version `0.6.0` per versioning policy (minor: additive flagship program).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-008 |
| Objective | Phase 7 FoodOps 365 full reference implementation + sanitized documentation. |
| Methodology | Domain-driven local simulation; Documentation-as-Code; evidence classification GOV-005/006. |
| Verification | `npm test`, `npm run typecheck`, `npm run build`, `npm run lint`, `npm audit`. |
| Limitations | Not a live Microsoft tenant; production gates 0–6 pending; browser authZ is simulation only. |

---

## [0.5.1] — 2026-12-13

### Added
- `docs/governance/versioning-policy.md` — SemVer / CHANGELOG alignment without automatic public releases.
- Evidence integrity checks for artifact path existence, human-index ↔ JSON ID consistency, and explicit non-elevation of schema validity to operational verification.

### Changed
- `.github/workflows/ci.yml` — Run on all pull requests (dependent stacks included); use `tsc -b`; lint errors fail the job while warnings remain non-blocking; retain least-privilege `contents: read`.
- `package.json` — Version aligned to changelog lineage (`0.5.0` baseline → `0.5.1` patch); declare `engines` for Node/npm; add `typecheck` script.
- `README.md`, `CONTRIBUTING.md` — Prefer `npm ci`; remove stale hardcoded verification counts.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-007 |
| Author | OpenscienceAI maintainer (AI-assisted CI/governance hardening) |
| Date | 2026-12-13 |
| Problem | Dependent PR #2 had no remote CI; package version drifted at `0.0.0`; evidence validation covered schema but not artifact/index integrity. |
| Objective | Harden CI for stacked PRs, align versioning, deepen evidence structural checks without overstating epistemic maturity. |
| Methodology | Incremental reversible changes on Phase 6 branch; Documentation-as-Code; GOV-001/009/010. |
| Verification | `npm ci`/`npm test`/`npm run typecheck`/`npm run build`/`npm run lint`/`npm audit` locally; GitHub Actions expected after push. |
| Limitations | Structural evidence checks do not prove operational claims; PR #1 merge still awaits owner authorization. |

---

## [0.5.0] — 2026-12-12

### Added
- `src/features/hospitality/` — Cohesive hospitality feature module (engines, fixtures, types, workbench UI).
- `src/sections/` — Portfolio composition sections extracted from `App.tsx`.
- `case-studies/*/results/evidence.json` — Canonical FAIR evidence registers per case study.
- `docs/governance/portfolio-evidence.json` — Portfolio-level evidence and gaps.
- `src/lib/evidenceValidation.ts`, `src/content/evidenceCatalog.ts`, `tests/evidence/evidence-schema.test.ts` — Schema validation and UI catalog.
- `docs/decisions/README.md` — ADR index including `ADR-0007`.
- `ADR-0007` — Feature-module information architecture with canonical evidence JSON.

### Changed
- Hospitality engines moved from `src/prototypes/hospitality/` → `src/features/hospitality/engines/` (+ fixtures).
- `HospitalityWorkbench` / `MetricCard` moved from `src/components/` → `src/features/hospitality/components/`.
- Domain types moved from `src/types/hospitality.ts` → `src/features/hospitality/types.ts`.
- Hospitality tests moved from `tests/hospitality/` → `tests/features/hospitality/`.
- `src/content/caseStudiesData.ts` now consumes canonical evidence JSON (no duplicated claim prose).
- Global `docs/governance/evidence-register.md` reduced to an ID/path index.
- Root `README.md` simplified to navigation entry point (removed exhaustive inventory and hardcoded test counts).
- `case-studies/_project-template/README.md` documents mandatory vs conditional sections.
- `AGENTS.md`, `CONTRIBUTING.md`, and live case-study docs updated for the new layout.

### Removed
- Unused Vite scaffolding: `src/App.css`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg`.
- Empty placeholder directories (`src/app`, `src/layouts`, `src/pages`, `src/styles`, `docs/architecture`, `docs/open-science`, `docs/portfolio-content`, `public/diagrams`, `public/images`, empty hub subfolders).

### Preserved
- `src/assets/hero.png` retained pending visual review.
- Existing evidence IDs and Phase 5 scientific-integrity claim wording.
- Business rules, KPI formulas, and workflow behavior unchanged.

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-006 |
| Author | OpenscienceAI maintainer (AI-assisted architectural refactor) |
| Date | 2026-12-12 |
| Objective | Phase 6 repository information architecture: cohesion, discoverability, evidence SSOT. |
| Rationale | Flat mixed folders and triple-copied evidence claim text impaired maintainability and invited classification drift. |
| Methodology | Incremental reversible refactoring; feature-based frontend boundaries; Documentation-as-Code; FAIR evidence JSON (`ADR-0007`). |
| Previous → New | See migration table in Phase 6 PR description. |
| Verification | `tsc --noEmit`, `npm test`, `npm run build`, `npm run lint`, `npm audit`; staged-file review excludes out-of-scope external project trees. |

---

## [0.4.1] — 2026-12-11

### Changed
- `case-studies/hospitality-operations/governance/gdpr-and-compliance.md`, `src/content/securityData.ts`, `docs/governance/methodology-register.md`, `docs/audits/phase5-scientific-integrity.md` — Corrected GDPR Article 35 framing to document DPIA screening and the legally conditional high-risk threshold (citing Regulation (EU) 2016/679 Art. 35(1)/(3)/(4) and EDPB/WP29 WP 248 rev.01); updated German *Bundesmeldegesetz* (§ 29 Abs. 2 BMG, effective 2025-01-01) to reflect domestic exemption for German nationals, obligation for foreign nationals, statutory exceptions, and permitted electronic procedures (§ 29 Abs. 5 / § 30 BMG).
- `case-studies/hospitality-operations/governance/gdpr-and-compliance.md`, `case-studies/hospitality-operations/architecture/reference-architecture.md`, `src/content/securityData.ts` — Reclassified the proposed 30-day operational log retention window as an architectural assumption requiring legal and operational validation, not an approved retention policy.
- `src/content/caseStudiesData.ts`, `case-studies/hospitality-operations/README.md`, `case-studies/hospitality-operations/results/evidence-register.md`, `docs/governance/evidence-register.md`, `docs/audits/phase5-scientific-integrity.md` — Qualified `EVID-HOSP-001` so observed manual reconciliation is not presented as proven copying errors or measured time loss, and preserved `EVID-HUB-001`/`002` as unverified estimates/targets pending owner confirmation (`OVR-001`–`OVR-006`).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-005 |
| Author | OpenscienceAI maintainer (AI-assisted audit) |
| Date | 2026-12-11 |
| Objective | Phase 5.1 factual, legal, and evidentiary precision corrections on PR #1 (`docs/phase5-scientific-integrity`). |
| Rationale | Ensure GDPR Art. 35 high-risk threshold, § 29 BMG (2025) obligations, 30-day retention assumption status, and qualitative operational observations are stated with strict legal and scientific accuracy. |
| Methodology | Legal/regulatory accuracy review and evidence-classification audit (`GOV-005`, `GOV-006`). |
| Verification | `tsc --noEmit` (0 errors), `vitest run` (7 files, 37/37 passing), `vite build` (clean), `oxlint` (0 errors, 2 pre-existing warnings). |

---

## [0.4.0] — 2026-12-11

### Added
- `docs/audits/phase5-scientific-integrity.md` — Phase 5 Scientific Integrity & Case Study Validation Audit (`GOV-AUD-005`), including Evidence-Quality Assessment and Owner-Verification Register (`OVR-001`–`OVR-006`).

### Changed
- `src/content/caseStudiesData.ts`, `case-studies/hospitality-operations/results/evidence-register.md`, `docs/governance/evidence-register.md` — Qualified `EVID-HOSP-002` (safe integer bounds for addition/subtraction), upgraded `EVID-HOSP-003` to `Tested` (matching 6 passing CI tests in `breakfast.test.ts`), qualified `EVID-HOSP-007` and Layer D from "immutable/tamper-evident" to simulated client-side SHA-256 hash chaining, and qualified `EVID-HUB-001` / `EVID-HUB-002` as discovery estimates / design targets pending owner verification.
- `src/content/securityData.ts`, `case-studies/hospitality-operations/governance/gdpr-and-compliance.md` — Distinguished preliminary architectural DPIA screening from a mandatory controller-executed GDPR Article 35 DPIA; updated Articles 28 and 35 status to `Requires Production Validation`.
- `case-studies/hospitality-operations/architecture/reference-architecture.md`, `case-studies/hospitality-operations/demo/prototype-guide.md`, `docs/security/threat-model.md` — Clarified simulated in-memory SHA-256 hash chaining vs. production WORM/server-side audit infrastructure, and marked production-only STRIDE controls as `Design Control (Pending Prod)` / `Design Control (Simulated in Prototype)`.
- `src/content/openScienceData.ts` — Replaced absolute "100% / guarantees / eliminates the risk" phrasing in `ADR-0001` and `ADR-0003` with technically accurate descriptions.
- `case-studies/digital-business-hub/README.md` — Marked unverified discovery baselines (`12+` sheets, `6–8 hours/week`, `24–48 hours`) and target metrics (`<15 mins`, `<2 minutes`) as estimates/targets pending owner artifact confirmation.
- `docs/governance/methodology-register.md` — Added explicit `Formally Executed` vs. `Methodology-Aligned Practice` execution mode classification (`METH-001`–`METH-008`).

### Change Record
| Field | Value |
|---|---|
| Change ID | GOV-CHG-004 |
| Author | OpenscienceAI maintainer (AI-assisted audit) |
| Date | 2026-12-11 |
| Factual / Technical Reason | Editorial, legal, and technical audit identified overstated immutability/tamper-resistance claims on in-memory browser hash chains, conflation of DPIA screening with formal GDPR Art. 35 DPIA, absolute mathematical/AI phrasing, and unverified consulting discovery estimates lacking repo artefacts. |
| Objective | Align all case studies, security models, and methodology registers with GOV-001 through GOV-011 epistemic rigor without inventing evidence. |
| Supporting Evidence | Code inspection (`src/lib/sha256.ts`, `src/prototypes/hospitality/*`, `tests/*`), GDPR Art. 35/STRIDE review, and `docs/audits/phase5-scientific-integrity.md`. |
| Methodology | Evidence-quality audit and epistemic classification review (`GOV-005`, `GOV-006`). |
| Verification | `tsc --noEmit` (0 errors), `vitest run` (7 files, 37/37 passing), `vite build` (clean), `oxlint` (0 errors, 2 pre-existing warnings). |
| Outstanding Uncertainty | Six firsthand/consulting statements (`OVR-001`–`OVR-006`) require owner confirmation prior to any public release. |

---

## [0.3.0] — 2026-12-11

### Added
- `docs/governance/governance-framework.md` — Full GOV-001 to GOV-011 governance framework document.
- `docs/governance/change-management-policy.md` — Formal change management policy, process, and clean-history synchronization workflow.
- `docs/governance/methodology-register.md` — Registry of methodologies employed in the portfolio (`METH-001` to `METH-008`).
- `docs/governance/evidence-register.md` — Master evidence register index across all case studies.
- `docs/governance/decision-log.md` — Portfolio-level decision log (`DEC-001` to `DEC-005`).
- `docs/methodology/operational-discovery.md` — Operational immersion and discovery methodology guide.
- `docs/methodology/validation-framework.md` — Validation and verification methodology.
- `CHANGELOG.md` — Versioned change history.
- `CONTRIBUTING.md` — Contribution guidelines with governance alignment requirements.
- `CODE_OF_CONDUCT.md` — Community standards based on Contributor Covenant 2.1.
- `SECURITY.md` — Security policy, vulnerability reporting process, and publication checklist.
- `.github/workflows/ci.yml` — GitHub Actions CI: TypeScript check, Vitest tests, production build, lint, and dependency security audit.
- `.github/ISSUE_TEMPLATE/bug_report.yml` — Structured bug report template.
- `.github/ISSUE_TEMPLATE/feature_request.yml` — Structured feature request template.
- `.github/ISSUE_TEMPLATE/research_proposal.yml` — Research proposal template aligned to open-science lifecycle.
- `.github/PULL_REQUEST_TEMPLATE.md` — Pull request template requiring GOV-001 to GOV-011 compliance.
- `AGENTS.md` — Expanded with GOV-001 to GOV-011 framework, strict project scope separation rules, pre-commit checklist, and file structure reference.
- `case-studies/hospitality-operations/demo/prototype-guide.md`, `research/problem-formulation.md`, `results/evidence-register.md`, `tests/testing-strategy.md`, `workflows/daily-closing-workflow.md` — Detailed operational research, workflow, and testing documentation.
- `src/lib/sha256.ts` and `tests/hospitality/kpi.test.ts` — Pure-TypeScript SHA-256 audit hash utility and KPI engine edge-case test suite.

### Changed
- `README.md` — Updated portfolio structure, test counts (`37 / 37`), and independent case study scope.
- `case-studies/hospitality-operations/README.md` — Strengthened operational context, direct observations, bottlenecks, management requirements, methodologies, implementation maturity, validation/limitations, and epistemic alignment (GOV-005, GOV-006, GOV-011).
- `src/App.tsx`, `src/index.css`, `src/lib/currency.ts`, `src/prototypes/hospitality/*`, `src/types/hospitality.ts`, `tests/*` — Hardened deterministic hospitality engines, SHA-256 audit chaining, KPI divide-by-zero guards, and expanded test suite to 37 passing tests.
- Portfolio scope cleanup — Removed out-of-scope external project references so OpenscienceAI remains a standalone, independent engineering portfolio.

### Change Record
| Field | Value |
|-------|-------|
| Change ID | GOV-CHG-003 |
| Author | OpenscienceAI maintainer |
| Date | 2026-12-11 |
| Objective | Establish GOV-001 to GOV-011 governance framework, GitHub collaboration structure, hospitality documentation rigor, and standalone portfolio publication baseline. |
| Methodology | GOV-001 to GOV-011 framework; Lean Gemba / Operational Immersion; NASA OS 101 evidence classification; GitHub CI/collaboration standards; security-first publication readiness. |
| Tests | `tsc --noEmit` → 0 errors; `vitest run` → 7 files, 37/37 passing; `vite build` → clean; `npm audit` → 0 vulnerabilities; `oxlint` → 0 errors (2 pre-existing warnings). |
| Verification | Full-tree audit of source, documentation, assets, and CI configuration; automated test and build verification. |

---

## [0.2.0] — 2026-10-29

### Fixed
- Modal close: Added escape key listener and backdrop click handler to case study modal.

### Change Record
| Field | Value |
|-------|-------|
| Change ID | GOV-CHG-002 |
| Objective | Improve UX: allow standard keyboard and mouse dismissal of modal dialogs. |
| Methodology | Standard accessibility and UX pattern. |

---

## [0.1.0] — 2026-10-24

### Added
- Initial engineering portfolio with:
  - Hospitality Operations Intelligence case study and reference prototype.
  - Digital Business Operations Hub consulting case study and reusable project template.
  - Financial reconciliation engine using integer-cent arithmetic.
  - Breakfast demand planning engine with PRNG Seed 42 synthetic data.
  - Late-arrival detection engine.
  - Governed approval workflow simulation.
  - Management KPI engine (Occupancy, ADR, RevPAR, TrevPAR).
  - Open-science evidence register and ADR viewer.
  - STRIDE threat model and GDPR Article 25 compliance documentation.
  - Automated Vitest unit test suite.

### Change Record
| Field | Value |
|-------|-------|
| Change ID | GOV-CHG-001 |
| Objective | Establish foundational portfolio codebase with reproducible hospitality operations demonstrator. |
| Note | This record was reconstructed retrospectively. |
