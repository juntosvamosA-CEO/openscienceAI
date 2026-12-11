# OpenscienceAI — Engineering, AI & Digital Transformation Portfolio

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0+-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4.0-38bdf8.svg)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-37%20Passing-brightgreen.svg)](tests/)
[![Open Science](https://img.shields.io/badge/NASA%20Open%20Science-101%20Aligned-orange.svg)](docs/methodology/)
[![GDPR](https://img.shields.io/badge/GDPR-Article%2025%20Privacy%20by%20Design-purple.svg)](docs/security/)

> **Professional Positioning:**  
> **AI & Systems Architecture | Cloud Technology | Automation | Digital Transformation**  
> *"Turning complex operational fragmentation into structured, secure, measurable, and scalable technology solutions."*

---

## 1. Executive Overview

This repository houses a modular, technically credible portfolio of software engineering, artificial intelligence, cloud architecture, workflow automation, and digital transformation projects. 

Rather than presenting static marketing pages or unverified claims, this repository delivers **a functioning, testable software project** designed to demonstrate:
- Identification of real enterprise bottlenecks.
- Architectural design across multi-system boundaries (PMS, POS, Payment Terminals, Cloud Gateways).
- Fully reproducible browser-based prototypes operating on deterministic synthetic data.
- Formal security, privacy (GDPR Art. 25), and economic trade-off analysis.
- Adherence to **NASA Open Science 101** standards for evidence grading and research provenance.

---

## 2. Flagship Case Study: Hospitality Operations Intelligence Platform

*Alternative Title: Modernizing Operational Intelligence for a European Hospitality Operator*  
*Classification: Anonymized professional case study with an independently developed reference prototype.*  
*Status: Solution architecture and early implementation initiative.*

### The Operational Problem
A European hospitality operator managing hotels and serviced apartments experienced operational friction caused not by an absence of software, but by fragmented system silos:
- Manual cross-system night audit reconciliations between Property Management System (PMS) folios, Point of Sale (POS) receipts, and card terminal batch slips.
- Inaccurate breakfast kitchen preparation forecasts resulting from multi-occupancy room discrepancies, cancellations, and date boundary confusion.
- Inconsistent evening-to-night audit handoffs for late-arriving guests.

### Reference Architecture & Technology Stack
- **Layer A — Systems of Record:** Authoritative domain boundaries (PMS, POS, Payment Terminals).
- **Layer B — Integration Layer:** Controlled REST/Webhooks, TLS 1.3, idempotency keys, and normalization workers.
- **Layer C — Governed Operational Data:** Unified data contracts, source attribution, and GDPR Article 5 storage limitation lifecycles.
- **Layer D — Workflow Automation:** Deterministic closing engine using exact integer-cent arithmetic (`lib/currency.ts`) and chained cryptographic audit logs.
- **Layer E — Business Intelligence:** Auditable management metrics (Occupancy %, ADR, RevPAR, TrevPAR, Payment Discrepancies) with full mathematical transparency.
- **Layer F — Governed AI Assistance:** Human-in-the-loop operational summarization and semantic SOP retrieval with strict read-only access (no autonomous money movement).

---

## 3. Additional Case Studies

### 3.1 Digital Business Operations Hub
- **Classification:** Anonymized technology consulting and solution-design case study.
- **Core Architecture:** Governed Google Workspace ecosystem (Apps Script, Master Sheets, Google Forms, AppSheet, Looker Studio).
- **Scope:** Resolving departmental spreadsheet fragmentation and automating inbound lead routing without heavy enterprise database maintenance costs.

### 3.2 Reusable Project Template (`case-studies/_project-template`)
- Standardized directory layout for future engineering additions in AI Systems Engineering, Cloud Architecture, Cybersecurity, and Applied Analytics.

---

## 4. NASA Open Science 101 Methodology

This repository applies research and documentation principles taught in the **NASA Open Science 101** curriculum:
1. **Transparency:** Open architectural decision records (ADRs) with negative trade-offs documented.
2. **Reproducibility:** Seedable 32-bit PRNG (Mulberry32, default Seed 42) ensures 100% reproducible test fixtures.
3. **FAIR Data:** Documented schemas, explicit data dictionaries, and portable JSON export formats.
4. **Epistemic Classification:** 9-tier evidence taxonomy applied to every claim:
   - `Publicly Documented`, `Directly Observed`, `Measured`, `Tested`, `Implemented in Prototype`, `User-Reported`, `Inferred`, `Proposed`, `Not Verified`.

*(Note: Application of open science practices; not affiliated with, sponsored by, or endorsed by NASA.)*

---

## 5. Security, Privacy & Data Governance

- **Zero Client Identity:** No real hotel or company names, physical addresses, employee/guest names, or internal domains are disclosed.
- **GDPR Compliance by Design (Art. 25):** The operational integration layer strips unnecessary PII (passport numbers, personal phones, card PANs) before analytical ingestion.
- **German Registration Law (Bundesmeldegesetz §§ 29-30):** Statutory registration forms (*Meldescheine*) remain locked in the PMS; the operational platform ingests only anonymized count flags.
- **STRIDE Threat Modeling:** Defenses against spoofing, tampering, repudiation, information disclosure, and unauthorized privilege escalation.
- **Zero Secrets Committed:** Automated test suite scans synthetic datasets to guarantee no real credentials, emails, or credit card numbers exist.

---

## 6. Monorepo Directory Organization

```
OpenscienceAI/
├── README.md                              # Master engineering overview
├── AGENTS.md                              # Guidelines for AI agents & contributors
├── CHANGELOG.md                           # Versioned change log & GOV change records
├── CONTRIBUTING.md                        # Contribution workflow & governance rules
├── CODE_OF_CONDUCT.md                     # Community standards
├── SECURITY.md                            # Security policy & publication checklist
├── package.json                           # React 19, TypeScript, Vite, Tailwind v4, Vitest
├── tsconfig.json                          # Strict TypeScript configuration
├── vite.config.ts                         # Vite + Tailwind CSS v4 build setup
├── .gitignore                             # Secret & credential exclusion rules
├── .env.example                           # Client-side environment flags (zero secrets)
├── index.html                             # Semantic HTML5, SEO metadata, Inter & JetBrains fonts
│
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md           # Governance-enforced PR checklist
│   ├── ISSUE_TEMPLATE/                    # Bug, feature, and research proposal forms
│   └── workflows/ci.yml                   # TypeScript, Vitest, build & audit CI
│
├── src/
│   ├── main.tsx                           # Application entrypoint
│   ├── App.tsx                            # Top-level composition & interactive modal router
│   ├── index.css                          # Tailwind v4 import & custom visual tokens
│   ├── components/
│   │   ├── Navbar.tsx                     # Responsive navigation with EN/PT switcher
│   │   ├── Footer.tsx                     # Open Science, GDPR, and legal metadata
│   │   ├── EvidenceBadge.tsx              # 9-tier NASA Open Science badge
│   │   ├── MetricCard.tsx                 # Transparent KPI card with formula inspector
│   │   ├── ArchitectureViewer.tsx         # 6-layer architecture viewer
│   │   ├── HospitalityWorkbench.tsx       # Flagship interactive workbench (Demos A-E)
│   │   ├── ADRViewer.tsx                  # Architecture Decision Records browser
│   │   ├── SecurityComplianceView.tsx     # GDPR matrix, Risk Register & Checklist
│   │   ├── CredentialsView.tsx            # Verified certifications & development
│   │   └── ContactSection.tsx             # Professional inquiry form with client validation
│   ├── content/
│   │   ├── caseStudiesData.ts             # Structured case studies & evidence registers
│   │   ├── openScienceData.ts             # NASA OS 101 principles & ADRs
│   │   └── securityData.ts                # GDPR analysis, Risk Register & Checklist
│   ├── prototypes/
│   │   └── hospitality/
│   │       ├── syntheticData.ts           # Deterministic Mulberry32 synthetic generator
│   │       ├── reconciliationEngine.ts    # Exact integer-cent closing engine
│   │       ├── breakfastEngine.ts         # Demand forecast & service list generator
│   │       ├── lateArrivalEngine.ts       # Night audit triage & exception escalation
│   │       ├── workflowEngine.ts          # State machine with simulated human sign-off
│   │       └── kpiEngine.ts               # Occupancy, ADR, RevPAR, TrevPAR engine
│   ├── lib/
│   │   ├── currency.ts                    # Integer-cent currency utilities (no float drift)
│   │   ├── seedableRandom.ts              # Deterministic Mulberry32 32-bit PRNG
│   │   └── sha256.ts                      # Pure-TypeScript SHA-256 audit hash helper
│   └── types/
│       ├── hospitality.ts                 # Domain contracts & data schemas
│       ├── caseStudy.ts                   # Case study interface
│       ├── evidence.ts                    # NASA OS evidence taxonomy & ADR types
│       └── i18n.ts                        # Typed i18n dictionary (EN primary, PT ready)
│
├── case-studies/
│   ├── hospitality-operations/            # Flagship case study documentation
│   │   ├── README.md                      # Executive summary & reference architecture
│   │   ├── architecture/                  # 6-layer technical specification
│   │   ├── data/                          # FAIR synthetic data dictionary
│   │   ├── demo/                          # Interactive prototype guide
│   │   ├── governance/                    # GDPR & Bundesmeldegesetz analysis
│   │   ├── research/                      # Problem formulation & hypotheses
│   │   ├── results/                       # Case study evidence register
│   │   ├── tests/                         # Testing strategy & matrix
│   │   └── workflows/                     # Daily closing state machine spec
│   ├── digital-business-hub/              # Google Workspace digital transformation case study
│   │   └── README.md                      # Apps Script & AppSheet solution design
│   └── _project-template/                 # Standardized template for future projects
│       └── README.md                      # NASA Open Science lifecycle template
│
├── docs/
│   ├── governance/                        # GOV-001 to GOV-011 framework, policies & logs
│   ├── methodology/
│   │   ├── nasa-open-science-framework.md # 9-tier taxonomy & research lifecycle
│   │   ├── operational-discovery.md       # Operational immersion & discovery guide
│   │   └── validation-framework.md        # Validation & verification methodology
│   ├── decisions/                         # Architecture Decision Records
│   └── security/
│       ├── threat-model.md                # STRIDE analysis & system boundaries
│       └── publication-readiness-checklist.md # 10-point anti-leakage audit
│
├── public/
│   └── favicon.svg                        # Architectural geometric motif favicon
│
└── tests/
    ├── hospitality/
    │   ├── reconciliation.test.ts         # Integer-cents & reconciliation tests
    │   ├── breakfast.test.ts              # Date boundaries, multi-occupancy, cancellations
    │   ├── late-arrival.test.ts           # Status filtering & urgency attribution
    │   ├── workflow.test.ts               # State transitions & simulated human sign-off
    │   └── synthetic-data.test.ts         # Seed determinism verification
    └── security/
        └── privacy-audit.test.ts          # Zero PII, PAN, or identifying data scanner
```

---

## 7. Local Setup, Testing & Verification

### Prerequisites
- Node.js v18+ (tested on Node v22.21.0)
- npm v9+

### Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Run automated test suite (Vitest)
npm test

# 3. Launch development server
npm run dev

# 4. Build production bundle
npm run build
```

### Automated Verification Results
```
 ✓ tests/hospitality/synthetic-data.test.ts (2 tests)
 ✓ tests/hospitality/late-arrival.test.ts   (5 tests)
 ✓ tests/security/privacy-audit.test.ts     (6 tests)
 ✓ tests/hospitality/kpi.test.ts            (4 tests)
 ✓ tests/hospitality/reconciliation.test.ts (9 tests)
 ✓ tests/hospitality/breakfast.test.ts      (6 tests)
 ✓ tests/hospitality/workflow.test.ts       (5 tests)

 Test Files  7 passed (7)
      Tests  37 passed (37)
   Duration  283ms
```

---

## 8. Definition of Done Checklist

- [x] **Working local project:** Launched locally, zero build errors, production bundle compiled cleanly in 344ms.
- [x] **Strict Anonymization:** Zero real hotel brands, locations, guest PII, or internal endpoints.
- [x] **5-Part Interactive Demonstrator:** Daily closing reconciliation, breakfast forecasting, late-arrival triage, governed workflow audit trail, and management KPI cards.
- [x] **Mathematical Integrity:** Integer-cent arithmetic eliminates IEEE-754 floating-point inaccuracies.
- [x] **Open Science Alignment:** 9-tier evidence classification, reproducible Mulberry32 seed (42), and comprehensive ADRs.
- [x] **Multi-Case Study Breadth:** Flagship Hospitality Platform, Digital Business Operations Hub, and reusable project template.
- [x] **Security & Privacy Safeguards:** GDPR Articles 5/6/25/28/32/35 evaluation, STRIDE threat model, and 10-point publication checklist.
- [x] **Unit & Anti-Leakage Tests:** 37 automated tests passing across 7 test files in CI/runner.
- [x] **Publication Safety:** Unstaged secrets excluded via `.gitignore`; zero third-party push or public deployment without owner approval.
