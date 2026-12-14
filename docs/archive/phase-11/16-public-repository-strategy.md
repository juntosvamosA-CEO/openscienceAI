# Neutral Public Repository Strategy — Phase 11.1

**Constraint:** Design only. **Do not create or publish** the new repository yet. Preserve the existing private repository and its complete history.

**Maps to:** P0-CONF-001

---

## Strategy summary

| Private repo (current) | Proposed public repo (future) |
|------------------------|-------------------------------|
| Keep **PRIVATE** with full Git history, PRs, Actions logs | New **neutral** repository with **fresh history** |
| Continues as working / audit source of truth | Allowlist export of **approved files only** |
| No force-push / no history rewrite required for privacy | No import of private `.git` objects |

---

## Allowlist-based export procedure (proposed)

1. Owner records rights + license + naming decisions.  
2. Maintainer generates an export manifest from the approved allowlist (below).  
3. Copy files into a clean tree (no `.git`).  
4. Initialize new repo; single initial commit (or small curated history of sanitized releases only).  
5. Apply approved LICENSE files + NOTICE + CITATION.cff (after authorization).  
6. Run full reproducibility + confidentiality scan on the export tree.  
7. Publish only after owner go/no-go.

---

## Proposed public artifact allowlist

| Include | Examples |
|---------|----------|
| Reference software | `src/`, `tests/`, `e2e/`, `scripts/`, `package.json`, lockfile, Vite/TS/Tailwind config |
| Portfolio shell docs | Root `README.md` (sanitized), `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md` (sanitized scientific entries) |
| Governance (public) | `docs/governance/**`, `docs/methodology/**`, `docs/decisions/**`, `docs/security/**` (non-restricted) |
| Evidence | Canonical `evidence.json` + human indexes + ADRs |
| Case-study libraries | Approved Markdown docs, synthetic data dictionaries, module manifests, export READMEs |
| PDF exports | Only after regen + confidentiality pass |
| Reproducibility | Test instructions, seeds, financial verify scripts |

---

## Explicit exclusions

| Exclude | Reason |
|---------|--------|
| Private Git history / author emails / org merge metadata | P0-CONF-001 |
| Historical PR discussions and Actions artifacts from private repo | Identity / process leakage |
| `docs/archive/phase-11/restricted/**` and `*.local.md` | Sensitive findings |
| Personal filesystem metadata (`file://`, absolute home paths) | Username leakage |
| Unapproved EMP/CON narratives | Rights undecided |
| Unrelated proprietary project references | AGENTS.md §2.2 |
| Credentials, `.env*`, keys | Security |

---

## Preserve in public scientific record

- Evidence IDs and classifications  
- ADR identifiers and decisions  
- Sanitized CHANGELOG methodology entries  
- Reproducibility instructions (seed, lockfile, test commands)  
- FAIR-oriented metadata (without invented DOIs)

---

## Owner decision required

- [ ] Approve **fresh neutral public repo** strategy (recommended)  
- [ ] Accept publishing **this** private history publicly (not recommended)  
- [ ] Defer hosting decision

**Do not create the public repository in Phase 11.1.**
