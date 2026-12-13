# Risk, Security & Compliance Assessment — Warehouse Operations

> **WH-DOC-011** · Version 1.0 · 2026-12-13  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Executive summary

This assessment consolidates program risk, FMEA themes, responsible AI constraints, and compliance gaps for the warehouse case study. Prototype role simulation is **not** production security. Worker-performance DPIA remains **Pending** (GAP-WH-003).

---

## 1. Risk register (summary)

Canonical detail: [`../project-management/risk-register.md`](../project-management/risk-register.md).

| Theme | Example risk | Treatment |
|-------|--------------|-----------|
| Data access | No authorized telemetry | Keep synthetic; block re-identification |
| Safety | Bad slotting advice | Hard constraints + ≤ L3 autonomy |
| Adoption | Operator distrust of recommendations | Explainability + override |
| Compliance | Worker monitoring overreach | GAP-WH-003 DPIA before production metrics |
| Economics | ROI storytelling from synthetic nets | EVID-WH-010 non-claims |

---

## 2. FMEA posture

Canonical: [`../project-management/fmea.md`](../project-management/fmea.md). Highest severity classes attach to hard-constraint bypass and inventory disagreement cascades — mitigated in lab by feasibility ranking and exception workflows.

---

## 3. Responsible AI

[`../governance/responsible-ai.md`](../governance/responsible-ai.md): advisory assistance only; no unsupervised industrial control; human commit required.

---

## 4. Security boundary (prototype vs production)

| Control | Prototype | Production Pending |
|---------|-----------|--------------------|
| AuthZ | Simulated roles | IdP + WMS entitlements |
| Secrets | None required for local lab | Vault / connector secrets |
| Telemetry | Synthetic | Authorized, minimized, purpose-limited |
| Change control | Portfolio CI | WMS CR + safety review |

Portfolio STRIDE: [`../../../docs/security/threat-model.md`](../../../docs/security/threat-model.md).

---

## 5. Compliance gaps

| Gap ID | Topic | Status |
|--------|-------|--------|
| GAP-WH-003 | DPIA / worker-data processing | Pending |
| — | Works-council / labor consultation (jurisdiction-specific) | Pending / out of repo |
| — | Vendor DPA for WMS analytics | Pending |

---

## Limitations

No penetration test, no production SOC evidence, no forged compliance sign-offs.
