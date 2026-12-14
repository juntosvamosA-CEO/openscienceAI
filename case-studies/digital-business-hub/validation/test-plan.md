# Test Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-VAL-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Levels** | Unit (Script libraries), integration, UAT |

---

## 1. Objectives

Verify hub behavior against [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) with emphasis on **imports, consent, concurrency, and quotas** (FMEA themes).

**Portfolio note:** This repository does not host Client Helix production Script code; tests below describe **pilot tenant** execution.

---

## 2. Test levels

| Level | Scope | Owner | Tools |
|-------|-------|-------|-------|
| L1 Component | Pure functions: email normalize, dedupe key, schema validate | Delivery | Apps Script QUnit or clasp + local Vitest mirror if extracted |
| L2 Integration | End-to-end import batches, form triggers | IT Admin + Ops | Pilot workbook, sandbox exports |
| L3 Security | Group access, AppSheet filters | IT Admin | Manual + checklist |
| L4 UAT | Business scenarios | Business roles | [`../project-management/uat-plan.md`](../project-management/uat-plan.md) |

---

## 3. L1 test cases (representative)

| TC ID | Function | Input | Expected |
|-------|----------|-------|----------|
| TC-NORM-01 | `normalizeEmail` | ` User@Example.COM ` | `user@example.com` |
| TC-DED-01 | `leadDedupeKey` | same email + campaign | collision detected |
| TC-SCH-01 | `validateOrderRow` | missing `external_order_id` | reject with code |
| TC-CSV-01 | `sanitizeCsvCell` | `=CMD()` prefix | stripped / rejected |
| TC-VER-01 | `checkRecordVersion` | stale version | conflict |

---

## 4. L2 integration scenarios

| TC ID | Scenario | Pass criteria |
|-------|----------|---------------|
| TC-INT-01 | Full order CSV import | Row counts match; log SUCCESS |
| TC-INT-02 | Partial file mid-quota | Continuation run completes; log PARTIAL then SUCCESS |
| TC-INT-03 | Meta CSV schema v2 | FAIL until mapping updated |
| TC-INT-04 | Form flood 50 submits | No Script hard fail; alerts bounded |
| TC-INT-05 | KPI Sunday job | Summary tab values match Finance fixture |

---

## 5. Non-functional tests

| TC ID | NFR | Method |
|-------|-----|--------|
| TC-NFR-Q01 | 6 min execution cap | Import 10k rows chunked | Wall clock via execution log |
| TC-NFR-S01 | No secrets in cells | Scanner script on workbook | Zero matches |
| TC-NFR-P01 | Consent gate | Outreach script on withheld consent | Block + audit row |

---

## 6. Test data

| Dataset | Source | PII |
|---------|--------|-----|
| `orders_sample_v1.csv` | Synthetic generator | None |
| `meta_sample_v1.csv` | Synthetic | None |
| Pilot copy | Client Helix redacted export | Real — pilot only |

---

## 7. Entry / exit (technical)

| Entry | Exit |
|-------|------|
| Schema v1 frozen | L2 pass rate ≥ 95% |
| Script deployed to pilot | All S1 defects closed |
| | UAT entry criteria met |

---

## 8. References

- [`experimental-protocol.md`](experimental-protocol.md)  
- [`../project-management/fmea.md`](../project-management/fmea.md)