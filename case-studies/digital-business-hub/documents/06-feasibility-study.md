# Feasibility Study — Digital Business Operations Hub

> **Document ID:** DBH-DOC-006 · **Version:** 1.0 · **Date:** 2026-12-14  
> **Classification:** Solution-design feasibility — Client Helix (anonymized).  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)  
> **⚠ No measured ROI, payback, or dollar savings** are claimed.

---

## 1. Purpose

Provide **decision structure** for Client Helix leadership: whether to fund a bounded Workspace-first hub pilot, defer, or pursue a different alternative. This study compares four alternatives **A–D** and recommends **Alternative C** (Simplified architecture).

---

## 2. Alternatives analysis (A–D)

### 2.1 Summary matrix

| Alt | Name | Description | Strengths | Weaknesses |
|-----|------|-------------|-----------|------------|
| **A** | **Do nothing** | Continue ad-hoc Sheets and manual weekly packs | Zero migration risk; no training | Fragmentation persists; reconciliation stays manual; governance gaps |
| **B** | **Premium cloud analytics** | BigQuery + Looker Studio (+ optional Cloud Run services) per Oct 2026 **historical** proposal | Strong exploration BI; warehouse scale path | Higher cost and ops burden; SoR overlap risk; slower time-to-value for small team |
| **C** | **Simplified Workspace hub** *(selected baseline)* | Governed Sheets + Apps Script + AppSheet + Sites + Sheets-native BI | Uses existing Workspace; transparent formulas; ADR-backed exclusions | Sheets scale ceiling; weaker mobile exec UX vs dedicated BI |
| **D** | **Standalone CRM + iPaaS** | HubSpot/Salesforce + Zapier/Make glue | Mature CRM UX | Duplicate store customer model; recurring SaaS; opaque automation audit trail |

### 2.2 Alternative A — Do nothing

**When rational:** Leadership cannot allocate coordinator time for pilot; store volume stable; no compliance pressure on consent tracking.

**Failure modes:** Continued schema drift; marketing ROAS discussions disagree on spreadsheet versions; lead latency remains unmeasured.

**Feasibility verdict:** Operationally **feasible** but **does not address** stated pain themes (qualitative).

### 2.3 Alternative B — Premium cloud analytics (historical)

**Components (not in baseline):** BigQuery datasets, scheduled loads, Looker Studio reports, possible Cloud Run webhook receivers.

| Dimension | Assessment |
|-----------|------------|
| Technical | Feasible for skilled GCP team; **overkill** for current staffing assumption |
| Economic | Additional billing + pipeline maintenance — see Premium row in [12 Financial Analysis](12-financial-analysis.md) |
| Operational | Requires analytics owner; distracts from shop-floor AppSheet adoption |
| Risk | Warehouse may **compete** with store SoR if ETL overwrites paid totals |

**Portfolio status:** Documented as **historical alternative** only ([03 Operational Research Report](03-operational-research-report.md) §4).

### 2.4 Alternative C — Simplified Workspace hub (selected)

**Scope:** Master workbook per `data-model.md`; eight capabilities in `workflows.md`; ADR-HUB-001 … 004.

| Dimension | Assessment |
|-----------|------------|
| Technical | **Feasible** within Apps Script quotas (chunked jobs — `overview.md`) |
| Economic | Primarily labor + possible AppSheet seats — no warehouse line item |
| Operational | Matches how coordinators already work (Sheets); change via AppSheet for floor |
| Integration | Store REST/CSV **templates**; Meta CSV fallback day one |
| BI | Sheets charts + Sites — ADR-HUB-004 |

**Scale boundary:** Design assumption &lt; 100k order lines/year; archival tabs policy — verify with Client Helix.

### 2.5 Alternative D — Standalone CRM + iPaaS

**When attractive:** Sales team demands native pipeline mobile app and leadership accepts separate subscription.

**Weaknesses for Client Helix context:**

- Orders still in WordPress-class store — **two customer masters** without heavy integration.  
- iPaaS recipes hide validation logic from finance audit.  
- Excluded explicitly in ADR-HUB-001 baseline.

**Feasibility verdict:** Technically feasible; **strategically misaligned** with store-centric SoR.

### 2.6 Selection rationale

**Select C** because:

1. Pain is **coordination and reporting**, not absence of petabyte analytics.  
2. Team already on Workspace; marginal license risk lower than B or D.  
3. SoR boundary (ADR-HUB-002) stays clear.  
4. Pilot can prove RQ-1…RQ-4 with measurable logs **without** warehouse capital.

### 2.7 Financial feasibility note (synthetic A–D model)

The project-management option set **A–D** in [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md) (manual standardized vs Workspace-first automation vs external CRM vs future data platform) is the authoritative **illustrative** comparison for this case study. On **3-year synthetic net benefit**, **Option A (manual standardized) outperforms Option B (Workspace-first automation)** with current benefit hypotheses; incremental payback for B versus A is on the order of **six years** in that model.

