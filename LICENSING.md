# Licensing — openscienceAI

**Status:** Applied to **CLEARED** artifacts only (Phase 12.1 / GOV-CHG-024).  
**Public release:** Authorized for v1.0.0 of this existing repository (ODR-013). ODR-009 remains the record that release required an explicit authorization. The grant below still covers CLEARED materials only.

This repository uses a **split licensing architecture**. There is **no** single blanket `LICENSE` that grants rights to excluded or third-party materials.

| Material class | SPDX | License text |
|----------------|------|----------------|
| Cleared reference software (`src/`, `tests/`, `e2e/`, `scripts/`, build configs) | **Apache-2.0** | [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0) |
| Cleared research & documentation | **CC-BY-4.0** | [`LICENSE-DOCUMENTATION`](LICENSE-DOCUMENTATION) |
| Cleared synthetic datasets / fixture data | **CC0-1.0** | [`LICENSE-DATA`](LICENSE-DATA) |
| npm dependencies | Original package licenses | [`THIRD-PARTY-NOTICES`](THIRD-PARTY-NOTICES) |
| Vendor TARGET citations | Cite only — do not relicense | Case-study reference sections |
| Restricted audit companions | **Unlicensed / excluded** | `docs/audit/phase-11/restricted/` |

Machine-readable path map: [`docs/publication/phase-12/licensing-manifest.json`](docs/publication/phase-12/licensing-manifest.json).  
Rights register: [`docs/publication/phase-12/publication-rights-register.json`](docs/publication/phase-12/publication-rights-register.json).

## Overlap rule (fixtures)

TypeScript fixture modules under `src/features/*/fixtures/` are part of the software tree (**Apache-2.0**) and also carry a **CC0-1.0** dedication for eligible synthetic data values. The publication inventory records the CC0 data artifact for those paths; the Apache software grant still covers the source files as software.

## Explicit exclusions (not licensed by this grant)

- `docs/audit/phase-11/restricted/**` (including local sensitive companions)
- Secrets / `.env*` (except documented `.env.example` patterns if tracked)
- Unrelated proprietary projects (`AGENTS.md` §2.2)
- Third-party vendor documentation and npm packages (original terms only)

## Notices

See [`NOTICE`](NOTICE) for portfolio attribution guidance and [`THIRD-PARTY-NOTICES`](THIRD-PARTY-NOTICES) for dependency licenses.
