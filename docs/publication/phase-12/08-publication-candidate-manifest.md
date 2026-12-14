# Publication Candidate Manifest — Phase 12

**Document ID:** PUB-CAND-001  
**Version:** 1.0.0  
**Date:** 2026-12-14  
**Change ID:** GOV-CHG-023  
**Machine-readable twin:** [`publication-candidate-manifest.json`](publication-candidate-manifest.json)

---

## Package type

**Local / private staging only.** Hosting strategy remains **UNDECIDED** (ODR-008).

## Fail-closed policy

Uncertain materials must **not** be exported as approved content.

| Bucket | Contents in Phase 12 |
|--------|----------------------|
| Publication-eligible (approved) | **Empty** (`[]`) |
| Pending | IA software, docs, evidence, synthetic data, mixed case-study trees |
| Rewrite required | EMP immersion, FoodOps SRC derivatives, warehouse immersion, enterprise blueprint reconstr., Hub consulting |
| Third-party exceptions | Vendor citations, npm deps, staged license legal texts (cite/notice only) |
| Restricted | Phase 11 restricted companion; private Git metadata |
| Excluded | Restricted + secrets + unrelated proprietary + git history flip |

## Staging directory

`docs/publication/phase-12/staging/` holds only the fail-closed marker README.  
No approved export tree is materialized.

## Forbidden operations (Phase 12)

- Create a new remote repository  
- Publish a GitHub Release  
- Change repository visibility  
- Copy PENDING/REWRITE_REQUIRED/EXCLUDED paths into an “approved” export set  
