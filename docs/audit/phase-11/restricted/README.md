# Restricted / local-only audit companions

**Status:** NOT FOR PUBLIC RELEASE

This directory may hold machine-local notes that expand on sanitized findings in the parent Phase 11 reports (e.g., exact git author email patterns, filesystem usernames already removed from the tree, GitHub org linkage detail).

- Tracked in git: **this README only**
- Gitignored: all other files under this path
- Do not paste secrets, credentials, real client names, or production endpoints into committed files

If a local companion file is needed for owner review, create it locally as `SENSITIVE-FINDINGS.local.md` (ignored) and keep the publication-bound reports sanitized.
