# Operational Research Report — Digital Business Operations Hub

> **Document ID:** DBH-DOC-003 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Classification:** Oct 2026 proposal reconstruction + Phase 10 portfolio documentation.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of contents

1. [Research context](#1-research-context)  
2. [Oct 2026 engagement lineage](#2-oct-2026-engagement-lineage)  
3. [Simplified architecture (authoritative)](#3-simplified-architecture-authoritative)  
4. [Premium proposal (historical alternative)](#4-premium-proposal-historical-alternative)  
5. [Problem domain](#5-problem-domain)  
6. [Research questions and hypotheses](#6-research-questions-and-hypotheses)  
7. [Evidence framework](#7-evidence-framework)  
8. [Methodology](#8-methodology)  
9. [Phase 10 portfolio deliverables](#9-phase-10-portfolio-deliverables)  
10. [Limitations](#10-limitations)

---

## 1. Research context

This report documents **two related artifacts**:

| Artifact | When | Nature | Authority for implementation |
|----------|------|--------|------------------------------|
| **Oct 2026 consulting proposals** | October 2026 | Client Helix solution design (anonymized) | Source narrative — not production-verified |
| **Phase 10 OpenscienceAI package** | December 2026 | Public, reproducible architecture + docs | **Simplified Workspace-first** path is authoritative |

The public repository **does not** contain client-confidential discovery binders, ACL exports, or production API credentials. Qualitative discovery themes are labeled **Pending** where numeric estimates lack retained artifacts (EVID-HUB-001).

---

## 2. Oct 2026 engagement lineage

### 2.1 Discovery mode

Consulting discovery for Client Helix combined:

- Review of shared Google Drive folders (sheet proliferation, naming drift).  
- Interviews with sales, marketing, and operations coordinators (manual reporting narrative).  
- Walkthrough of storefront order admin (WordPress-class; **WooCommerce not confirmed** as production stack).  
- Marketing ops review (Meta and Google Ads exports; no unified hub).

**Not performed in retained record:** instrumented time-motion study, timestamp audit of every lead row, or formal sheet inventory sign-off.

### 2.2 Competing proposal strands (October 2026)

Two written strands emerged:

| Strand | Label in Phase 10 | Essence |
|--------|-------------------|---------|
| **A** | **Simplified architecture** | Workspace hub: Sheets + Apps Script + AppSheet + Sites + Sheets BI |
| **B** | **Premium proposal** | BigQuery warehouse, Looker Studio dashboards, broader GCP footprint |

**Decision for portfolio and advisory baseline:** Strand **A** is **authoritative** (ADR-HUB-001, ADR-HUB-004). Strand **B** is preserved for alternatives analysis only — not rescinded as a future option if scale or staffing changes.

---

## 3. Simplified architecture (authoritative)

### 3.1 Core thesis

Client Helix already pays for Google Workspace. Transaction volume and team size do not justify operating a warehouse and second BI product for **weekly** executive cadence. Centralize **coordination and reporting** in governed Sheets; preserve **paid order truth** in the store.

### 3.2 Layered model

Documented in [`../architecture/overview.md`](../architecture/overview.md):

- **Experience:** Forms, AppSheet, Sites  
- **Orchestration:** Apps Script  
- **Consolidation:** Master workbook tabs (`data-model.md`)  
- **BI:** `Management_Summary`, `Marketing_Weekly` charts; Sites embeds  
- **Identity:** Workspace groups (`hub-admin`, `hub-sales`, …)

### 3.3 Integration posture

| Source | Baseline approach |
|--------|-------------------|
| Store orders | REST or scheduled CSV — WooCommerce REST **possible**, not verified |
| Meta Ads | CSV fallback first (ADR-HUB-003); API conditional |
| Google Ads / GA4 | Script + documented APIs; Cloud project for OAuth only |
| Leads | Forms `onFormSubmit` |

### 3.4 Explicit exclusions

No Looker Studio, BigQuery, Cloud Run, standalone CRM, or Zapier/Make in baseline scope.

---

## 4. Premium proposal (historical alternative)

The Premium strand argued:

- Landing all facts in BigQuery for “single source of truth.”  
- Looker Studio for executive mobile experience.  
- Potential Cloud Run microservices for webhook burst handling.

### 4.1 Why it was not selected as baseline

| Factor | Premium concern | Simplified response |
|--------|-----------------|---------------------|
| Operating model | Requires analytics hire or vendor | Sheets formulas visible to finance |
| Cost | BQ storage + Looker admin + pipeline labor | Marginal Workspace + optional AppSheet |
| Time to first value | Schema + ETL before first dashboard | Workbook + Forms in weeks |
| SoR confusion | Risk of rewriting order totals in warehouse | Store remains authoritative (ADR-HUB-002) |

### 4.2 When to revisit Premium

- Sustained row volume beyond Sheets archival policy (design assumption &lt; 100k order lines/year — verify with Client Helix).  
- Dedicated analytics team requesting semantic layers.  
- Measured Sheet chart load failure (currently **Pending**).

---

## 5. Problem domain

Client Helix sells **configurable physical products** online. Operational threads:

```mermaid
flowchart LR
  subgraph demand [Demand]
    WEB[Web inquiries]
    ADS[Paid ads]
  end
  subgraph fulfill [Fulfillment]
    QUOTE[Quote / configure]
    PROD[Production]
    SHIP[Ship]
  end
  subgraph insight [Reporting]
    WK[Weekly exec pack]
  end
  WEB --> QUOTE --> PROD --> SHIP
  ADS --> WK
  SHIP --> WK
```

**Pain:** Threads share customers and SKUs but not a **governed** common model — reconciliation is manual.

---

## 6. Research questions and hypotheses

| ID | Research question | Hypothesis (testable in pilot) | Status |
|----|-------------------|-------------------------------|--------|
| RQ-1 | Can Workspace orchestration reduce lead idle time? | Event trigger alerts sales within minutes | **Proposed** — EVID-HUB-002 |
| RQ-2 | Can a single workbook reduce schema drift? | Named ranges + import validation lower exception rate | **Pending** pilot |
| RQ-3 | Is Sheets-native BI sufficient for weekly exec review? | Leadership accepts chart cadence without Looker | **Pending** UAT |
| RQ-4 | Can marketing and orders reconcile without warehouse? | Daily exception queue surfaces spend/attribution gaps | **Pending** pilot |

---

## 7. Evidence framework

Claims map to [`../results/evidence.json`](../results/evidence.json):

| ID | Classification | Summary |
|----|----------------|---------|
| EVID-HUB-001 | Directly Observed* | Sheet fragmentation (*numeric estimate Pending) |
| EVID-HUB-002 | Proposed | Near-real-time lead dispatch design target |
| EVID-HUB-003 | Publicly Documented | AppSheet role patterns (vendor docs) |

No CI-tested application module exists for Client Helix in this repository (docs-oriented case study).

---

## 8. Methodology

| Method | Application | Artifact |
|--------|-------------|----------|
| Operational immersion (consulting) | Discovery interviews | This report §2 |
| SIPOC / workflow mapping | Eight capability flows | `architecture/workflows.md` |
| ADR | Baseline decisions | `adr/ADR-HUB-001` … `004` |
| Lean waste themes | Manual reporting as overprocessing | `10-process-engineering-dossier.md` |
| NASA Open Science 101 alignment | Evidence taxonomy | Portfolio governance |

---

## 9. Phase 10 portfolio deliverables

| Deliverable | Location |
|-------------|----------|
| Architecture package | `architecture/` |
| Document library (DBH-DOC-000 … 014) | `documents/` |
| Presentation slides | `presentation/` |
| Implementation playbook | `implementation/playbook/` |

---

## 10. Limitations

- No production deployment or client sign-off captured here.  
- No measured savings, lead SLA, or reporting hours.  
- WooCommerce production stack **not verified**.  
- Apps Script pilot benchmarks **Pending**.  
- Premium proposal details are summarized; proprietary pricing worksheets are not in repo.

**Related:** [06 Feasibility Study](06-feasibility-study.md), [13 Validation Results](13-validation-experimental-results.md).