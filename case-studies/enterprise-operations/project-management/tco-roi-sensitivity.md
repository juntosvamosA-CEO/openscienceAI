# TCO / ROI Sensitivity (Illustrative Only)

> **EO-DOC-012-SRC** · Version 1.1 · 2026-12-13  
> **⚠ SYNTHETIC / STRUCTURAL** — No baseline dollars or outcome percentages are asserted (EVID-EO-010)

---

## 1. Purpose

Frame how a sponsor would evaluate economics **after** instrumentation exists. This document supplies transparent formulas and labeled synthetic bands for workshop use. It does **not** assert achieved savings, CSAT movement, or deployment approval.

---

## 2. Variables (sponsor-supplied in a real program)

| Variable | Symbol | Role |
|----------|--------|------|
| Loaded agent hour cost | \(C_h\) | € / hour |
| Pilot agent count | \(N\) | headcount in pilot |
| Pilot weeks | \(W\) | 6–8 design default |
| Hours/week per agent (productive) | \(H\) | assumption |
| Assumed AHT reduction fraction | \(a\) | **Forbidden as claim** until GAP-EO-001 closed |
| Platform variable cost (TARGET) | \(C_p\) | CCAI + model + BQ (assumption) |
| Integration build (one product) | \(C_i\) | one-time |
| Annual support / FinOps overhead | \(C_s\) | € / year |

---

## 3. Formulas

**Pilot labor cost (baseline):**

\[
L_{pilot} = N \cdot W \cdot H \cdot C_h
\]

**Illustrative gross benefit (ONLY if \(a\) measured):**

\[
B_{pilot} = a \cdot L_{pilot}
\]

**Year-0 CAPEX-like:**

\[
CAPEX_0 = C_i + C_{enable}
\]

(where \(C_{enable}\) = enablement / change — assumption)

**Annual OPEX (TARGET):**

\[
OPEX_{yr} = C_p + C_s
\]

**3-year TCO:**

\[
TCO_3 = CAPEX_0 + 3 \cdot OPEX_{yr}
\]

**Simple ROI (illustrative):**

\[
ROI_3 = \frac{3 \cdot (B_{yr} - OPEX_{yr}) - CAPEX_0}{TCO_3}
\]

If \(a = 0\) (no measured handle-time movement), \(B = 0\) and ROI is non-positive absent other verified benefits.

---

## 4. Synthetic scenario bands (workshop placeholders)

| Input | Conservative | Base | Optimistic | Provenance |
|-------|-------------:|-----:|-----------:|------------|
| \(N\) | 20 | 35 | 50 | Pilot design range |
| \(W\) | 8 | 7 | 6 | Design |
| \(H\) (h/wk) | 30 | 32 | 35 | Assumption |
| \(C_h\) (€) | 35 | 40 | 45 | Assumption |
| \(a\) | 0.00 | 0.00 | 0.00 | **Forced zero** — no invented AHT % |
| \(C_i\) (€) | 120 000 | 90 000 | 70 000 | Assumption |
| \(C_{enable}\) (€) | 40 000 | 30 000 | 25 000 | Assumption |
| \(C_p\) (€/yr) | 85 000 | 65 000 | 50 000 | TARGET metering assumption |
| \(C_s\) (€/yr) | 25 000 | 18 000 | 12 000 | Assumption |

### Derived (with \(a = 0\))

| Metric | Conservative | Base | Optimistic |
|--------|-------------:|-----:|-----------:|
| \(L_{pilot}\) | 168 000 | 313 600 | 472 500 |
| \(B_{pilot}\) | 0 | 0 | 0 |
| \(CAPEX_0\) | 160 000 | 120 000 | 95 000 |
| \(OPEX_{yr}\) | 110 000 | 83 000 | 62 000 |
| \(TCO_3\) | 490 000 | 369 000 | 281 000 |
| ROI | n/a (no verified benefit) | n/a | n/a |

**Teaching point:** Until GAP-EO-001 closes with measured \(a\) (or other verified benefit streams), any positive ROI chart would be fabricated. OpenscienceAI therefore publishes **cost structure + zero-benefit honesty**.

---

## 5. Sensitivity dimensions (qualitative)

| If increased… | TCO direction | Benefit uncertainty |
|---------------|---------------|---------------------|
| Model tier quality | ↑ | Depends on grounding (H-EO-02) |
| Assist surface area | ↑ | Requires evaluation gates |
| Log retention | ↑ | Audit benefit, not AHT |
| Approval steps | May ↑ handle time | ↓ execution risk |

---

## 6. Forbidden outputs in OpenscienceAI

- NPV with fabricated inputs  
- “% AHT reduction” without GAP-EO-001  
- CSAT delta claims  
- “Payback in N months” as achieved fact  

**Related:** [`business-case.md`](business-case.md) · [`finops-model.md`](finops-model.md) · [`../documents/06-feasibility-study.md`](../documents/06-feasibility-study.md)
