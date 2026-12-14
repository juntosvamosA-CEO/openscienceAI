# Historical Confidentiality Audit — Phase 11 (Sanitized)

**Publication-bound version.** Raw expansions: `restricted/` (local-only).

---

## Scope covered

| Surface | Coverage |
|---------|----------|
| Current tracked tree | Credential regexes, emails/phones, employer/client brand heuristics, private IPs/URLs |
| Git history | 37 commits all branches; pickaxe for common secret literals; author metadata enumeration |
| Remotes / tags | `origin` branches; **no tags** |
| Pull requests | PRs #1–#7 bodies via `gh` |
| GitHub Actions | `.github/workflows/ci.yml`; recent run list / spot log scan |
| PDFs | 48 exports; `pdfinfo` samples + `pdftotext` corpus scan |
| Images | Hub `_verify-png` QA renders (gitignored pattern) |
| Config | `.env.example` only |
| Synthetic datasets | Hub CSVs; hospitality privacy tests |

**Limitations:** No `exiftool`; not every PDF byte manually reviewed; PR review-thread comments beyond bodies not exhaustively scraped.

---

## Current-tree findings

| ID | Sev | Finding | Status |
|----|-----|---------|--------|
| CT-P0 | P0 | Credential/secret literals | **None found** |
| CT-P1 | P1 | Real client/hotel PII or live endpoints | **None found** |
| CT-P2-001 | P2 | Local filesystem username in Phase 5 `file://` links | **Corrected** on audit branch |
| CT-P2-002 | P2 | Excluded-product token in portfolio-facing policy text | **Partially corrected** (neutral AGENTS §2.2 language) |
| CT-P2-003 | P2 | Publication checklist marked history/evidence items verified without audit gate | **Corrected** (`verified: false` for gated items) |
| CT-P3-001 | P3 | Hub synthetic phones/names | Acceptable with awareness |
| CT-P3-002 | P3 | `@trade.example` email | **Corrected** → `@example.invalid` |

**Current-tree verdict:** Clean for credentials and operational client identifiers.

---

## Historical / platform findings

| ID | Sev | Finding |
|----|-----|---------|
| H-P0 | P0 | Secrets in history (searched patterns) | **None found** |
| H-P2-001 | P2 | Organizational email domain on **8** merge commits (immutable without rewrite) |
| H-P2-002 | P2 | Legal name in author field on **29** commits |
| H-P2-003 | P2 | GitHub org/login naming creates recoverable linkage to excluded external product |
| H-P2-004 | P2 | Co-authored-by bot trailers in commit bodies (non-secret) |

---

## Publication block assessment

| Criterion | Blocks public release? |
|-----------|------------------------|
| Live credentials / keys | **No** |
| Client PII / production endpoints in tree | **No** |
| Strict organizational boundary + personal metadata exposure on public flip | **Conditionally yes** until owner chooses remediation |

**Recommended remediation (no history rewrite):** Prefer publishing a **sanitized tree to a neutral public repository** (fresh history). Keep this private repo private. Alternatively accept retained metadata and document acceptance.

---

## Indirect identification risks

Temporal + sector fingerprints (July/August/October 2026 immersions), fictional **Client Helix** pseudonym stability, and GitHub namespace linkage. Not direct client names in tree.
