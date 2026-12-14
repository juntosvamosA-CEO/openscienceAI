# Business Case — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Financial scenarios** | See [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — **synthetic only** |

---

## 1. Purpose

Articulate **why** Client Helix should fund the Workspace-first hub program in logical terms — operational risk, coordination cost, and growth constraints — **without inventing measured ROI or claimed payback periods**. Financial illustrations are segregated and labeled synthetic.

---

## 2. Strategic context

Client Helix competes on **made-to-order craftsmanship and reliable delivery**, not on IT scale. The current tooling pattern (WordPress e-commerce + ad hoc Sheets) worked at lower volume but creates:

1. **Decision latency** — Leadership cannot see pipeline, production load, and marketing efficiency in one governed view.
2. **Key-person dependency** — Weekly reporting and lead routing depend on coordinators who manually bridge systems.
3. **Quality of customer experience risk** — Multi-day lead response (discovery estimate, **Pending** timestamp audit) may erode conversion on high-consideration purchases.
4. **Compliance exposure** — Marketing outreach without a consent ledger increases GDPR complaint and platform policy risk (**Pending** legal review).

These are **problems worth solving** even when dollar ROI is uncertain until baselines are measured.

---

## 3. Current-state cost drivers (qualitative)

| Cost driver | Description | Quantification status |
|-------------|-------------|------------------------|
| Manual reporting | Copy-paste from ads and store exports into executive summary | Self-reported ~6–8 h/week — **hypothesis** |
| Reconciliation rework | Matching orders to campaigns without shared keys | Qualitative — exception rate **Pending** |
| Lead leakage | Forms → unmaintained Sheet → delayed sales follow-up | Estimate 24–48 h — **hypothesis** |
| Schema conflict | Duplicate SKUs and customer statuses across Sheets | Observed qualitatively (EVID-HUB-001) |
| Tool sprawl risk | Temptation to add CRM + BI + iPaaS without integration plan | Avoided by Option B focus |

**No line item above is presented as audited financial fact.**

---

## 4. Benefits logic (cause → effect, not dollars)

| Benefit theme | Mechanism (Option B) | Dependency / risk |
|---------------|---------------------|-------------------|
| **Faster lead response** | Forms → Script validation → coordinator alert | Alert fatigue; sales discipline |
| **Single operational picture** | Master Sheets + Sites + AppSheet | Data entry discipline; training |
| **Auditable imports** | `Import logs`, reconciliation exceptions | Script reliability; quota limits |
| **Role-appropriate access** | AppSheet filters, protected ranges | **Not** DB-grade RBAC — see security doc |
| **Lower marginal IT complexity** | Reuse Workspace skills vs new platforms | Admin time for governance |
| **Marketing accountability** | Campaign spend adjacent to hub order metrics | Attribution still approximate |

Benefits realize only if **adoption** succeeds ([`change-adoption.md`](change-adoption.md)).

---

## 5. Options considered (summary)

| Option | Essence | Role in this engagement |
|--------|---------|-------------------------|
| **A — Manual standardized** | Better templates and SOPs in existing Sheets | Baseline comparator — lowest CAPEX |
| **B — Workspace-first** | Sheets + Script + AppSheet + Sites | **Selected design baseline** (ADR-HUB-001) — not client capital approval |
| **C — External CRM + reporting** | HubSpot/Salesforce + Looker or similar | Higher OPEX, integration tax |
| **D — Future scalable platform** | BigQuery, event bus, dedicated services | **Not** approved; volume/compliance trigger |

Narrative comparison without fabricated savings: Option B trades ceiling scale for **time-to-value and auditable simplicity** appropriate to current team size.

**Synthetic 3-year TCO model** ([`tco-roi-sensitivity.md`](tco-roi-sensitivity.md)): Option **A** shows higher illustrative net benefit than **B** at the three-year horizon. Incremental automation (B vs A) does not pay back within that window on modeled inputs. **Option B remains the design baseline for capability fit** (auditability, SoR rules, Workspace skills) — **not** because this spreadsheet proves positive ROI.

**Staged path:** implement **Option A** standardized processes and measure baselines first; fund **Option B** automation only when discovery workshop outputs justify scope (**Pending** in portfolio).

---

## 6. Investment categories (non-numeric)

| Category | Typical content | Notes |
|----------|-----------------|-------|
| **Internal labor** | Ops Lead configuration, Sales adoption, Finance KPI review | Largest real cost — not outsourced in baseline |
| **Consulting / delivery** | Architecture, Script development, training | One-time; scope in WBS |
| **Licensing delta** | AppSheet seats, possible Workspace tier upgrade | See synthetic TCO doc |
| **Opportunity cost** | Phase 4 AI experimentation only after controls | Governed per [`../governance/responsible-ai.md`](../governance/responsible-ai.md) |

---

## 7. Risks to realizing value

| Risk | Impact on business case |
|------|-------------------------|
| Skipping Phase 0 baselines | Cannot prove reporting or lead-time improvement |
| Weak consent operations | Legal exposure negates marketing benefit |
| Concurrent Sheet edits | Data trust erodes; users revert to shadow Sheets |
| Marketing agency data delays | KPI narrative remains manual |

Mitigations: [`risk-register.md`](risk-register.md), [`fmea.md`](fmea.md).

---

## 8. Recommendation

**Design engagement:** Continue documenting and prototyping against **Option B (Workspace-first)** as the **selected technical design baseline** (ADR-HUB-001).

**Investment decision (client):** Separate from this portfolio. Any production funding should follow:

1. **Phase A** — standardized templates, SOPs, and governance (Option A discipline) with measured reporting time, lead timestamps, and reconciliation exceptions.
2. Proposed **60–90 min discovery workshop** (currently **not** done) to lock KPIs and RACI from those baselines.
3. **Conditional Phase B** — Script / AppSheet / Sites build scoped to proven gaps, not assumed spreadsheet benefits.
4. Pilot UAT gates ([`uat-plan.md`](uat-plan.md)) before declaring production — **Pending**.

**Do not** pursue Option C or D unless transactional volume, compliance, or integration failures force a formal change request.

---

## 9. References

- [`tco-roi-sensitivity.md`](tco-roi-sensitivity.md) — illustrative economics only  
- [`charter.md`](charter.md) · [`scope-baseline.md`](scope-baseline.md)