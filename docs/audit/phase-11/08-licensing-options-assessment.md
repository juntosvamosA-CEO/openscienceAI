# Licensing Options Assessment — Phase 11

**Constraint:** Do **not** apply a license without explicit owner authorization. No license file is introduced as a commitment in this audit beyond optional draft discussion.

---

## Artifact classes

| Class | Examples | Licensing consideration |
|-------|----------|-------------------------|
| Reference software | `src/`, tests, scripts | OSI license (MIT/Apache-2.0) common for portfolios |
| Research / PM documentation | `case-studies/**/documents/`, `docs/` | Often CC-BY-4.0 or CC-BY-SA; can differ from code |
| Synthetic datasets | Hub CSVs, generators | Prefer explicit data license (CC0 / CC-BY) |
| Third-party material | Vendor doc excerpts/links | Do not relicense; keep citations |
| Contribution inbound | PRs | Need CLA or DCO once public |

---

## Separate code vs documentation licenses

| Approach | Implication |
|----------|-------------|
| Single MIT/Apache for whole repo | Simple; may be awkward for narrative case studies |
| Code MIT + docs CC-BY-4.0 | Clear reuse for text vs software; needs LICENSE + NOTICE / README table |
| All rights reserved until decided | Correct default while private; blocks community reuse |

---

## Options (owner choose)

1. **Remain private / all rights reserved** until clearance + brand review complete.  
2. **Public source-available** with SPDX identifiers after IP-P0 clearance.  
3. **Dual-license** code vs documentation as above.  
4. **Dataset carve-out** for synthetic fixtures.

---

## Explicit non-action

No `LICENSE` applied by this audit. Proposed `CITATION.cff` uses placeholders and must not invent institutional affiliation or DOI.

---

## Phase 11.1 preferred architecture (still unauthorized)

See [15-proposed-licensing-architecture.md](15-proposed-licensing-architecture.md):

- Apache-2.0 — eligible reference software  
- CC-BY-4.0 — eligible research documentation  
- CC0-1.0 — eligible synthetic datasets  

Third-party exceptions and contribution policy are drafted there. **Do not apply without owner authorization.**
