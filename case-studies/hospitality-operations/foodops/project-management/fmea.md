# FMEA — FoodOps Reference (Prospective)

| Failure mode | Effect | Cause | Detection | Mitigation in reference | Severity |
|--------------|--------|-------|-----------|-------------------------|----------|
| Partial receipt write | Inflated stock | Mid-command crash | T03 | Atomic commit | High |
| Duplicate POS apply | Double consumption | Replay | Idempotent externalId | High |
| Bad invoice attachment | Silent skip | Corrupt file | T09 quarantine | High |
| Over-receive | Unauthorized stock | No outstanding check | Domain guard | High |
| Auto PO from forecast | Unwanted orders | Missing human gate | Suggestions only | Medium |
