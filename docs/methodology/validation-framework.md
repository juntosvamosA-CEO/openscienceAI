# Validation Framework

**Document ID:** METH-DOC-002  
**Version:** 1.0  
**Date:** 2026-10-29  
**Change Reference:** GOV-CHG-003  
**Status:** Active

---

## 1. Purpose

This document defines the validation and verification approach applied across the OpenscienceAI portfolio. It distinguishes between automated technical validation, manual review validation, and operational validation, and specifies the minimum requirements for each type of change.

---

## 2. Validation Hierarchy

```
Level 1 — Automated Unit Tests (Vitest)
    ↓ Highest confidence for deterministic business logic

Level 2 — TypeScript Compilation (tsc)
    ↓ Type safety and interface contract verification

Level 3 — Production Build (Vite)
    ↓ Bundle integrity and import resolution

Level 4 — Static Analysis (oxlint)
    ↓ Code quality and common error patterns

Level 5 — Security Audit (npm audit)
    ↓ Known dependency vulnerabilities

Level 6 — Manual Review
    ↓ Anonymization, content accuracy, governance compliance
```

All changes to `main` must pass Levels 1–5 before merge. Level 6 is required before any public release.

---

## 3. Automated Test Coverage

### Test Suite: Hospitality Prototype

| Test File | Scenarios Covered | Count |
|-----------|------------------|-------|
| `tests/features/hospitality/reconciliation.test.ts` | Integer-cent arithmetic; floating-point elimination; multi-outlet totals | 9 |
| `tests/features/hospitality/breakfast.test.ts` | Multi-occupancy counts; cancellation exclusion; departure boundary | 6 |
| `tests/features/hospitality/late-arrival.test.ts` | Urgency classification; guaranteed vs non-guaranteed rooms | 5 |
| `tests/features/hospitality/workflow.test.ts` | State transition sequence; discrepancy halt; human approval side-effect | 5 |
| `tests/features/hospitality/kpi.test.ts` | Occupancy/ADR/RevPAR/TrevPAR; divide-by-zero protection | 4 |
| `tests/features/hospitality/synthetic-data.test.ts` | PRNG reproducibility (100 iterations); FAIR data compliance | 2 |
| `tests/security/privacy-audit.test.ts` | No real client identifiers in fixture data | 6 |
| **Total** | | **37** |

> **Baseline as of 2026-10-29:** 37/37 tests passing. This number must not decrease without explicit documentation.

---

## 4. Validation Requirements by Change Type

### 4.1 Business Logic Changes (engines, lib/)

Required validations:
- [ ] Corresponding Vitest unit test added or updated.
- [ ] Test covers: happy path, edge cases (zero values, empty arrays, boundary dates), error conditions.
- [ ] `npm test` passes with no failures.
- [ ] `npm run build` passes with no TypeScript errors.
- [ ] CHANGELOG.md updated with test results.

### 4.2 Documentation Changes

Required validations:
- [ ] Evidence classifications verified against source (no classification inflation).
- [ ] Claims are factually accurate and appropriately hedged.
- [ ] No real client identifiers introduced.
- [ ] No unrelated external or proprietary project content introduced.
- [ ] `npm test` and `npm run build` still pass (documentation changes should not break code).

### 4.3 UI Component Changes

Required validations:
- [ ] `npm run build` passes.
- [ ] `npm test` passes.
- [ ] Visual review confirms no inadvertent content changes.
- [ ] No new external API calls or data dependencies introduced.

### 4.4 Governance / Workflow Changes

Required validations:
- [ ] Governance document reviewed against GOV-001 to GOV-011.
- [ ] Cross-references between documents verified.
- [ ] `npm test` and `npm run build` still pass.
- [ ] Decision log entry created if this is a significant policy decision.

### 4.5 Security-Related Changes

Required validations:
- [ ] `npm audit` run; no new high or critical vulnerabilities.
- [ ] Regex scan performed for credential patterns.
- [ ] Manual review of changed files for inadvertent data exposure.
- [ ] SECURITY.md updated if the change affects the security posture.

---

## 5. Pre-Publication Validation Checklist

Before any GitHub remote push (public or private):

```bash
# 1. Tests
npm test
# Expected: all tests pass, no failures

# 2. Build
npm run build
# Expected: clean build, no TypeScript errors

# 3. Security audit
npm audit
# Expected: no high or critical vulnerabilities

# 4. Credential scan (basic — not exhaustive)
git log -p | grep -iE "password|secret|token|api_key|bearer" | head -20

# 5. External project boundary check
# Verify no unrelated proprietary project identifiers remain in src/
# Expected: no results

# 6. Sensitive term check
grep -r "hotel\|hostel\|resort" src/content/ | grep -v "hospitality\|Hospitality"
# Review any results manually
```

---

## 6. Evidence Verification Protocol

When adding evidence to the evidence register, follow this verification protocol:

1. **Assign a classification** from: `Directly Observed`, `Implemented in Prototype`, `Tested`, `Proposed`, `Pending`.
2. **Set `testedInCi`** accurately:
   - `true` only if a Vitest test covers this claim AND the test passes in CI.
   - `false` for all other classifications.
3. **Provide `artifactRef`** pointing to the relevant test file or document.
4. **Re-verify** after any subsequent code change that could affect the claim.
5. **Update classification** if the implementation maturity changes (e.g., `Proposed` → `Implemented in Prototype` → `Tested`).

**Never inflate a classification.** A claim that has been architecturally specified but not yet implemented remains `Proposed`, not `Implemented in Prototype`.

---

## 7. Validation Limitations

The following validation gaps are known and accepted at this stage:

| Gap | Severity | Mitigation |
|-----|----------|-----------|
| No formal integration tests covering component rendering | Low | Prototype is visual-review only for UI |
| No performance/load tests | Low | No performance claims are made |
| No penetration testing | Low | Static prototype with no backend; no personal data |
| Privacy audit test uses regex pattern matching (not exhaustive anonymization proof) | Medium | Manual review required before public release |
| No accessibility (a11y) automated testing | Low | Future enhancement |

