# References & Methodology Register — Digital Business Operations Hub

> **Document ID:** DBH-DOC-014 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Access date for Google URLs below:** 2026-12-14

---

## 1. Google documentation register

| Ref ID | URL | Topic | Used in |
|--------|-----|-------|---------|
| GDOC-001 | https://developers.google.com/apps-script/guides/services/quotas | Apps Script quotas | `architecture/overview.md`, feasibility §3.3 |
| GDOC-002 | https://developers.google.com/apps-script/guides/triggers | Triggers (form, time) | Playbook ch.1, ch.7 |
| GDOC-003 | https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app | Spreadsheet service | Playbook, data model |
| GDOC-004 | https://support.google.com/a/answer/1728380 | Workspace admin groups | PM plan Phase 0 |
| GDOC-005 | https://support.google.com/sites/answer/98037 | Google Sites publishing | `implementation/sites/README.md` |
| GDOC-006 | https://support.google.com/appsheet/answer/10107397 | AppSheet security filters | `implementation/appsheet/security-filters.md` |
| GDOC-007 | https://developers.google.com/analytics/devguides/reporting/data/v1 | Analytics Data API (GA4) | `architecture/integrations.md` |
| GDOC-008 | https://developers.google.com/google-ads/api/docs/start | Google Ads API | `architecture/integrations.md` |
| GDOC-009 | https://woocommerce.github.io/woocommerce-rest-api-docs/ | WooCommerce REST (template) | `architecture/integrations.md` — **possible** stack only |
| GDOC-010 | https://developers.facebook.com/docs/marketing-api/ | Meta Marketing API | ADR-HUB-003 conditional path |

---

## 2. Portfolio and methodology sources

| Ref ID | Location | Description |
|--------|----------|-------------|
| SRC-DBH-001 | `documents/03-operational-research-report.md` | Oct 2026 proposal reconstruction (anonymized) |
| SRC-DBH-002 | `architecture/` | Phase 10 authoritative design package |
| SRC-DBH-003 | `adr/ADR-HUB-001` … `004` | Architecture decisions |
| SRC-DBH-004 | `../../../docs/governance/governance-framework.md` | GOV-001 … GOV-011 |
| SRC-DBH-005 | NASA Open Science 101 (conceptual) | Evidence taxonomy alignment — portfolio methodology |

---

## 3. Methodology register

| Methodology | Tag | Application | Artifact |
|-------------|-----|-------------|----------|
| Operational immersion (consulting) | M | Discovery interviews | DOC-003 §2 |
| ADR | H | Baseline decisions | `adr/` |
| SIPOC | M | Reporting + lead boundaries | DOC-010 |
| BPMN (Mermaid) | M | Order/production flow | DOC-010, workflows |
| FMEA (prospective) | M | Failure modes | DOC-010, DOC-011 |
| Lean waste themes | M | Manual reporting critique | DOC-010 |
| RACI | M | Workflow responsibilities | `workflows.md`, DOC-009 |

**Tag:** H = high traceability in repo; M = medium / qualitative or prospective.

---

## 4. Evidence provenance

| Evidence ID | Classification | Provenance |
|-------------|---------------|------------|
| EVID-HUB-001 | Directly Observed* | Consulting discovery (*numbers Pending) |
| EVID-HUB-002 | Proposed | Design target in architecture |
| EVID-HUB-003 | Publicly Documented | Google AppSheet / Workspace docs |

Full SSOT: [`../results/evidence.json`](../results/evidence.json).

---

## 5. Excluded references (baseline)

The following are **intentionally not** baseline dependencies:

- Looker Studio product documentation (excluded per ADR-HUB-004)  
- BigQuery documentation (Premium historical path only)  
- Cloud Run documentation (out of scope)

---

## 6. Document maintenance

When updating quotas or API behavior, record new **access date** and optional CHANGELOG entry per GOV-001.