# OpenscienceAI — Engineering, AI & Digital Transformation Portfolio

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0+-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4.0-38bdf8.svg)](https://tailwindcss.com/)
[![Open Science](https://img.shields.io/badge/NASA%20Open%20Science-101%20Aligned-orange.svg)](docs/methodology/)
[![GDPR](https://img.shields.io/badge/GDPR-Article%2025%20Privacy%20by%20Design-purple.svg)](docs/security/)

> **Professional Positioning:**  
> **AI & Systems Architecture | Cloud Technology | Automation | Digital Transformation**  
> *"Turning complex operational fragmentation into structured, secure, measurable, and scalable technology solutions."*

---

## 1. Project Identity

OpenscienceAI is an independent engineering and applied-research portfolio. It documents anonymized operational investigations, solution architectures, and reproducible reference prototypes — not marketing pages or unverified production claims.

**Boundary:** This repository must remain standalone. Unrelated external or proprietary products are out of scope ([`AGENTS.md`](AGENTS.md) §2.2).

---

## 2. Selected Case Studies

| Case Study | Maturity | Demo | Documentation |
|---|---|---|---|
| **Hospitality Operations Intelligence** | Early implementation + synthetic prototype | Interactive workbench (`#prototype`) | [`case-studies/hospitality-operations/`](case-studies/hospitality-operations/) |
| **FoodOps 365** (flagship F&B subprogram) | Local synthetic reference (v0.6.3) | Workbench (`#foodops`) | [`case-studies/hospitality-operations/foodops/`](case-studies/hospitality-operations/foodops/) |
| **AI-Augmented Warehouse Operations** (flagship warehouse) | Independent reference prototype (v0.7.0) | Workbench (`#warehouse`) | [`case-studies/warehouse-operations/`](case-studies/warehouse-operations/) |
| **Digital Business Operations Hub** | Solution design & consulting | Docs only | [`case-studies/digital-business-hub/`](case-studies/digital-business-hub/) |
| **Reusable project template** | Scaffold | — | [`case-studies/_project-template/`](case-studies/_project-template/) |

Hospitality remains strictly anonymized: no real hotel names, staff, guests, addresses, or vendor endpoints.

---

## 3. Working Demonstrations

The flagship browser prototype validates deterministic closing math, breakfast forecasting, late-arrival triage, KPI formulas, and a governed approval workflow on synthetic data (`SEED = 42`).

- Feature module: [`src/features/hospitality/`](src/features/hospitality/)
- Shared utilities: [`src/lib/`](src/lib/) (`currency.ts`, `seedableRandom.ts`, `sha256.ts`)
- Tests: [`tests/features/hospitality/`](tests/features/hospitality/) and [`tests/security/`](tests/security/)

---

## 4. Engineering Methodology

- NASA Open Science 101–aligned research lifecycle and 9-tier evidence taxonomy ([`docs/methodology/`](docs/methodology/))
- Governance rules GOV-001 … GOV-011 ([`docs/governance/governance-framework.md`](docs/governance/governance-framework.md))
- Architecture Decision Records surfaced in-app and indexed in [`docs/decisions/`](docs/decisions/)
- Canonical evidence per case study as FAIR JSON ([`docs/governance/evidence-register.md`](docs/governance/evidence-register.md))

*(Application of open science practices; not affiliated with, sponsored by, or endorsed by NASA.)*

---

## 5. Reproducibility

- Deterministic Mulberry32 PRNG (default seed `42`)
- Integer-cent financial arithmetic (no float drift in addition/subtraction within safe integer bounds)
- Evidence IDs preserved historically (`EVID-HOSP-*`, `EVID-HUB-*`, `EVID-GOV-*`)
- CI: TypeScript, Vitest, production build, dependency audit ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))

---

## 6. Getting Started

**Prerequisites:** Node.js 20+ (LTS), npm 9+

```bash
npm ci            # Clean install from package-lock.json (reproducible)
npm test          # Vitest suite — re-run for current pass/fail counts
npm run typecheck # TypeScript project references (`tsc -b`)
npm run dev       # Local portfolio UI
npm run build     # Production bundle
npm run lint      # oxlint (errors fail CI; warnings remain visible)
```

Versioning: see [`docs/governance/versioning-policy.md`](docs/governance/versioning-policy.md). Package version tracks `CHANGELOG.md`; no automatic public release tags.

---

## 7. Documentation Navigation

| Area | Path |
|------|------|
| Case studies | [`case-studies/`](case-studies/) |
| Application source | [`src/`](src/) |
| Governance & policies | [`docs/governance/`](docs/governance/) |
| Methodology guides | [`docs/methodology/`](docs/methodology/) |
| Security / STRIDE / publication | [`docs/security/`](docs/security/) |
| Contributor guide | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Agent / AI contributor rules | [`AGENTS.md`](AGENTS.md) |
| Security policy | [`SECURITY.md`](SECURITY.md) |
| Change log | [`CHANGELOG.md`](CHANGELOG.md) |

---

## 8. Contribution, License & Confidentiality

- Contributions must satisfy GOV-001 … GOV-011 and the anonymization rules in [`CONTRIBUTING.md`](CONTRIBUTING.md).
- No client-identifying data, credentials, or unrelated proprietary project content.
- License status: project remains private-publication–oriented until the owner explicitly changes visibility and licensing; see [`SECURITY.md`](SECURITY.md).
- **Do not** deploy this demonstrator publicly without owner approval.

---

## 9. Security & Privacy Snapshot

- GDPR Art. 25 privacy-by-design posture for the hospitality architecture (prototype vs production scopes distinguished).
- German registration-law considerations documented in case-study governance notes.
- STRIDE threat model: [`docs/security/threat-model.md`](docs/security/threat-model.md).
- Anti-leakage tests scan synthetic fixtures for PII-like patterns.
