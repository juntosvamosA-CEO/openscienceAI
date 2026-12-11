# Change Management Policy

**Document ID:** GOV-DOC-002  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## 1. Purpose

This policy defines the structured process for recording, justifying, reviewing, and verifying all changes to the OpenscienceAI portfolio. It implements the GOV-001 to GOV-011 governance framework in practical operational terms.

---

## 2. Change Identification

Every change must be assigned a unique **Change ID** in the format `GOV-CHG-NNN`.

| Field | Format | Example |
|-------|--------|---------|
| Change ID | `GOV-CHG-NNN` | `GOV-CHG-003` |
| Date | ISO 8601 | `2026-10-29` |
| Branch | `feat/`, `fix/`, `docs/`, `gov/` prefix | `docs/governance-framework` |

---

## 3. Change Types

| Type | Prefix | Description |
|------|--------|-------------|
| Feature | `feat/` | New functionality or case study content |
| Bug Fix | `fix/` | Correcting a defect |
| Documentation | `docs/` | Adding or improving documentation |
| Governance | `gov/` | Governance framework, policies, or templates |
| Security | `sec/` | Security-related changes |
| Refactor | `refactor/` | Code restructuring without behavior change |

---

## 4. Required Change Record Fields

Every entry in `CHANGELOG.md` must include:

| Field | Required | Notes |
|-------|----------|-------|
| Change ID | Yes | Sequential `GOV-CHG-NNN` |
| Author | Yes | Name or alias |
| Date | Yes | ISO 8601 |
| Objective | Yes | What this change aims to achieve |
| Methodology | Yes | Approach used; justify if non-obvious |
| Affected Files | Yes | List modified files |
| Evidence | Yes | What evidence supports this change |
| Tests Performed | Yes | Commands run and results |
| Verification | Yes | How the change was verified |
| Limitations | Conditional | Known gaps or incomplete areas |
| Git Commit / Issue | Yes | Link to Git SHA or GitHub issue |
| Retrospective Flag | Conditional | If record was created after implementation |

---

## 5. Change Process

```
1. IDENTIFY
   └── Define change type, affected files, and objective.

2. JUSTIFY
   └── Document why the change is needed (GOV-002).

3. PLAN
   └── Select methodology and define success criteria (GOV-003, GOV-004).

4. IMPLEMENT
   └── Make changes on a branch following code standards.

5. VERIFY
   └── Run: npm test && npm run build
   └── Manually verify anonymization and scope compliance.

6. DOCUMENT
   └── Update CHANGELOG.md with complete change record.
   └── Update affected documentation.

7. REVIEW
   └── Open pull request using PR template.
   └── Await reviewer approval.

8. MERGE
   └── Squash or merge to main with descriptive commit message.
```

---

## 6. Emergency Changes

For critical security fixes:

1. Work on a `sec/` prefixed branch.
2. Minimise scope to the security fix only.
3. Run `npm test` and `npm run build` before merging.
4. Document with a change record immediately after merge.
5. Report in `SECURITY.md` if relevant to a reported vulnerability.

---

## 7. Retrospective Records

Changes implemented before this policy was adopted may be reconstructed retrospectively. All retrospective records must include:

- `[Retrospective]` label clearly visible.
- Best-available evidence from Git history and file inspection.
- Explicit statement of what could and could not be reconstructed.

The earliest two commits (`78b6b7b`, `7c91613`) are documented retrospectively in CHANGELOG.md.

---

## 8. Prohibited Actions

The following actions are always prohibited regardless of urgency:

- Force-pushing to `main` without explicit maintainer approval.
- Destructive history rewrites (`git rebase -i` with squash of shared commits, `git push --force` on public branches).
- Publishing to a public GitHub remote without explicit authorization from the portfolio owner.
- Committing credentials, live API keys, or real client data.
- Merging without passing `npm test` and `npm run build`.
- Merging archived local pre-publication history into the clean `publication-root` / `origin/main` branch.

---

## 9. Future Development & Clean-History Synchronization Policy

The published GitHub repository uses an isolated clean root commit (`publication-root` pushed to `origin/main`) so its remote history remains strictly independent of archived local commits.

1. **Never merge archived local history into `origin/main`:** Do not run `git push origin main` from the archived local branch or merge the archived branch into `publication-root`.
2. **Use a clean working branch or fresh clone:**
   - Either create feature branches directly from `publication-root` (or `origin/main`):
     ```bash
     git fetch origin
     git checkout -b feat/my-change origin/main
     ```
   - Or establish a separate clean local clone from `origin` for all day-to-day development after initial publication.
3. **Push only clean branches to `origin`:** Open pull requests against `origin/main` and verify CI passes before merging.

