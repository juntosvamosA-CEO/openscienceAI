# Proposed Licensing Architecture — Phase 11.1

**Constraint:** Prepare only. **Do not apply** LICENSE files or SPDX commitments without explicit owner authorization. Do not fabricate copyright holders.

**Maps to:** P0-IP-002

---

## Recommended split (pending authorization)

| Class | Proposed SPDX | Applies to (eligible material only) |
|-------|---------------|-------------------------------------|
| Reference software | **Apache-2.0** | `src/`, `tests/`, `e2e/`, `scripts/`, build config |
| Research documentation | **CC-BY-4.0** | Eligible `case-studies/**` docs, `docs/**` (excluding restricted audit) |
| Synthetic datasets | **CC0-1.0** | Synthetic fixtures / CSV generators explicitly listed as data |
| Third-party | **No relicense** | Vendor citations, logos (prefer text names only), quoted docs |

---

## Implications of separate code vs documentation licenses

| Topic | Implication |
|-------|-------------|
| Reuse of engines | Apache-2.0 allows use with patent grant and NOTICE obligations |
| Reuse of case-study prose | CC-BY-4.0 requires attribution; not the same as software license |
| Mixed PRs | Contributors must understand dual licensing; CONTRIBUTING should state inbound license |
| Data | CC0 maximizes reuse of synthetic fixtures; still must exclude any non-synthetic residue |
| Unclear-rights material | **Cannot** be licensed until cleared or rewritten; keep out of public allowlist |

---

## Path-level matrix (proposal)

| Path pattern | Proposed license | Exception / gate |
|--------------|------------------|------------------|
| `src/**` | Apache-2.0 | Owner clearance |
| `tests/**`, `e2e/**` | Apache-2.0 | Owner clearance |
| `scripts/**` | Apache-2.0 | Owner clearance |
| `docs/governance/**`, `docs/methodology/**`, `docs/decisions/**` | CC-BY-4.0 | Owner clearance |
| `docs/archive/phase-11/restricted/**` | **Unlicensed / private** | Never publish |
| `case-studies/**/results/evidence.json` | CC-BY-4.0 (docs) | Owner clearance |
| `case-studies/**` immersion / consulting narratives | **Deferred** | EMP/CON gate |
| Synthetic fixture files | CC0-1.0 | Explicit file allowlist |
| `CITATION.cff` | Metadata only | Placeholders until authorship confirmed |

---

## Contribution policy (draft text for owner approval)

> Contributions to the public repository would be accepted under the same dual license as the corresponding path class (Apache-2.0 for software; CC-BY-4.0 for documentation). A Developer Certificate of Origin (DCO) or CLA should be chosen before accepting external PRs. Do not contribute third-party proprietary material.

---

## Explicit non-action

No `LICENSE`, `LICENSE-DOC`, or `LICENSE-DATA` file is applied by Phase 11.1.