**Feasibility interpretation:** Workspace-first automation (design baseline **B** / simplified hub **C** in this document’s letter names) remains **technically and operationally feasible**, but **financial justification requires measured baselines** — not spreadsheet optimism. **Staged implementation:** Phase A discipline first; conditional automation after discovery workshop outputs (**Pending**). **Selected technical design** is not the same as **authorized client investment**.

---

## 3. Technical feasibility

### 3.1 Component readiness

| Requirement | Design status | Production gap |
|-------------|---------------|----------------|
| Data model | Documented | Workbook provisioning in tenant |
| Lead dispatch Script | Specified | Deploy + alert routing test |
| Order import | Specified | Confirm store API/plugin |
| AppSheet apps | Specified | License + security filters |
| Sites portal | Specified | Group-based publish |
| KPI formulas | Documented | Finance sign-off on definitions |
| Consent ledger | Documented | Legal purpose taxonomy |

### 3.2 Integration complexity

| Integration | Complexity | Notes |
|-------------|-----------|-------|
| Google Forms → Sheets | Low | Native |
| Store → hub | Medium | WooCommerce **possible**; plugin unknown |
| Meta CSV | Low | ADR-HUB-003 fallback |
| Meta API | Medium–High | Token + rate limits |
| GA4 / Google Ads APIs | Medium | Cloud project OAuth |
| MailApp alerts | Low | Quota awareness |

### 3.3 Quota and platform limits

Per Google Apps Script quotas (accessed 2026-12-14 — see [14 References](14-references-methodology-register.md)):

- 6-minute execution cap — batch imports must checkpoint.  
- Sheets ~10M cells — not OLTP.  
- AppSheet filters ≠ database RLS — compensating controls in `sites-and-appsheet.md`.

---

## 4. Economic feasibility

### 4.1 Cost drivers (types, not amounts)

| Driver | Simplified (C) | Premium (B) |
|--------|----------------|-------------|
| Workspace seats | Existing | Existing |
| AppSheet | Verify edition | Verify edition |
| Consultant / internal labor | Pilot build | Higher (pipeline) |
| GCP | API enablement only | BQ + Looker ops |
| iPaaS | $0 | N/A |
| Training | AppSheet + Sites | BI + warehouse |

### 4.2 Benefits (types, not amounts)

| Benefit type | Mechanism | Verification |
|--------------|-----------|--------------|
| Responsiveness | Lead alerts | Pilot log |
| Quality | Exception queue | Open/closed exception trend |
| Transparency | Versioned KPI defs | Finance review |
| Compliance | Consent purposes | Audit sample |

Detail: [`../project-management/tco-roi-sensitivity.md`](../project-management/tco-roi-sensitivity.md).

---

## 5. Operational feasibility

### 5.1 Organizational readiness

| Dimension | Assessment |
|-----------|------------|
| Executive sponsor | Assumed for pilot — **Pending** named signatory in repo |
| Sales adoption | AppSheet Leads app — training required |
| Shop floor | Production AppSheet — state machine discipline |
| Marketing | CSV stewardship until API path |
| Finance | Weekly pack reviewer role |

### 5.2 Change management

| Risk | Mitigation |
|------|------------|
| Users bypass AppSheet open raw Sheet | Drive ACLs; training; separate finance workbook |
| Over-trust automated ROAS | Reconciliation workflow §8; indicative attribution |
| Script failure silent | `Import logs` + degraded report email |

---

## 6. Legal and compliance feasibility

| Topic | Simplified approach |
|-------|---------------------|
| GDPR marketing consent | `Consent records` + suppression export |
| Transactional vs marketing email | Separated in workflow §6 |
| Data residency | Workspace region per Client Helix contract — verify |
| Processor roles | Google Workspace DPA; store plugin vendor — client legal |

---

## 7. Go / no-go recommendation

| Gate | Recommendation |
|------|----------------|
| Strategic fit | **Go** on Alternative **C** pilot (Phases 0–3 minimum) |
| Alternative B | **No-go** as baseline; revisit only with scale trigger |
| Alternative D | **No-go** unless CRM strategy decouples from store SoR |
| Alternative A | Default **no-go** if pain themes remain prioritized |

**Conditions for pilot start:**

1. Named hub admin and finance KPI owner.  
2. Store integration path confirmed (REST vs CSV).  
3. Workspace groups provisioned.  
4. Success metrics defined as **process measures** (exception counts, import success rate) — not revenue promises.

---

## 8. Related documents

- [03 Operational Research Report](03-operational-research-report.md)  
- [07 Architecture Blueprint](07-architecture-blueprint.md)  
- [09 Project Management Plan](09-project-management-plan.md)  
- [11 Risk Assessment](11-risk-security-compliance-assessment.md)