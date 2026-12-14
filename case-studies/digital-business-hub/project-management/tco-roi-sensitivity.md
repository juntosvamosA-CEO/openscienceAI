# TCO / ROI Sensitivity — Client Helix Hub (Illustrative Options A–D)

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-014 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

> **⚠ SYNTHETIC FINANCIAL SCENARIOS:** All currency figures below are **illustrative** modeling inputs for option comparison. They are **not** measured Client Helix savings, audited costs, or authorized investment returns. **No measured savings** are claimed.

---

## 1. Purpose

Compare **total cost of ownership (TCO)** and **sensitivity** of net benefit across four architectural options. Support Option **B** as **APPROVED BASELINE** (ADR-HUB-001). Option **D** is a future path — **not** the approved baseline.

---

## 2. Pricing references (public docs)

| Service | Reference | Accessed |
|---------|-----------|----------|
| Google Workspace editions | [Workspace pricing](https://workspace.google.com/pricing.html) | 2026-12-14 |
| AppSheet | [AppSheet pricing](https://about.appsheet.com/pricing/) | 2026-12-14 |
| Apps Script | Included with Workspace; quotas per [Apps Script limits](https://developers.google.com/apps-script/guides/services/quotas) | 2026-12-14 |

**Note:** Client Helix may already pay Workspace — marginal license delta below is **synthetic**, not an invoice reconstruction.

---

## 3. Shared modeling assumptions (synthetic)

| Assumption | Value | Label |
|------------|-------|-------|
| Evaluation horizon | 1 year and 3 years | Synthetic |
| Currency | EUR | Synthetic |
| FTE blend rate (internal labor) | €45 / hour loaded | Synthetic proxy |
| Team size affected | 8 users (Sales, Ops, Finance, Owner) | Synthetic |
| Gross benefit lever | **Illustrative** coordinator + sales efficiency bundle | **Not measured** — see §6 |

Benefit inputs are **explicit hypotheses** until Phase 0 time studies complete.

---

## 4. Option definitions

| Option | Description | Baseline status |
|--------|-------------|-----------------|
| **A** | **Manual standardized** — templates, SOPs, shared folders; minimal Script | Comparator |
| **B** | **Workspace-first** — Sheets + Apps Script + AppSheet + Sites | **APPROVED BASELINE** |
| **C** | **External CRM + reporting** — standalone CRM SaaS + BI (e.g. Looker-class) | Not selected |
| **D** | **Future scalable platform** — BigQuery, orchestration, optional Cloud Run | **NOT approved baseline** |

Exclusions for B documented in [`scope-baseline.md`](scope-baseline.md).

---

## 5. Cost structure (synthetic CAPEX & annual OPEX)

### 5.1 One-time CAPEX (EUR, synthetic)

| Line item | A | B | C | D |
|-----------|---:|---:|---:|---:|
| Process design & documentation | 3,000 | 5,000 | 4,000 | 8,000 |
| Workbook / hub build | 0 | 12,000 | 2,000 | 25,000 |
| CRM / BI platform setup | 0 | 0 | 18,000 | 5,000 |
| Integration engineering | 1,000 | 15,000 | 22,000 | 45,000 |
| Training & change | 2,000 | 6,000 | 8,000 | 10,000 |
| GCP data plane (BQ, pipelines) | 0 | 0 | 3,000 | 35,000 |
| **Total CAPEX** | **6,000** | **38,000** | **57,000** | **128,000** |

### 5.2 Annual OPEX (EUR/year, synthetic)

| Line item | A | B | C | D |
|-----------|---:|---:|---:|---:|
| Workspace (marginal seats / tier) | 0 | 1,200 | 1,200 | 2,400 |
| AppSheet (operational apps) | 0 | 4,800 | 0 | 9,600 |
| CRM + BI subscriptions | 0 | 0 | 14,400 | 6,000 |
| Middleware / iPaaS | 0 | 0 | 3,600 | 1,200 |
| GCP / API project contingency (not BQ/Run baseline for B) | 0 | 300 | 1,200 | 18,000 |
| Agency / contractor sustain | 1,200 | 3,600 | 4,800 | 9,600 |
| **Total annual OPEX** | **1,200** | **9,900** | **25,200** | **46,800** |

Workspace/AppSheet amounts align **order-of-magnitude** with public per-user monthly list pricing (Business Standard ~€11.50/user/mo region-dependent; AppSheet Core ~€4–10/user/mo tier-dependent) — **rounded and synthetic** for comparison only.

---

## 6. Illustrative gross benefit (synthetic — not measured)

**Do not present these as realized savings.**

| Benefit bundle (hypothesis) | Annual EUR (illustrative) | Used in options |
|-----------------------------|---------------------------|-----------------|
| Weekly reporting time returned | 8,000–15,000 | A–D (A lowest realization factor) |
| Lead response / conversion uplift | 0–20,000 | B–D only in model |
| Reconciliation error avoidance | 2,000–6,000 | B–D |

### 6.1 Modeled annual gross benefit by option (synthetic)

| Option | Realization factor (illustrative) | Annual gross benefit |
|--------|-----------------------------------|----------------------|
| A | 35% of upper bundle | **€8,000** |
| B | 70% | **€22,000** |
| C | 75% | **€24,000** |
| D | 85% | **€28,000** |

---

## 7. TCO summary

**TCO = CAPEX + (annual OPEX × years)**

| Option | TCO (1Y) | TCO (3Y) |
|--------|---------:|---------:|
| A | 7,200 | 9,600 |
| B | 47,900 | 67,700 |
| C | 82,200 | 132,600 |
| D | 174,800 | 268,400 |

---

## 8. Net benefit & ROI (synthetic)

**Net benefit (N years) = (annual gross benefit × N) − TCO(N)**

**ROI (N years) = net benefit / TCO × 100%**

**Payback:** first year where cumulative net benefit ≥ 0 (illustrative).

### 8.1 One-year horizon

| Option | Gross benefit (1Y) | TCO (1Y) | Net benefit | ROI (1Y) | Payback (1Y) |
|--------|-----------------:|---------:|------------:|---------:|:-------------|
| A | 8,000 | 7,200 | **+800** | +11% | ~11 months (illustrative) |
| B | 22,000 | 47,900 | **−25,900** | −54% | Not within 1Y |
| C | 24,000 | 82,200 | **−58,200** | −71% | Not within 1Y |
| D | 28,000 | 174,800 | **−146,800** | −84% | Not within 1Y |

### 8.2 Three-year horizon

| Option | Gross benefit (3Y) | TCO (3Y) | Net benefit | ROI (3Y) | Payback (3Y) |
|--------|-------------------:|---------:|------------:|---------:|:-------------|
| A | 24,000 | 9,600 | **+14,400** | +150% | Month ~11 (illustrative) |
| B | 66,000 | 67,700 | **−1,700** | −3% | ~3.1 years (illustrative) |
| C | 72,000 | 132,600 | **−60,600** | −46% | Not within 3Y |
| D | 84,000 | 268,400 | **−184,400** | −69% | Not within 3Y |

### 8.3 Sensitivity note (Option B)

If **measured** annual benefit were €30k (not claimed today), 3Y net benefit becomes **+€22.3k** and ROI **+33%**. Conversely, at €15k/year benefit, 3Y ROI stays negative. This underscores the need for **baseline measurement**, not spreadsheet optimism.

---

## 9. Interpretation (non-financial)

| Option | When it wins logically | Why Client Helix chose B |
|--------|------------------------|--------------------------|
| A | Cash-constrained, very low volume | Under-serves lead SLA and marketing tie-in |
| **B** | Workspace skills, &lt;100k order lines, need auditable hub | **Approved** — fits team and ADR-001 |
| C | Mature sales org needing SaaS CRM features day one | OPEX + integration; no CRM today but team small |
| D | Volume/compliance breaks Sheets | **Not baseline** — revisit on triggers in charter |

---

## 10. Triggers to revisit economics

| Trigger | Re-evaluate toward |
|---------|-------------------|
| Master workbook &gt; 8M cells sustained | D archival or warehouse |
| &gt;3 import failures/week from quotas | D or C middleware |
| CRM workflow outgrows AppSheet | C or D |
| Regulatory audit mandates DB RLS | D |

---

## 11. References

- [`business-case.md`](business-case.md) — logic without invented ROI  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)