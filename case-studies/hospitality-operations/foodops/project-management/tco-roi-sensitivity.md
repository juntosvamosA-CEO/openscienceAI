# TCO & ROI Sensitivity Model — FoodOps 365

> **Document ID:** FOPS-DOC-012-SRC · **Version:** 1.1 · **Date:** 2026-12-13  
> **Classification:** ⚠ SYNTHETIC / ILLUSTRATIVE — not measured hotel performance  
> **Linked deliverable:** [`../documents/12-financial-analysis.md`](../documents/12-financial-analysis.md)

**Hard rule:** No figure in this document is an achieved savings claim. Sponsor measurement (Gate 5–6) is required before investment decisions. See evidence non-claims in [`../results/evidence.json`](../results/evidence.json).

---

## 1. Purpose

Provide a transparent cost–benefit **sensitivity frame** so reviewers can see:

1. Which cost drivers dominate TCO  
2. Which benefit levers would have to be true for payback  
3. How conservative / base / optimistic bands behave under identical formulas  

The local reference prototype incurs **no** Power Platform license cost. Production TCO is a separate decision.

---

## 2. Notation (integer euros for readability; cents in code where money engines apply)

| Symbol | Meaning | Unit |
|--------|---------|------|
| \(C_{lic}\) | Annual platform / license seats (Power Platform / Dataverse TARGET) | € / year |
| \(C_{int}\) | Integration build (PMS/POS/OCR adapters) — one-time CAPEX-like | € |
| \(C_{chg}\) | Change management / training — one-time | € |
| \(C_{ops}\) | Annual support / ALM / monitoring OPEX beyond licenses | € / year |
| \(H_{exc}\) | Exception-handling labor hours saved per week (assumption) | hours / week |
| \(W\) | Operating weeks per year | weeks (default 50) |
| \(R\) | Fully loaded hourly rate for F&B / duty staff (assumption) | € / hour |
| \(E_{err}\) | Avoided error / waste / mismatch cost per year (assumption) | € / year |

---

## 3. Formulas

**Year-0 CAPEX (illustrative):**

\[
CAPEX_0 = C_{int} + C_{chg}
\]

**Annual OPEX (illustrative):**

\[
OPEX_{yr} = C_{lic} + C_{ops}
\]

**3-year TCO:**

\[
TCO_3 = CAPEX_0 + 3 \cdot OPEX_{yr}
\]

**Annual gross benefit (illustrative):**

\[
B_{yr} = H_{exc} \cdot W \cdot R + E_{err}
\]

**Annual net benefit:**

\[
N_{yr} = B_{yr} - OPEX_{yr}
\]

**Simple payback (years), only if \(N_{yr} > 0\):**

\[
Payback = \frac{CAPEX_0}{N_{yr}}
\]

**3-year ROI (illustrative):**

\[
ROI_3 = \frac{3 \cdot N_{yr} - CAPEX_0}{TCO_3}
\]

If \(H_{exc} = 0\) and \(E_{err} = 0\), then \(B_{yr} = 0\) and ROI ≤ 0 regardless of license discounts.

---

## 4. Synthetic scenario table (labeled assumptions)

All inputs below are **workshop placeholders**. They are **not** hotel telemetry.

| Input | Conservative | Base | Optimistic | Provenance |
|-------|-------------:|-----:|-----------:|------------|
| \(C_{int}\) (€) | 45 000 | 35 000 | 28 000 | Assumption — vendor days TBD |
| \(C_{chg}\) (€) | 12 000 | 8 000 | 6 000 | Assumption — training scope TBD |
| \(C_{lic}\) (€/yr) | 18 000 | 14 000 | 11 000 | Assumption — seat mix TBD |
| \(C_{ops}\) (€/yr) | 6 000 | 4 500 | 3 500 | Assumption |
| \(H_{exc}\) (h/wk) | 2 | 5 | 8 | **Unknown** — must be measured |
| \(R\) (€/h) | 28 | 32 | 36 | Assumption — loaded rate |
| \(W\) | 50 | 50 | 50 | Calendar convention |
| \(E_{err}\) (€/yr) | 2 000 | 6 000 | 12 000 | **Unknown** — must be measured |

### Derived outputs (same formulas)

| Metric | Conservative | Base | Optimistic |
|--------|-------------:|-----:|-----------:|
| \(CAPEX_0\) | 57 000 | 43 000 | 34 000 |
| \(OPEX_{yr}\) | 24 000 | 18 500 | 14 500 |
| \(B_{yr}\) | 4 800 | 14 000 | 26 400 |
| \(N_{yr}\) | −19 200 | −4 500 | 11 900 |
| \(TCO_3\) | 129 000 | 98 500 | 77 500 |
| Payback (yr) | n/a (net negative) | n/a (net negative) | ≈ 2.9 |
| \(ROI_3\) | negative | negative | ≈ 0.07 |

**Interpretation:** Under these synthetic rates, only the optimistic band shows positive annual net benefit — and even then payback is multi-year. This is a **sensitivity lesson**, not a forecast. Closing Gate 5–6 with measured \(H_{exc}\) and \(E_{err}\) can move the case either direction.

---

## 5. Decision rule

1. Do **not** approve production scale-out on this model alone.  
2. Require before/after measurement of exception hours and mismatch cost with agreed denominators.  
3. Re-run the formulas with sponsor-supplied inputs; preserve integer-cent discipline in any implemented calculator.  
4. Local reference maintenance cost is portfolio engineering — exclude from hotel TCO unless a tenant ops team is funded.

---

## 6. Limitations

- No live license quote, SOW, or time study is attached.  
- Microsoft TARGET mapping may change packaging and price.  
- Benefits omit guest satisfaction and brand effects (unmeasured).  
- Prototype analytics returning `n/a` for missing denominators is intentional honesty, not a KPI failure.

**Related:** [`business-case.md`](business-case.md) · [`../validation/pilot-gates.md`](../validation/pilot-gates.md) · [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md)
