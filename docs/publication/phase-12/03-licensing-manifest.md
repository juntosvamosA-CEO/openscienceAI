# Licensing Manifest — Phase 12

**Document ID:** PUB-LIC-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Machine-readable twin:** [`licensing-manifest.json`](licensing-manifest.json)

---

## Approved architecture (ODR-003…005)

| Class | SPDX | Applies when |
|-------|------|--------------|
| Eligible reference software | **Apache-2.0** | Artifact **CLEARED** + software class |
| Eligible documentation | **CC-BY-4.0** | Artifact **CLEARED** + documentation class |
| Eligible synthetic datasets | **CC0-1.0** | Artifact **CLEARED** + synthetic data class |
| Third-party | No relicense | Cite / NOTICE only |

## Authentic official texts (staged)

| SPDX | Path | Source |
|------|------|--------|
| Apache-2.0 | [`licenses/Apache-2.0.txt`](licenses/Apache-2.0.txt) | https://www.apache.org/licenses/LICENSE-2.0.txt |
| CC-BY-4.0 | [`licenses/CC-BY-4.0.txt`](licenses/CC-BY-4.0.txt) | https://creativecommons.org/licenses/by/4.0/legalcode.txt |
| CC0-1.0 | [`licenses/CC0-1.0.txt`](licenses/CC0-1.0.txt) | https://creativecommons.org/publicdomain/zero/1.0/legalcode.txt |

These files are **preparation artifacts**. Staging them does **not** license the portfolio.

## Root license posture

**No root `LICENSE` file is applied.** A blanket root license would unintentionally imply coverage of uncleared EMP/CON and restricted materials (violates ODR-009).

Prepared templates (not activated):

- [`prepared/LICENSE-APACHE-2.0.template`](prepared/LICENSE-APACHE-2.0.template) — pointer to official text for future CLEARED software package  
- [`prepared/LICENSE-DOC-CC-BY-4.0.template`](prepared/LICENSE-DOC-CC-BY-4.0.template)  
- [`prepared/LICENSE-DATA-CC0-1.0.template`](prepared/LICENSE-DATA-CC0-1.0.template)  
- [`prepared/NOTICE.template`](prepared/NOTICE.template)  
- [`prepared/THIRD-PARTY-NOTICES.template`](prepared/THIRD-PARTY-NOTICES.template)  
- [`prepared/LICENSING.md.template`](prepared/LICENSING.md.template) — mixed-license explainer  

## SPDX / attribution

| Topic | Phase 12 state |
|-------|----------------|
| Path-level SPDX mapping | Proposed only; `appliedSpdx: null` everywhere |
| File-level SPDX headers | Deferred until CLEARED paths exist |
| Copyright line | `PENDING_OWNER_AUTHORIZATION` — do not invent holder names |
| Contributor inbound license | Dual path-class + proposed DCO (owner review) |

## Consistency rule

`licensing-manifest.json.pathMappings[*].rightsStatus` must match `publication-rights-register.json` for the linked `artifactId`. Validation enforces this and forbids `appliedSpdx` unless rights status is **CLEARED**.
