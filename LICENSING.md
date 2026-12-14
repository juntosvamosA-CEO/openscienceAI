# Licensing — openscienceAI

**Status:** Applied to **CLEARED** artifacts only.  
**Public release:** Authorized for this existing repository (ODR-013). The grant below still covers CLEARED materials only.

This repository uses a **split licensing architecture**. There is **no** single blanket `LICENSE` that grants rights to excluded or third-party materials.

| Material class | SPDX | License text |
|----------------|------|----------------|
| Cleared reference software (`labs/src/`, `labs/tests/`, `labs/e2e/`, `labs/scripts/`, labs build configs) | **Apache-2.0** | [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0) |
| Cleared research & documentation | **CC-BY-4.0** | [`LICENSE-DOCUMENTATION`](LICENSE-DOCUMENTATION) |
| Cleared synthetic datasets / fixture data | **CC0-1.0** | [`LICENSE-DATA`](LICENSE-DATA) |
| npm dependencies | Original package licenses | [`THIRD-PARTY-NOTICES`](THIRD-PARTY-NOTICES) |
| Vendor TARGET citations | Cite only — do not relicense | Case-study reference sections |
| Restricted audit companions | **Unlicensed / excluded** | `docs/archive/phase-11/restricted/` |

Machine-readable path map: [`docs/publication/phase-12/licensing-manifest.json`](docs/publication/phase-12/licensing-manifest.json).  
Rights register: [`docs/publication/phase-12/publication-rights-register.json`](docs/publication/phase-12/publication-rights-register.json).

## Overlap rule (fixtures)

TypeScript fixture modules under `labs/src/features/*/fixtures/` are part of the software tree (**Apache-2.0**) and also carry a **CC0-1.0** dedication for eligible synthetic data values. The publication inventory records the CC0 data artifact for those paths; the Apache software grant still covers the source files as software.

## Explicit exclusions (not licensed by this grant)

- `docs/archive/phase-11/restricted/**` (including local sensitive companions)
- Secrets / `.env*`
- Unrelated proprietary projects (`AGENTS.md` §2.2)
- Third-party vendor documentation and npm packages (original terms only)

## Notices

See [`NOTICE`](NOTICE) for portfolio attribution guidance and [`THIRD-PARTY-NOTICES`](THIRD-PARTY-NOTICES) for dependency licenses.
