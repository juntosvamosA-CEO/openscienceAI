# Digital Business Operations Hub — Applied Research & Project Management Dossier



---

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


---

# Change Management & Adoption — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-010 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Describe how Client Helix moves from fragmented Sheets and ad-hoc email to the governed hub **without** assuming automatic compliance. Adoption is the primary value lever — technology alone does not fix coordination.

---

## 2. Stakeholder impact summary

| Role | As-is pain | To-be change | Resistance risk |
|------|------------|--------------|-----------------|
| **Owner** | Delayed dashboards | Sites weekly view | Low if KPIs trusted |
| **Ops Lead** | Manual glue work | Hub configuration burden | Medium — capacity |
| **Sales** | Familiar rogue Sheet | AppSheet discipline | **High** — habit |
| **Finance** | Own templates | Shared KPI workbook | Medium — control fear |
| **Marketing agency** | Email attachments | Folder SLA CSV | Medium — process |
| **IT Admin** | Reactive sharing fixes | Proactive governance | Medium — workload |

---

## 3. ADKAR mapping

| Phase | Awareness | Desire | Knowledge | Ability | Reinforcement |
|-------|-----------|--------|-----------|---------|---------------|
| 0–1 | Town hall: why hub, why not CRM | Owner sponsorship message | Folder + group orientation | Admin creates accounts | — |
| 2 | KPI trust workshops | Finance co-presents formulas | Import log reading | Practice reconciliation | Weekly steerco |
| 3 | Lead SLA story (hypothesis) | Sales lead bonus linkage (client policy) | AppSheet hands-on | Shadow shifts on floor | Coordinator audits |
| 4 | AI limits & consent | Ethics reassurance | Draft review workflow | Optional assist | Monthly metrics review |

---

## 4. Training plan

| Module | Audience | Duration | Delivery |
|--------|----------|----------|----------|
| T-01 Hub navigation & Sites | All | 30 min | Live + recorded |
| T-02 AppSheet Leads (Sales) | Sales | 45 min | Workshop |
| T-03 Production / fulfillment | Ops | 45 min | Gemba walkthrough |
| T-04 KPI & reconciliation | Finance | 60 min | Working session |
| T-05 Security: hidden ≠ private | All | 15 min | Mandatory micro-learning |
| T-06 Consent & outreach | Sales + Ops | 30 min | Owner intro |

---

## 5. Communications

| When | Message | Channel |
|------|---------|---------|
| Phase 1 start | "One workbook, clear groups" | Email from Owner |
| Phase 2 | "How imports work / fail visibly" | Ops newsletter |
| Phase 3 | "No shadow lead sheet" | Sales standup |
| Go-live | Hypercare contacts | Sites banner |

---

## 6. Adoption metrics (hypotheses — measure in pilot)

| Metric | Source | Target direction |
|--------|--------|------------------|
| % leads created in hub vs legacy | `Leads` vs audit | → 95% in 8 weeks |
| Weekly report coordinator minutes | Time study | ↓ vs baseline (**Pending**) |
| Open reconciliation exceptions age | Exceptions table | < 5 business days median |
| AppSheet DAU / Sales headcount | AppSheet analytics | ↑ |

Unsupported until baselines captured — label **hypothesis** in steering reports.

---

## 7. Reinforcement & sanctions

| Behavior | Reinforcement |
|----------|---------------|
| Data entered on time | Recognition in team meeting |
| Shadow spreadsheet use | Redirect + root-cause (usually UX gap) |
| Consent bypass | Escalation to Owner; retraining |

---

## 8. Discovery workshop linkage

The **proposed 60–90 min discovery workshop** ( **not completed** ) should include adoption blockers and "sacred cows" (legacy tabs). Schedule before scaling Phase 3 training.

---

## 9. References

- [`stakeholders-raci.md`](stakeholders-raci.md) · [`handover.md`](handover.md)  
- [`uat-plan.md`](uat-plan.md)


---

# Project Charter — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Client (anonymized)** | Client Helix — European made-to-order e-commerce |
| **Engagement type** | Technology consulting, solution design, and delivery playbook |
| **Approved baseline** | Option B — Workspace-first (ADR-HUB-001) |
| **Portfolio evidence SSOT** | [`../results/evidence.json`](../results/evidence.json) |

---

## 1. Executive summary

Client Helix operates a WordPress-class online storefront for configurable physical products. The organization has **no standalone CRM**, relies on fragmented Google Sheets and ad-platform UIs for operational truth, and spends significant coordinator time assembling weekly leadership narratives. This charter authorizes a phased program to implement a **governed Google Workspace operations hub** — consolidating leads, pipeline, production coordination, marketing reconciliation, and KPI reporting without replacing e-commerce or standing up a data warehouse in the baseline phase.

**Critical honesty:** Metrics cited in discovery (sheet count, weekly reporting hours, lead latency) remain **qualitative or self-reported** until Client Helix supplies inventory artifacts and time-motion samples. Unsupported efficiency claims are treated as **hypotheses** in the business case and validation plans.

---

## 2. Problem statement

| Theme | Verified / observed context | Interpretation |
|-------|----------------------------|----------------|
| Information fragmentation | Multiple disconnected Sheets; conflicting product and customer keys (EVID-HUB-001 — discovery observation; formal inventory Pending) | No single operational picture for Owner and Ops Lead |
| Order vs relationship split | Transactional truth in e-commerce; pipeline in email and ad-hoc tabs | Manual reconciliation and delayed exception handling |
| Marketing opacity | Meta and Google metrics not tied to hub order keys | ROAS and cohort views require manual exports |
| Access control gaps | Open-link sharing reported on sensitive pricing workbooks | Accidental overwrite and unauthorized edit risk |
| Consent gap | No durable consent ledger linked to outbound sales/marketing actions | GDPR-aligned outreach governance **Pending** formal audit |

---

## 3. Project objectives

| ID | Objective | Measurable success criteria (Client Helix pilot) | Evidence class |
|----|-----------|---------------------------------------------------|----------------|
| O1 | Establish governed Workspace hub structure | Master workbook schema live; protected ranges; change log tab | Implemented in Prototype → Pending pilot |
| O2 | Reduce lead handoff latency | Design target: alert within 2 minutes of form submit (EVID-HUB-002) | Proposed — benchmark Pending |
| O3 | Automate weekly KPI assembly | Design target: coordinator review ≤ 15 minutes vs reported 6–8 h manual (README baseline — **Pending** log) | Hypothesis |
| O4 | CRM-lite pipeline and tasks | AppSheet apps for Leads, Tasks, Production status with role filters | Proposed |
| O5 | Marketing import reliability | Meta CSV fallback + optional API path (ADR-HUB-003); reconciliation exceptions workflow | Proposed |
| O6 | Security and privacy by design | RBAC, consent registry, DPIA screening complete before production PII scale-up | Proposed |

---

## 4. Scope summary

**In scope (baseline):** Google Sheets consolidation, Apps Script orchestration, AppSheet operational apps, Sites executive portal, Forms intake, Drive governance, minimal API enablement for GA4/Ads/store integration.

**Out of scope (baseline):** Looker Studio, BigQuery, Cloud Run, dedicated GCP data infrastructure, standalone CRM SaaS, paid middleware iPaaS, e-commerce platform replacement. Detail: [`scope-baseline.md`](scope-baseline.md).

---

## 5. Phased delivery model (Phases 0–4)

| Phase | Name | Primary outcomes | Target duration (indicative) |
|-------|------|------------------|------------------------------|
| **0** | **Discovery** | Problem validation, stakeholder alignment, data inventory hypothesis, option decision (B selected) | 2–4 weeks |
| **1** | **Workspace foundation** | Folder taxonomy, admin settings, master workbook skeleton, identity groups | 2–3 weeks |
| **2** | **Data & reporting** | Store/order imports, KPI formulas, Sites dashboard, import logs | 3–5 weeks |
| **3** | **CRM & workflow automation** | Leads, pipeline, tasks, production/fulfillment status, alerts | 4–6 weeks |
| **4** | **Optimization & governed AI** | Reconciliation tuning, consent workflows, optional assistive drafting (human-in-loop only) | 2–4 weeks ongoing |

Roadmap detail: [`wbs-roadmap.md`](wbs-roadmap.md).

### Phase 0 — Discovery activities (status)

| Activity | Status | Notes |
|----------|--------|-------|
| Drive folder walkthrough | **Completed** (consulting observation — EVID-HUB-001) | Formal sheet inventory spreadsheet **Pending** |
| Stakeholder interviews (Owner, Ops, Sales) | **Partial** | Marketing agency and Finance sessions scheduled |
| E-commerce integration reconnaissance | **In progress** | WooCommerce-class REST assumed; production plugin stack **not verified** |
| **Discovery workshop (60–90 min)** | **Proposed — NOT completed** | Agenda: SoR boundaries, KPI definitions, consent model, AppSheet roles; workshop owner: Ops Lead |
| Baseline time study (weekly report) | **Not started** | Required before ROI hypotheses graduate |
| Option A–D decision workshop | **Completed** (design engagement) | Option B documented in ADR-HUB-001 |

---

## 6. Deliverables

| Deliverable | Location | Maturity |
|-------------|----------|----------|
| Architecture & ADRs | [`../architecture/`](../architecture/), [`../adr/`](../adr/) | Solution design |
| Project management dossier | `project-management/` | This charter and companions |
| Process models | `processes/` | SIPOC, as-is/to-be, BPMN |
| Governance & privacy | `governance/`, [`security-privacy.md`](security-privacy.md) | Proposed controls |
| Validation package | `validation/`, [`uat-plan.md`](uat-plan.md) | Test design — execution Pending |
| Results & acceptance | `results/results-and-limitations.md` | No production deployment claim |

---

## 7. Governance & methodology

| Method | Application |
|--------|-------------|
| **ADR** | Architectural decisions HUB-001–004 |
| **DMAIC** | Define (charter), Measure (pilot baselines Pending), Analyze (reconciliation exceptions), Improve (automation), Control ([`control-plan.md`](control-plan.md)) |
| **SIPOC / BPMN** | Lead-to-cash and weekly reporting flows |
| **FMEA** | Import, consent, concurrency, quota failure modes |
| **RTM** | [`requirements-traceability.md`](requirements-traceability.md) |

Compliance with OpenscienceAI GOV-001–GOV-011; evidence classifications must not be inflated.

---

## 8. Assumptions & constraints

- Client Helix already holds Google Workspace licenses suitable for Apps Script, AppSheet (edition to be verified), and 2SV enforcement.
- Annual order-line volume **design assumption** &lt; 100k — exceeds Sheets comfort zone triggers Option D review.
- Apps Script quotas: 6 min/execution, daily runtime caps ([quotas doc](https://developers.google.com/apps-script/guides/services/quotas), accessed 2026-12-14).
- No customer-identifying data in OpenscienceAI repository; pilot uses Client Helix tenant only.
- European GDPR context — controller/processor roles defined in [`security-privacy.md`](security-privacy.md).

---

## 9. Authority & escalation

| Role | Responsibility |
|------|----------------|
| **Owner (Client Helix)** | Final scope, budget, go-live approval |
| **Ops Lead** | Day-to-day delivery priority, UAT sign-off for operations |
| **IT Admin** | Workspace security, sharing policy, service accounts |
| **Portfolio engineering (OpenscienceAI)** | Design integrity, evidence accuracy, playbook authorship |

Escalation path: Ops Lead → Owner for scope; IT Admin → Owner for security exceptions.

---

## 10. References

- [`business-case.md`](business-case.md) · [`scope-baseline.md`](scope-baseline.md) · [`stakeholders-raci.md`](stakeholders-raci.md)  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)  
- [`../architecture/overview.md`](../architecture/overview.md)


---

# Control Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-011 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Define **ongoing controls** after go-live to sustain data quality, security, and process compliance (DMAIC **Control** phase).

---

## 2. Control matrix

| Control ID | Control | Type | Frequency | Owner | Evidence |
|------------|---------|------|-----------|-------|----------|
| CTL-01 | Review `Import logs` for FAIL/PARTIAL | Detect | Daily (business days) | Ops Lead | Log tab + email |
| CTL-02 | Reconciliation exceptions aging | Detect | Weekly | Finance | Exceptions report |
| CTL-03 | Drive sharing audit (no public links on master) | Prevent | Monthly | IT Admin | Admin audit export |
| CTL-04 | AppSheet security filter review | Prevent | Quarterly | IT Admin | Screenshot + sign-off |
| CTL-05 | Consent withdrawal processing SLA | Correct | Daily | Sales | Consent tab |
| CTL-06 | Script execution quota headroom | Detect | Weekly | IT Admin | Executions dashboard |
| CTL-07 | KPI definition change control | Prevent | Per change | Finance | RTM + version note |
| CTL-08 | Schema column change | Prevent | Per change | Ops Lead | Data model doc update |
| CTL-09 | Agency CSV column contract match | Detect | Per import | Ops Lead | Validation errors |
| CTL-10 | Backup / archive cold data | Correct | Monthly | IT Admin | Archive workbook ID |
| CTL-11 | User offboarding (hub groups) | Prevent | Per HR event | IT Admin | Group membership |
| CTL-12 | 2SV compliance | Prevent | Monthly | IT Admin | Admin console report |

---

## 3. Key metrics (SPC-style — pilot baselines Pending)

| Metric | Chart type | Reaction plan |
|--------|------------|---------------|
| Import success rate | p-chart | If &lt; 95% over 7d → IT spike |
| Duplicate lead rate | u-chart | If spikes → dedupe rule review |
| Exception backlog | Run chart | If &gt; 20 open → Finance war room |

---

## 4. Escalation

| Trigger | Escalate to |
|---------|-------------|
| Suspected data breach | Owner + IT Admin within 4h |
| 3 consecutive failed KPI jobs | Owner steering |
| Consent complaint | Owner same day |

---

## 5. References

- [`fmea.md`](fmea.md) · [`risk-register.md`](risk-register.md)  
- [`security-privacy.md`](security-privacy.md)


---

# FMEA — Client Helix Hub (Selected Failure Modes)

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-008 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Scope** | Import failures, consent mishandling, concurrent writes, quota exhaustion |

---

## 1. Rating scales

| Severity (S) | 1–10 | 10 = regulatory breach / revenue halt |
| Occurrence (O) | 1–10 | 10 = expected weekly without controls |
| Detection (D) | 1–10 | 10 = no detection until customer/legal event |
| **RPN** | S × O × D | Prioritize RPN ≥ 200 |

---

## 2. Failure mode table

| ID | Process step | Failure mode | Potential effect | S | O | D | RPN | Current controls | Recommended actions | Owner |
|----|--------------|--------------|------------------|---|---|---|-----|------------------|----------------------|-------|
| FM-01 | E-commerce / Meta import | **Import job fails** (network, parse, schema drift) | Stale KPIs; wrong production decisions | 7 | 5 | 4 | 140 | `Import logs` status; email stub | Schema version row; alert on FAIL; agency change log | Ops Lead |
| FM-02 | Lead form → Script | **Duplicate or malformed leads** | Sales chases wrong contact; GDPR if wrong person emailed | 8 | 4 | 5 | 160 | Email regex; dedupe key design | Hard reject on invalid; daily duplicate report | Sales |
| FM-03 | Consent capture / update | **Consent mishandling** (outreach without flag) | GDPR complaint; ad platform policy strike | 9 | 3 | 6 | 162 | Consent table design | Mandatory consent check in Script before mail merge; Sales SOP | Owner |
| FM-04 | Sheet / AppSheet edit | **Concurrent writes** lose updates | Lost pipeline stage; production status rollback | 7 | 6 | 5 | 210 | `record_version` column | AppSheet-only edits on hot tables; conflict reviewer task | Ops Lead |
| FM-05 | Time-driven aggregation | **Quota exhaustion** (runtime, UrlFetch) | Sunday KPI job incomplete | 6 | 5 | 4 | 120 | Quota documentation | Chunk rows; resume token; stagger jobs | IT Admin |
| FM-06 | UrlFetch to store API | **Partial import** (timeout 6 min) | Under-reported revenue | 7 | 4 | 5 | 140 | Cursor bookmark in log | Pagination + continuation trigger | IT Admin |
| FM-07 | Drive sharing change | **Over-shared workbook** | Competitor pricing leak | 8 | 3 | 5 | 120 | Group-based access | Quarterly sharing audit; no "anyone with link" on master | IT Admin |
| FM-08 | Hidden row "security" | User assumes hidden = private | Unauthorized edit via copy or API | 7 | 5 | 7 | 245 | NFR documented | Train: hidden ≠ auth; enforce group permissions | IT Admin |
| FM-09 | CSV injection in agency file | Formula execution when opened | Account compromise | 9 | 2 | 6 | 108 | Import via Script values-only | Strip `=+-@` prefixes on ingest | IT Admin |
| FM-10 | Withdrawal not propagated | Marketing still emails opted-out contact | Regulatory + reputational | 9 | 3 | 5 | 135 | `Consent` withdrawal timestamp | Nightly suppression sync to mail tasks | Sales |

---

## 3. Priority actions (RPN ≥ 200)

| FM | Action | Due phase |
|----|--------|-----------|
| FM-04 | Enforce AppSheet as sole editor for `Leads`, `Opportunities`, `Production status` in pilot | 3 |
| FM-08 | Add UAT-SEC-04 "hidden row penetration" education module | 1 |

---

## 4. Monitoring hooks

| Failure mode | Detection signal | Log location |
|--------------|------------------|--------------|
| Import failures | `status = FAILED` | `Import logs` tab |
| Quota exhaustion | Script execution error rate | Apps Script → Executions |
| Concurrent write | `record_version` mismatch on save | AppSheet sync errors / manual audit |
| Consent | Outreach without `lawful_basis` | Pre-send Script check + sample audit |

---

## 5. References

- [`risk-register.md`](risk-register.md) · [`control-plan.md`](control-plan.md)  
- [`../architecture/data-model.md`](../architecture/data-model.md)  
- [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) (accessed 2026-12-14)


---

# Handover & Hypercare — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-013 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Transfer operational ownership from implementation to **Ops Lead** (steady-state) with a defined hypercare window and artifact inventory.

---

## 2. Handover artifacts

| Artifact | Location / system | Custodian |
|----------|-------------------|-----------|
| Master workbook | Client Helix Drive shared drive | Ops Lead |
| Apps Script project(s) | Bound to workbook + library project | IT Admin |
| AppSheet apps | Helix Leads, Production, Fulfillment, Exceptions | Ops Lead |
| Google Sites portal | Executive hub URL | Ops Lead |
| Service accounts / GCP project | IT credential vault | IT Admin |
| Architecture & data model | This case-study repo + client copy in Drive | Ops Lead |
| Runbooks | Drive `Hub/Runbooks/` | Ops Lead |
| Control plan | [`control-plan.md`](control-plan.md) | Ops Lead |
| Risk register | [`risk-register.md`](risk-register.md) | Ops Lead |

---

## 3. Hypercare (proposed 4 weeks post go-live)

| Week | Focus | Support model |
|------|-------|---------------|
| 1 | Import stability, lead alerts | Daily standup 15 min |
| 2 | Sales AppSheet adoption | Twice-weekly clinic |
| 3 | KPI narrative with Finance | Single review session |
| 4 | Control plan ownership | Handoff to steady-state cadence |

Delivery consulting role transitions from **Responsible** to **Informed** unless change order.

---

## 4. Steady-state RACI pointer

See steady-state table in [`stakeholders-raci.md`](stakeholders-raci.md).

---

## 5. Handover checklist

| # | Item | Status |
|---|------|--------|
| 1 | UAT sign-off archived | Pending pilot |
| 2 | Admin groups match RACI | Pending |
| 3 | Script trigger schedule documented | Pending |
| 4 | Agency CSV SLA signed | Pending |
| 5 | DPIA screening filed | See governance |
| 6 | Training recordings published | Pending |
| 7 | Break-glass: Script disable procedure | Pending |
| 8 | Owner accepts known limitations doc | [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |

---

## 6. Known limitations at handover

- Sheets is not ACID; concurrent editing risk remains mitigated not eliminated.
- Marketing attribution is **approximate** unless UTM discipline enforced on store.
- No Looker/BigQuery — heavy analytics requires Option D change program.
- Discovery workshop was **proposed but not completed** at documentation time — confirm KPI baselines separately.

---

## 7. References

- [`change-adoption.md`](change-adoption.md) · [`uat-plan.md`](uat-plan.md)


---

# Requirements Traceability Matrix (RTM) — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-006 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Legend

| Column | Meaning |
|--------|---------|
| **Priority** | MoSCoW: M = Must, S = Should, C = Could, W = Won't (baseline) |
| **Status** | Proposed → Designed → Pilot → Verified |
| **Evidence** | [`../results/evidence.json`](../results/evidence.json) where applicable |

---

## 2. Functional requirements

| Req ID | Requirement | Priority | Design artifact | Test / UAT | Status |
|--------|-------------|----------|-----------------|------------|--------|
| REQ-HUB-001 | Single master workbook with logical tables per data model | M | [`../architecture/data-model.md`](../architecture/data-model.md) | UAT-DM-01 | Designed |
| REQ-HUB-002 | Hub-native IDs (`HUB-*`) for CRM entities | M | data-model § identifier policy | UAT-DM-02 | Designed |
| REQ-HUB-003 | E-commerce orders imported without becoming checkout SoR | M | ADR-HUB-002, integrations | UAT-INT-01 | Designed |
| REQ-HUB-004 | Lead form submit → validation → `Leads` row | M | workflows § lead intake | UAT-CRM-01 | Proposed |
| REQ-HUB-005 | Coordinator alert within 2 min of lead (design target) | S | workflows, EVID-HUB-002 | UAT-CRM-02 | Proposed |
| REQ-HUB-006 | AppSheet role filters for Sales vs Ops vs Finance slices | M | sites-and-appsheet | UAT-SEC-03 | Designed |
| REQ-HUB-007 | Production status updates via AppSheet | M | workflows | UAT-OPS-01 | Proposed |
| REQ-HUB-008 | Fulfillment status linked to order headers | M | data-model `Fulfillment` | UAT-OPS-02 | Proposed |
| REQ-HUB-009 | Meta spend import via CSV fallback | M | ADR-HUB-003 | UAT-MKT-01 | Designed |
| REQ-HUB-010 | Weekly KPI snapshot with locked summary tab | M | kpi-formulas, workflows | UAT-RPT-01 | Designed |
| REQ-HUB-011 | Executive portal via Google Sites (no Looker) | M | ADR-HUB-004, sites-and-appsheet | UAT-RPT-02 | Designed |
| REQ-HUB-012 | Reconciliation exceptions queue + tasks | S | data-model `Reconciliation` | UAT-FIN-01 | Designed |
| REQ-HUB-013 | Consent registry with withdrawal timestamps | M | data-model `Consent` | UAT-PRI-01 | Proposed |
| REQ-HUB-014 | Import log row per batch with status | M | data-model `Import logs` | UAT-INT-02 | Designed |
| REQ-HUB-015 | Optimistic concurrency (`record_version`) on editable rows | S | data-model | UAT-DM-03 | Designed |

---

## 3. Non-functional requirements

| Req ID | Requirement | Priority | Design / PM artifact | Test | Status |
|--------|-------------|----------|----------------------|------|--------|
| NFR-HUB-001 | Least-privilege Workspace groups | M | security-privacy § RBAC | UAT-SEC-01 | Proposed |
| NFR-HUB-002 | No secrets in Sheet cells | M | security-privacy | UAT-SEC-02 | Proposed |
| NFR-HUB-003 | Apps Script batching within 6 min execution | M | integrations, fmea | UAT-INT-03 | Designed |
| NFR-HUB-004 | GDPR-oriented consent and retention | M | security-privacy, gdpr-dpia | UAT-PRI-02 | Proposed |
| NFR-HUB-005 | Hidden rows ≠ authorization (documented) | M | security-privacy | UAT-SEC-04 | Proposed |
| NFR-HUB-006 | Audit trail: Drive versions + import logs | S | control-plan | UAT-GOV-01 | Proposed |
| NFR-HUB-007 | Synthetic portfolio demo — no real PII | M | AGENTS.md | N/A (repo) | Verified (portfolio) |

---

## 4. Excluded requirements (Won't — baseline)

| Req ID | Excluded capability | Rationale | Future option |
|--------|---------------------|-----------|---------------|
| EX-HUB-001 | Looker Studio dashboards | ADR-HUB-004 | Option D |
| EX-HUB-002 | BigQuery warehouse | scope-baseline | Option D |
| EX-HUB-003 | Cloud Run services | scope-baseline | Option D |
| EX-HUB-004 | Standalone CRM SaaS | ADR-HUB-001 | Option C |
| EX-HUB-005 | Paid iPaaS middleware | ADR-HUB-001 | Change order |
| EX-HUB-006 | Replace WordPress storefront | ADR-HUB-002 | Out of program |

---

## 5. Traceability to phases

| Phase | Requirement IDs (primary) |
|-------|----------------------------|
| 0 | REQ-HUB-010 (KPI defs), NFR-HUB-004 |
| 1 | NFR-HUB-001, REQ-HUB-001 |
| 2 | REQ-HUB-003, 009, 010, 011, 014 |
| 3 | REQ-HUB-004–008, 012, 013 |
| 4 | NFR-HUB-003, 006; governed AI (see responsible-ai) |

---

## 6. Open gaps

| Gap | Owner | Action |
|-----|-------|--------|
| Discovery workshop not held | Owner | Schedule 60–90 min or waive G0 |
| Weekly reporting baseline | Finance | Time-motion sample |
| Production WooCommerce plugin verification | IT Admin | Technical spike |

---

## 7. References

- [`uat-plan.md`](uat-plan.md) · [`../validation/test-plan.md`](../validation/test-plan.md)  
- [`acceptance-matrix.md`](../results/acceptance-matrix.md)


---

# Risk Register — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-007 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Review cadence** | Bi-weekly in build; monthly steady-state |

---

## 1. Scoring

| Impact (I) | 1 Negligible | 2 Minor | 3 Moderate | 4 Major | 5 Severe |
|------------|--------------|---------|------------|---------|----------|
| **Likelihood (L)** | | | | | |
| 1 Rare | Low | Low | Low | Med | Med |
| 2 Unlikely | Low | Low | Med | Med | High |
| 3 Possible | Low | Med | Med | High | High |
| 4 Likely | Med | Med | High | High | Critical |
| 5 Almost certain | Med | High | High | Critical | Critical |

---

## 2. Risk log

| ID | Risk description | I | L | Score | Owner | Response | Status |
|----|------------------|---|---|-------|-------|----------|--------|
| R-HUB-01 | Discovery workshop delayed — KPI/SoR misalignment | 4 | 3 | High | Owner | Schedule 60–90 min workshop or document waiver | **Open** — workshop **not done** |
| R-HUB-02 | Sheets concurrent edits corrupt pipeline data | 4 | 3 | High | Ops Lead | AppSheet for edits; `record_version`; training | Open |
| R-HUB-03 | Apps Script quota exhaustion blocks imports | 3 | 3 | Med | IT Admin | Batch splitting, off-peak schedules, fmea controls | Open |
| R-HUB-04 | Import mapping wrong → incorrect ROAS | 4 | 2 | Med | Finance | Reconciliation exceptions; sample audits | Open |
| R-HUB-05 | Consent mishandling → GDPR complaint | 5 | 2 | High | Owner | Consent registry, DPIA, sales training | Open |
| R-HUB-06 | Marketing agency late CSV → stale dashboards | 3 | 4 | High | Ops Lead | SLA in folder contract; alerts on missing file | Open |
| R-HUB-07 | AppSheet filter misconfiguration exposes PII | 5 | 2 | High | IT Admin | Security review checklist; UAT-SEC-03 | Open |
| R-HUB-08 | E-commerce API change breaks sync | 4 | 2 | Med | IT Admin | Versioned connector; CSV fallback | Open |
| R-HUB-09 | User bypass — shadow spreadsheets return | 3 | 4 | High | Ops Lead | Change adoption; executive mandate | Open |
| R-HUB-10 | Credential stored in cell or script property leak | 5 | 2 | High | IT Admin | Secret hygiene; admin audit | Open |
| R-HUB-11 | Transaction volume exceeds Sheets design | 4 | 1 | Low | Owner | Archival policy; Option D trigger review | Monitor |
| R-HUB-12 | Over-trust in hidden rows for security | 4 | 3 | High | IT Admin | Document NFR-HUB-005; group-based sharing | Open |

---

## 3. Top risks — treatment summary

### R-HUB-01 (Discovery gap)

Without the proposed workshop, Finance and Sales may not align on KPI numerators/denominators. **Mitigation:** Hold workshop before G2; interim written KPI memo from Finance.

### R-HUB-05 / R-HUB-12 (Privacy & access)

Workspace sharing and AppSheet filters are **not** database RBAC. **Mitigation:** [`security-privacy.md`](security-privacy.md), [`../governance/gdpr-dpia-screening.md`](../governance/gdpr-dpia-screening.md).

### R-HUB-03 (Quotas)

Documented in [`fmea.md`](fmea.md) with detection via `Import logs` and Admin execution transcripts.

---

## 4. Escalation

| Score | Action |
|-------|--------|
| Critical | Owner notified within 24h; delivery pause if security-related |
| High | Steering agenda item |
| Med | Ops Lead tracks mitigation |
| Low | Monitor in control plan |

---

## 5. References

- [`fmea.md`](fmea.md) · [`control-plan.md`](control-plan.md)  
- [`../results/results-and-limitations.md`](../results/results-and-limitations.md)


---

# Scope Baseline — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-003 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Baseline option** | B — Workspace-first (ADR-HUB-001) |

---

## 1. Purpose

Define **in-scope** and **out-of-scope** boundaries for the baseline engagement, the **Workspace stack**, and explicit **exclusions** so change requests are traceable.

---

## 2. In scope

### 2.1 Business capabilities

| Capability | Description |
|------------|-------------|
| **Lead intake & routing** | Google Forms → validation → `Leads` table → alerts/tasks |
| **CRM-lite** | Contacts, organizations, opportunities, activities (hub-native IDs) |
| **Order visibility** | Import e-commerce orders/items into hub; **not** replacing checkout |
| **Production & fulfillment coordination** | Status fields, shop-floor AppSheet, exception tasks |
| **Marketing performance** | Meta CSV import (API conditional), Google Ads/GA4 ingestion design |
| **Weekly KPI & narrative** | Sheets formulas, Sites portal, locked summary tabs |
| **Reconciliation** | `Reconciliation exceptions` workflow for mismatched keys |
| **Consent registry** | Lawful basis, channel flags, withdrawal stamps (GDPR-oriented) |
| **Governance** | Import logs, protected ranges, Drive folder taxonomy, admin audit exports |

### 2.2 Technical components (Workspace stack)

| Layer | Products / features |
|-------|---------------------|
| Identity | Google Workspace accounts, groups, 2SV, Admin audit |
| Data | Google Sheets (master workbook + archives) |
| Integration | Apps Script (triggers, UrlFetch, time-driven jobs) |
| Apps | AppSheet (role-filtered operational CRUD) |
| Portals | Google Sites (handbook + executive embeds) |
| Intake | Google Forms, Drive drop folders |
| Collaboration | Docs SOPs, comment threads on exceptions |
| APIs (configuration) | GA4 Data API, Google Ads API, store REST/CSV — **minimal GCP project for credentials only** |

### 2.3 Documentation & enablement

- Architecture, data model, workflows (Phase 9–10 artifacts).
- Training quick-starts for Sales, Ops, Marketing agency (read-only where applicable).
- UAT scripts, control plan, handover runbooks.

---

## 3. Out of scope (baseline) — mandatory exclusions

The following are **explicitly excluded** unless a separate funded change order and ADR supersede this baseline:

| Exclusion | Rationale |
|-----------|-----------|
| **Looker Studio** | Executive BI via Sheets charts and Sites (ADR-HUB-004) |
| **BigQuery** | No warehouse-first design; archival policy on Sheets instead |
| **Cloud Run** | No always-on custom compute for core workflows |
| **Dedicated GCP data infrastructure** | No Cloud SQL, Pub/Sub, Dataflow, GCE fleets for hub SoR |
| **Standalone CRM** | Salesforce, HubSpot, Pipedrive, etc. |
| **Paid middleware / iPaaS** | Zapier, Make, Workato, etc. |
| **E-commerce replacement** | WordPress-class storefront remains order/payment SoR |
| **Native mobile app (custom)** | AppSheet covers mobile requirement |
| **ERP / inventory system replacement** | Hub mirrors status; does not become stock SoR |
| **Automated outbound AI email at scale** | Phase 4 only with human approval; not bulk autonomous send |

**Clarification:** Enabling Google Cloud APIs and service accounts for Analytics/Ads is **in scope** as integration configuration; operating BigQuery/Looker/Cloud Run is **out of scope**.

---

## 4. Phase mapping to scope

| Phase | Scope focus |
|-------|-------------|
| 0 Discovery | Inventory, workshop, KPI dictionary — workshop **proposed, not completed** |
| 1 Foundation | Drive, groups, workbook skeleton, admin hardening |
| 2 Data & reporting | Imports, KPIs, Sites, import logs |
| 3 CRM & automation | Pipeline, tasks, production/fulfillment apps, alerts |
| 4 Optimization & governed AI | Reconciliation tuning, consent hardening, assistive drafts |

---

## 5. Interfaces & dependencies

| External party / system | Relationship |
|-------------------------|--------------|
| **E-commerce (WordPress-class)** | Order/payment SoR — CSV or REST ingest |
| **Meta Ads** | Spend/performance — CSV fallback |
| **Google Ads / GA4** | Campaign and session metrics — API/Scripts |
| **Marketing agency** | Read-only or contributor access to marketing tabs; delivers exports on schedule |
| **Payment processors** | Remain in store; fees via finance table if not in export |

---

## 6. Acceptance criteria (scope level)

Scope is **met** when UAT scenarios in [`uat-plan.md`](uat-plan.md) pass for in-scope capabilities and **no excluded technology** is required for go-live.

---

## 7. Change control

Scope changes require Owner approval, RTM update, risk re-assessment, and CHANGELOG entry per GOV-001.

---

## 8. References

- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)  
- [`../architecture/overview.md`](../architecture/overview.md)  
- [`wbs-roadmap.md`](wbs-roadmap.md)


---

# Security & Privacy — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-009 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Scope** | Target Workspace deployment for Client Helix (EU context) |

---

## 1. Purpose

Consolidate **security** and **privacy** controls for the Workspace-first hub: RBAC, sharing, AppSheet authorization limits, consent, retention, roles under GDPR, transfers, credential hygiene, and incident response. This supplements [`../governance/gdpr-dpia-screening.md`](../governance/gdpr-dpia-screening.md).

> **Critical control statement:** **Hidden rows, hidden columns, or filtered views in Google Sheets do not constitute authorization.** Any user with read access to a workbook can expose hidden data via copy, export, or API. Security must rely on **identity, group membership, Drive sharing scope, and AppSheet security filters** — with acceptance that this remains weaker than database row-level security.

---

## 2. Security architecture

### 2.1 RBAC model (Workspace groups)

| Group | Typical members | Access pattern |
|-------|-----------------|----------------|
| `hub-admin` | IT Admin, Ops Lead (limited) | Master workbook editor; Script project owner |
| `hub-sales` | Sales | AppSheet Leads/Opportunities; no raw finance tabs |
| `hub-ops` | Ops Lead, production | Production, fulfillment, exceptions |
| `hub-finance` | Finance | KPI, reconciliation, fee tables |
| `hub-agency-read` | Marketing agency | Marketing imports (write to drop folder only) |
| `hub-exec-read` | Owner | Sites portal, locked summary views |

**Least privilege:** Default deny on master workbook; grant via groups, not named users where possible.

### 2.2 Drive sharing rules

| Rule | Enforcement |
|------|-------------|
| No **"Anyone with the link"** on master workbook or PII tabs | IT Admin quarterly audit |
| External agency accounts | Dedicated group; folder-scoped; expiration review |
| Download/print | Restrict for agency group if Workspace edition supports |
| Shared drives vs My Drive | Prefer shared drive owned by org for continuity |

### 2.3 AppSheet security filters

| App | Filter dimension | Notes |
|-----|------------------|-------|
| Helix Leads | `assigned_owner_email` = `USEREMAIL()` OR role = coordinator | Coordinators via allowlist table |
| Helix Production | Shop floor slice by `production_queue` | No cost columns in slice |
| Helix Exceptions | Open exceptions only | Finance can see all |

AppSheet **slice** and **security filter** must be validated in UAT — misconfiguration is R-HUB-07 / FM-08.

### 2.4 Apps Script & GCP credentials

| Practice | Requirement |
|----------|-------------|
| Secrets storage | Script Properties / GCP Secret Manager if Cloud project used — **never** in cells, Docs, or Sites |
| Service accounts | Dedicated SA per integration; minimal OAuth scopes |
| Token rotation | Calendar reminder; owner IT Admin |
| Execution identity | Document who runs triggers (user vs deploy-as) |

### 2.5 Audit & logging

| Source | Use |
|--------|-----|
| Drive version history | Rollback investigations |
| Admin audit log | Sharing changes, login events |
| `Import logs` tab | Batch accountability |
| Apps Script executions | Quota and failure analysis |

---

## 3. Privacy & GDPR themes

### 3.1 Roles

| Role | Party | Typical responsibilities |
|------|-------|---------------------------|
| **Controller** | Client Helix (Owner entity) | Purpose, lawful basis, retention, data subject rights |
| **Processor** | Google (Workspace) | Sub-processor under DPA; region per contract |
| **Sub-processors** | AppSheet, consulting delivery | DPAs and instructions as applicable |
| **Marketing agency** | Often independent controller for ad platforms; joint processing **Pending** legal classification |

### 3.2 Personal data categories

| Category | Examples in hub | Minimization |
|----------|-----------------|--------------|
| Identity | Name, email, phone | Collect only fields needed for order/lead |
| Commercial | Order history, quotes | Linked via hub IDs |
| Marketing | Campaign IDs, click metadata | Avoid storing unnecessary device graphs |
| Consent | Channel flags, timestamps | Authoritative for outbound |

### 3.3 Lawful basis & consent

Document per channel in `Consent` table (see data model). **No** bulk email export without `marketing_email = TRUE` and valid `lawful_basis`. Withdrawal sets `withdrawn_at` and blocks Script-generated outreach tasks (FM-10).

### 3.4 Retention

| Data class | Retention (proposed — legal review Pending) |
|------------|---------------------------------------------|
| Active leads/opportunities | Life of relationship + 24 months |
| Closed-won orders mirror | 7 years finance alignment (confirm Finance) |
| Marketing import raw rows | 13 months rolling |
| Import logs | 24 months |
| Consent evidence | Life + statutory limitation period |

Time-driven archive jobs move cold rows to yearly archive workbooks — **not** deletion without Finance sign-off.

### 3.5 International transfers

Workspace and AppSheet data location follows Google Workspace **data region** settings for Client Helix tenant. Marketing platforms (Meta, Google Ads) may process outside EEA — document in privacy notice and DPIA.

### 3.6 Data subject rights

| Right | Operational procedure |
|-------|-------------------------|
| Access | Export contact row + linked orders from hub (e-commerce may hold additional data) |
| Erasure | Mark `erasure_requested`; redact PII columns; retain anonymized order stats if legally required |
| Restriction | Flag contact; block outbound tasks |
| Portability | CSV export of hub-held fields |

### 3.7 DPIA

Screening outcome and full DPIA path: [`../governance/gdpr-dpia-screening.md`](../governance/gdpr-dpia-screening.md). DPIA **recommended** before scaling marketing automation or AI-generated outreach.

---

## 4. Incident response

| Step | Action | Owner |
|------|--------|-------|
| 1 Detect | Alert from import failure, user report, or audit | Any → Ops Lead |
| 2 Triage | Classify: confidentiality / integrity / availability / privacy | IT Admin |
| 3 Contain | Revoke sharing, disable Script triggers, preserve logs | IT Admin |
| 4 Assess | Determine personal data breach under GDPR Art. 33 timeline | Owner + legal |
| 5 Notify | Supervisory authority / data subjects per legal advice | Owner |
| 6 Recover | Restore from version history; replay imports | Ops Lead |
| 7 Learn | Update risk register, FMEA, training | Ops Lead |

---

## 5. Portfolio prototype boundary

The OpenscienceAI repository contains **synthetic** data only. Production security obligations apply in **Client Helix Workspace tenant**, not in public demo code.

---

## 6. References

- [`fmea.md`](fmea.md) · [`../governance/responsible-ai.md`](../governance/responsible-ai.md)  
- [Google Workspace security](https://workspace.google.com/security/) (accessed 2026-12-14)  
- [AppSheet security overview](https://support.google.com/appsheet/answer/10105761) (accessed 2026-12-14)


---

# Stakeholder Analysis & RACI — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-005 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Classification** | Anonymized functional roles — no personal names |

---

## 1. Stakeholder register

| ID | Role | Interest | Influence | Engagement (current) | Target engagement |
|----|------|----------|-----------|----------------------|-------------------|
| SH-O | **Owner** | Revenue, brand, strategic vendor decisions | Very high | Consulted | **Accountable** for go-live |
| SH-OPS | **Ops Lead** | Daily coordination, production, hub config | High | **Responsible** (delivery) | **Accountable** for operations adoption |
| SH-MKT | **Marketing Agency** | Campaign performance, creative, ad spend | Medium–high | Informed / partial data feed | **Consulted** — timely exports |
| SH-FIN | **Finance** | Margin, fees, KPI truth, reconciliation | High | Consulted | **Accountable** for KPI sign-off |
| SH-IT | **IT Admin** | Workspace security, APIs, service accounts | High | **Responsible** (admin) | **Accountable** for security controls |
| SH-SLS | **Sales** | Pipeline, lead response, customer comms | High | Consulted | **Responsible** for CRM data quality |

Portfolio / consulting engineering appears as **Consulted** on design artifacts only — not production operator.

---

## 2. Influence / interest matrix

```mermaid
quadrantChart
    title Client Helix Stakeholders
    x-axis Low Interest --> High Interest
    y-axis Low Influence --> High Influence
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor
    quadrant-4 Keep Informed
    Owner: [0.85, 0.95]
    Ops Lead: [0.95, 0.8]
    IT Admin: [0.7, 0.85]
    Finance: [0.8, 0.7]
    Sales: [0.9, 0.65]
    Marketing Agency: [0.75, 0.45]
```

---

## 3. RACI — program delivery

| Activity | Owner | Ops Lead | Marketing Agency | Finance | IT Admin | Sales |
|----------|:-----:|:--------:|:----------------:|:-------:|:--------:|:-----:|
| Charter & scope approval | **A** | R | I | C | C | C |
| Discovery workshop (proposed) | **A** | R | C | C | C | C |
| Workspace groups & sharing policy | I | C | I | I | **A/R** | I |
| Master workbook schema | C | **A/R** | I | C | C | C |
| E-commerce import jobs | I | R | I | C | **A** | I |
| KPI formulas & targets | C | C | C | **A/R** | I | I |
| Meta / Ads data supply | I | C | **R** | I | C | I |
| Leads & pipeline AppSheet | C | C | I | I | C | **A/R** |
| Production / fulfillment apps | C | **A/R** | I | I | C | C |
| Consent & privacy controls | **A** | C | C | I | **R** | R |
| UAT sign-off | **A** | R | C | R | R | R |
| Go-live decision | **A** | R | I | C | C | C |
| Handover to steady-state | C | **A/R** | I | C | C | C |

**A** = Accountable · **R** = Responsible · **C** = Consulted · **I** = Informed

---

## 4. RACI — steady-state operations (target)

| Activity | Owner | Ops Lead | Marketing Agency | Finance | IT Admin | Sales |
|----------|:-----:|:--------:|:----------------:|:-------:|:--------:|:-----:|
| Weekly KPI review | **A** | R | C | R | I | I |
| Import failure triage | I | **A/R** | C | C | R | I |
| Reconciliation exceptions | I | R | I | **A/R** | I | C |
| New user onboarding | I | C | I | I | **A/R** | C |
| Consent withdrawal processing | C | R | I | I | C | **A/R** |
| Schema change request | **A** | R | I | C | C | C |

---

## 5. Communication plan

| Audience | Channel | Cadence | Content |
|----------|---------|---------|---------|
| Owner | 30-min steering | Bi-weekly in build; monthly steady-state | Risks, scope, gate decisions |
| Ops + Sales | Working session | Weekly during Phase 3 | Pipeline hygiene, exceptions |
| Finance | KPI clinic | At G2 + monthly | Formula changes, reconciliation |
| IT Admin | Technical sync | As needed | Quotas, credentials, audit |
| Marketing agency | Email + shared folder SLA | Weekly (exports) | CSV delivery, column changes |

---

## 6. Limitations

- Engagement levels are **proposed** for Client Helix pilot — not contractual commitments.
- Discovery workshop (**60–90 min**) is **not completed**; RACI for KPI lock remains provisional.

---

## 7. References

- [`charter.md`](charter.md) · [`change-adoption.md`](change-adoption.md)


---

# TCO / ROI Sensitivity — Client Helix Hub (Illustrative Options A–D)

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-014 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

> **⚠ SYNTHETIC FINANCIAL SCENARIOS:** All currency figures below are **illustrative** modeling inputs for option comparison. They are **not** measured Client Helix savings, audited costs, or authorized investment returns. **No measured savings** are claimed.

---

## 1. Purpose

Compare **total cost of ownership (TCO)** and **sensitivity** of net benefit across four architectural options. Option **B** is the **selected technical design baseline** (ADR-HUB-001) for capability fit — **not** a claim that Client Helix has authorized capital expenditure. Option **D** is a future path — **not** the design baseline.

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
| **B** | **Workspace-first** — Sheets + Apps Script + AppSheet + Sites | **Selected design baseline** (ADR-HUB-001) |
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

## 9. Incremental economics: Option B versus Option A

All figures below are **synthetic deltas** (B − A) on the same modeling assumptions as §5–§8. They isolate the **marginal cost and benefit** of moving from manual standardization (A) to Workspace-first automation (B).

| Delta (B − A) | EUR | Notes |
|---------------|----:|-------|
| **ΔCAPEX** | **32,000** | 38,000 − 6,000 |
| **ΔOPEX (annual)** | **8,700** | 9,900 − 1,200 |
| **Δbenefit (annual, illustrative)** | **14,000** | 22,000 − 8,000 |

**Incremental net benefit (annual)** = Δbenefit − ΔOPEX = 14,000 − 8,700 = **€5,300/year** (illustrative).

| Horizon | Incremental TCO | Incremental gross benefit | Incremental net benefit |
|---------|----------------:|----------------------------:|------------------------:|
| **1 year** | **40,700** (32,000 + 8,700) | **14,000** | **−26,700** |
| **3 years** | **58,100** (32,000 + 3 × 8,700) | **42,000** (3 × 14,000) | **−16,100** |

**Incremental payback (illustrative):** months until cumulative incremental net benefit ≥ 0, using ΔCAPEX / (incremental net annual ÷ 12):

\[
\text{Payback months} \approx \frac{32{,}000}{5{,}300 / 12} \approx 72.5 \text{ months (~6.0 years)}
\]

At the **3-year** evaluation horizon used in §8.2, **Option A remains financially ahead of B** on this synthetic model (A net +€14.4k vs B net −€1.7k). Incremental analysis shows why: automation adds cost faster than modeled benefit realizes within three years.

---

## 10. Break-even sensitivity (incremental payback ≤ 36 months)

To achieve **incremental payback ≤ 36 months**, incremental net annual benefit must cover ΔCAPEX within three years:

\[
\frac{\Delta\text{benefit} - \Delta\text{OPEX}}{12} \geq \frac{\Delta\text{CAPEX}}{36}
\quad\Rightarrow\quad
\Delta\text{benefit} - 8{,}700 \geq \frac{32{,}000}{36} \approx 888.89
\]

Therefore **Δbenefit ≥ 8,700 + 888.89 ≈ €9,589/year** (illustrative) above Option A’s modeled €8,000 annual benefit — i.e. **absolute Option B annual benefit ≥ ~€17,589** in this model. That threshold is **not** claimed as achievable; it defines the sensitivity surface for leadership review after Phase 0 measurement.

---

## 11. Non-financial selection criteria (design baseline)

Financial comparison alone does not capture why the engagement documents **B** as the technical design baseline. Qualitative factors below are **evaluation criteria**, not verified outcomes.

| Criterion | Option A (manual standardized) | Option B (Workspace-first design baseline) |
|-----------|--------------------------------|--------------------------------------------|
| **Auditability** | SOPs and templates; manual trace | Import logs, scripted validation, locked summary tabs (design) |
| **System-of-record control** | Store still SoR; hub manual | ADR-HUB-002 import rules; no overwrite of paid totals (design + local reference tests) |
| **CRM-lite without new SaaS** | Informal tracking persists | Leads/pipeline in governed Sheets + AppSheet (design) |
| **GDPR / consent grouping** | Ad hoc lists | Consent ledger tab + marketing opt-in fields (design) |
| **Agency collaboration** | Email attachments | Shared Drive + governed workbook (design) |
| **Quota / skill fit** | Low automation risk | Uses existing Workspace skills; bounded by Script quotas |

---

## 12. Staged implementation recommendation

1. **Phase A first — standardized processes:** templates, SOPs, folder governance, and manual reporting discipline **before** heavy Script investment. Establishes measurable baselines (reporting hours, lead timestamps, reconciliation exceptions).
2. **Phase B — automation conditional:** Apps Script, AppSheet, and Sites rollout **only after** a proposed discovery workshop produces **measured** baselines (currently **Pending** in portfolio). Automation scope should trace to gaps proven in Phase A, not assumed spreadsheet benefits.
3. **Decision boundary:** **Selected technical design (Option B)** in ADR-HUB-001 is an **architecture and delivery blueprint** for the consulting engagement. **Authorized client investment** (capital approval, production deploy, UAT sign-off) is a **separate decision** — **not claimed** in this repository.

---

## 13. Interpretation (non-financial)

| Option | When it wins logically | Design baseline rationale (not capital approval) |
|--------|------------------------|-----------------------------------------------------|
| A | Cash-constrained, very low volume; accept manual coordination | Comparator — wins on 3Y synthetic net benefit (§8.2) |
| **B** | Workspace skills, &lt;100k order lines, need auditable hub | **Selected design baseline** — capability and ADR-001 fit; 3Y ROI negative in synthetic model until benefits are measured |
| C | Mature sales org needing SaaS CRM features day one | OPEX + integration; team size may not justify |
| D | Volume/compliance breaks Sheets | **Not design baseline** — revisit on triggers in charter |

---

## 14. Triggers to revisit economics

| Trigger | Re-evaluate toward |
|---------|-------------------|
| Master workbook &gt; 8M cells sustained | D archival or warehouse |
| &gt;3 import failures/week from quotas | D or C middleware |
| CRM workflow outgrows AppSheet | C or D |
| Regulatory audit mandates DB RLS | D |

---

## 15. References

- [`business-case.md`](business-case.md) — logic without invented ROI  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)


---

# UAT Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-012 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Environment** | Client Helix pilot Workspace tenant (not portfolio repo) |

---

## 1. Objectives

Verify in-scope requirements ([`requirements-traceability.md`](requirements-traceability.md)) with business stakeholders before go-live. UAT proves **fit for Client Helix process**, not generic Google feature availability.

---

## 2. Entry criteria

| Criterion | Owner |
|-----------|-------|
| Phase 3 build complete in pilot tenant | Ops Lead |
| Test data sanitized or synthetic copy | IT Admin |
| Training T-01–T-05 delivered | Ops Lead |
| Security checklist drafted | IT Admin |
| Discovery workshop held **or** Owner waiver for KPI definitions | Owner |

**Note:** Discovery workshop remains **proposed, not completed** — KPI UAT may be **blocked** until resolved.

---

## 3. Roles

| Role | Responsibility |
|------|----------------|
| UAT lead | Ops Lead |
| Testers | Sales, Finance, Ops, IT Admin (scenario owners) |
| Defect triage | Ops Lead + delivery |
| Sign-off | Owner (A), Ops Lead (R), Finance & IT (C) |

---

## 4. Test scenarios (sample)

| UAT ID | Scenario | Steps (summary) | Expected | Req |
|--------|----------|-----------------|----------|-----|
| UAT-CRM-01 | New lead via Form | Submit form → row in Leads → task created | Valid row; no duplicate on re-submit | REQ-HUB-004 |
| UAT-CRM-02 | Lead alert | Submit form → coordinator notified | Within design 2 min target (measure) | REQ-HUB-005 |
| UAT-INT-01 | Order import | Run import → orders appear | Count matches sample export | REQ-HUB-003 |
| UAT-INT-02 | Failed import visible | Break CSV → run job | `Import logs` = FAILED; alert sent | REQ-HUB-014 |
| UAT-MKT-01 | Meta CSV | Drop agency file | Campaign rows typed correctly | REQ-HUB-009 |
| UAT-RPT-01 | Weekly KPI job | Trigger Sunday job | Summary tab locked; formulas match Finance sheet | REQ-HUB-010 |
| UAT-RPT-02 | Sites portal | Exec opens Sites | Charts load; no edit links exposed | REQ-HUB-011 |
| UAT-FIN-01 | Reconciliation | Inject key mismatch | Exception row + task | REQ-HUB-012 |
| UAT-PRI-01 | Consent gate | Lead without marketing consent | Mail task blocked | REQ-HUB-013 |
| UAT-SEC-01 | Sales cannot open finance tab | Sales account attempts direct URL | Denied | NFR-HUB-001 |
| UAT-SEC-03 | AppSheet slice | Sales user opens Leads app | Sees only assigned | REQ-HUB-006 |
| UAT-SEC-04 | Hidden rows | User copies "hidden" region | Training acknowledges risk; group blocks export where possible | NFR-HUB-005 |
| UAT-DM-03 | Concurrent edit | Two users bump `record_version` | Second save rejected or conflict task | REQ-HUB-015 |

Full technical tests: [`../validation/test-plan.md`](../validation/test-plan.md).

---

## 5. Defect severity

| Sev | Definition | Release blocker? |
|-----|------------|------------------|
| S1 | Data loss, privacy breach, wrong financial KPI | Yes |
| S2 | Core workflow blocked | Yes |
| S3 | Workaround exists | No — fix in hypercare |
| S4 | Cosmetic | No |

---

## 6. Exit criteria

| Criterion | Threshold |
|-----------|-----------|
| All Must (M) requirements pass | 100% |
| S1/S2 defects | 0 open |
| Owner written sign-off | Received |
| Handover checklist started | [`handover.md`](handover.md) |

---

## 7. References

- [`../results/acceptance-matrix.md`](../results/acceptance-matrix.md)  
- [`control-plan.md`](control-plan.md)


---

# WBS & Phased Roadmap — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PM-004 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Work breakdown structure (WBS)

| WBS ID | Work package | Phase | Primary owner (RACI) |
|--------|--------------|-------|----------------------|
| **0.0** | **Discovery** | 0 | Owner / Ops Lead |
| 0.1 | Stakeholder interviews & current-state map | 0 | Ops Lead |
| 0.2 | Drive/Sheet inventory & data dictionary draft | 0 | Ops Lead + IT Admin |
| 0.3 | **Discovery workshop (60–90 min) — PROPOSED, NOT DONE** | 0 | Owner (A), all roles (C) |
| 0.4 | KPI definition & SoR alignment session | 0 | Finance + Ops Lead |
| 0.5 | Option confirmation (B baseline) & charter sign-off | 0 | Owner |
| **1.0** | **Workspace foundation** | 1 | IT Admin |
| 1.1 | Drive folder taxonomy & sharing policy | 1 | IT Admin |
| 1.2 | Workspace groups (Sales, Ops, Finance, Agency, Admin) | 1 | IT Admin |
| 1.3 | Master workbook provision (empty schema tabs) | 1 | Ops Lead |
| 1.4 | Protected ranges, named ranges, version banner | 1 | Ops Lead |
| 1.5 | 2SV enforcement verification & audit log exports | 1 | IT Admin |
| **2.0** | **Data & reporting** | 2 | Ops Lead |
| 2.1 | E-commerce import job (CSV/REST template) | 2 | IT Admin / delivery |
| 2.2 | KPI formula tabs + eligibility rules | 2 | Finance |
| 2.3 | `Import logs` + error notification pattern | 2 | Ops Lead |
| 2.4 | Google Sites executive portal (v1) | 2 | Ops Lead |
| 2.5 | Meta CSV ingest + validation (ADR-HUB-003) | 2 | Marketing Agency (data) |
| 2.6 | GA4 / Google Ads integration design or stub | 2 | IT Admin |
| **3.0** | **CRM & workflow automation** | 3 | Ops Lead + Sales |
| 3.1 | Forms → Leads pipeline + deduplication | 3 | Sales |
| 3.2 | Contacts, orgs, opportunities tables + AppSheet | 3 | Sales |
| 3.3 | Tasks, assignments, SLA-style due dates | 3 | Ops Lead |
| 3.4 | Production & fulfillment status apps | 3 | Ops Lead |
| 3.5 | Reconciliation exceptions workflow | 3 | Finance |
| 3.6 | Consent registry operationalization | 3 | Owner + IT Admin |
| **4.0** | **Optimization & governed AI** | 4 | Owner |
| 4.1 | Import performance & quota tuning | 4 | IT Admin |
| 4.2 | Training reinforcement & adoption metrics | 4 | Ops Lead |
| 4.3 | Assistive drafting for weekly narrative (human review) | 4 | Ops Lead |
| 4.4 | DPIA outcomes & retention job scheduling | 4 | IT Admin |
| 4.5 | Phase D scale review trigger assessment | 4 | Owner |
| **5.0** | **Validation & handover** | Cross | Ops Lead |
| 5.1 | UAT execution | 3–4 | All stakeholders |
| 5.2 | Control plan activation | 4 | Ops Lead |
| 5.3 | Handover & hypercare | 4 | Ops Lead |

---

## 2. Roadmap (Gantt-style narrative)

```mermaid
gantt
    title Client Helix Hub — Indicative Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 0
    Discovery interviews           :p0a, 2026-01-06, 14d
    Discovery workshop (proposed)  :crit, p0b, after p0a, 1d
    Charter & RTM baseline         :p0c, after p0b, 7d
    section Phase 1
    Workspace foundation           :p1, after p0c, 21d
    section Phase 2
    Data imports & KPI portal      :p2, after p1, 35d
    section Phase 3
    CRM apps & automation          :p3, after p2, 42d
    section Phase 4
    Optimization & governed AI     :p4, after p3, 28d
    UAT & handover                 :p5, after p3, 21d
```

Dates are **illustrative** for planning workshops — not Client Helix committed schedule.

---

## 3. Milestones & gates

| Gate | Milestone | Entry criteria | Exit criteria |
|------|-----------|----------------|---------------|
| G0 | Discovery complete | Workshop held OR Owner waives with documented risk | Signed charter, scope baseline, RACI |
| G1 | Foundation ready | Groups + workbook skeleton | Admin checklist green |
| G2 | Reporting trusted | Import logs operational | Finance signs KPI definitions |
| G3 | CRM operational | AppSheet apps in pilot group | Sales UAT pass |
| G4 | Go-live | Security/privacy review, consent flow | Owner go-live + handover |

**Note:** G0 workshop is **not completed** — G0 exit is **Blocked** until workshop or formal waiver.

---

## 4. Dependencies

| Dependency | Blocks |
|------------|--------|
| E-commerce export format confirmation | 2.1, reconciliation |
| Meta CSV column contract | 2.5, ROAS views |
| AppSheet edition / licensing | 3.2–3.4 |
| Service account + API enablement | 2.6 |
| Consent legal basis catalog | 3.6 |

---

## 5. References

- [`charter.md`](charter.md) · [`requirements-traceability.md`](requirements-traceability.md)  
- [`../architecture/workflows.md`](../architecture/workflows.md)


---

# SIPOC — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Lead-to-opportunity SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| Web visitor | Form fields, UTM params | Capture → validate → dedupe | `Leads` row, alert, task | Sales |
| Marketing agency | Campaign IDs, ad links | Attribute lead source | Source columns populated | Sales, Owner |
| Google Workspace | Forms, Script runtime | Route to coordinator | Notification &lt; 2 min (design target) | Ops Lead |
| Sales rep | Qualification notes | Convert to opportunity | `Opportunities` row | Owner (forecast) |
| IT Admin | Group membership | Enforce AppSheet access | Role-filtered app | Sales |

**Primary pain (as-is):** Inputs land in unmaintained Sheet; process steps manual; output delayed handoff (**hypothesis** 24–48 h).

---

## 2. Order-to-fulfillment visibility SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| E-commerce platform | Orders, items, payments | Scheduled import | `Orders`, `Order items` | Finance, Ops |
| Ops Lead | Production schedule | Update status | `Production status` | Shop floor |
| Shop floor (AppSheet) | Stage transitions | Validate state machine | Timestamps, exceptions | Ops Lead |
| Logistics | Carrier, tracking | Fulfillment update | `Fulfillment` rows | Sales (customer comms) |
| Finance | Fee tables | Reconcile exceptions | Exception tasks | Owner |

**SoR:** E-commerce remains authoritative for payment/refund (ADR-HUB-002).

---

## 3. Marketing-to-ROAS reporting SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| Meta Ads | CSV export / API | Validate schema → load | `Campaign spend` rows | Finance |
| Google Ads | Scripts or API | Load daily grain | `Ad performance` | Marketing agency |
| GA4 | Analytics API | Session aggregates | Traffic KPIs | Owner |
| Hub orders | Imported revenue | Join on keys / UTMs | ROAS views (approximate) | Owner, agency |
| Finance | KPI definitions | Weekly lock & publish | Sites dashboard | Owner |

**Limitation:** Attribution accuracy depends on UTM hygiene — **Pending** audit.

---

## 4. Weekly management reporting SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| All above tables | KPI inputs | Time-driven aggregation | `Management summary` tab | Owner |
| Ops Lead | Narrative commentary | Docs template | Weekly memo | Owner, Finance |
| Owner | Decisions | Steering actions | Task assignments | Ops, Sales |

**As-is pain:** Manual copy-paste (~6–8 h/week **self-reported, Pending** log).

---

## 5. References

- [`as-is-to-be.md`](as-is-to-be.md) · [`bpmn.md`](bpmn.md)  
- [`../architecture/workflows.md`](../architecture/workflows.md)


---

# BPMN (Mermaid) — Client Helix Hub Processes

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-003 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

**Tag:** (M) modeled process · (H) discovery narrative · (N) target design

---

## 1. Lead intake (to-be)

```mermaid
flowchart TD
  Start((Lead submits form)) --> Validate[Script: validate email & required fields]
  Validate -->|Invalid| Reject[Log reject + optional auto-reply]
  Reject --> End1((End))
  Validate -->|Valid| Dedupe{Dedupe key exists?}
  Dedupe -->|Yes| Merge[Attach submission note to existing lead]
  Dedupe -->|No| Create[Insert Leads row HUB-LED-*]
  Merge --> Consent[Upsert Consent if marketing opt-in]
  Create --> Consent
  Consent --> Alert[Notify coordinator]
  Alert --> Task[Create Task for assignment]
  Task --> AppSheet[Sales works in AppSheet]
  AppSheet --> Qualify{Qualified?}
  Qualify -->|No| Nurture[Schedule nurture / close lost]
  Qualify -->|Yes| Opp[Create Opportunity]
  Opp --> End2((End))
```

---

## 2. Order import & reconciliation

```mermaid
flowchart TD
  Start((Scheduled trigger)) --> Fetch[UrlFetch or read CSV from Drive]
  Fetch -->|Fail| LogF[Import log FAILED + alert]
  LogF --> End1((End))
  Fetch -->|OK| Parse[Parse rows vs schema version]
  Parse -->|Schema mismatch| LogP[FAILED + exception task]
  LogP --> End1
  Parse -->|OK| Upsert[Upsert Orders / Items]
  Upsert --> Match{Keys match marketing?}
  Match -->|No| Exc[Create Reconciliation exception]
  Match -->|Yes| KPI[Refresh KPI staging]
  Exc --> KPI
  KPI --> LogS[Import log SUCCESS]
  LogS --> End2((End))
```

---

## 3. Production status update (AppSheet)

```mermaid
flowchart TD
  Start((Operator opens app)) --> Filter[Security filter: queue slice]
  Filter --> Select[Select order / job]
  Select --> Edit[Update stage + notes]
  Edit --> Ver{record_version match?}
  Ver -->|No| Conflict[Show conflict - refresh]
  Conflict --> Select
  Ver -->|Yes| Commit[Increment version + timestamp]
  Commit --> Notify{Exception flag?}
  Notify -->|Yes| Task[Create coordinator task]
  Notify -->|No| End((End))
  Task --> End
```

---

## 4. Weekly KPI publish

```mermaid
flowchart TD
  Start((Sunday 23:59 trigger)) --> Pull[Aggregate KPI formulas]
  Pull --> Quota{Within execution quota?}
  Quota -->|No| Resume[Schedule continuation chunk]
  Resume --> Pull
  Quota -->|Yes| Lock[Write Management summary + protect tab]
  Lock --> Sites[Sites embed reflects chart range]
  Sites --> Notify[Email Owner + Finance link]
  Notify --> End((End))
```

---

## 5. Consent check before outbound (subprocess)

```mermaid
flowchart LR
  A[Outbound task requested] --> B{marketing_email TRUE?}
  B -->|No| Block[Block + log reason]
  B -->|Yes| C{withdrawn_at empty?}
  C -->|No| Block
  C -->|Yes| D[Allow human-approved send]
```

---

## 6. Legend

| Symbol | Meaning |
|--------|---------|
| Rounded | Start / End |
| Rectangle | Activity |
| Diamond | Decision |

Cross-walk: [`as-is-to-be.md`](as-is-to-be.md) · [`../architecture/workflows.md`](../architecture/workflows.md).


---

# As-Is / To-Be Process Comparison — Client Helix

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Executive summary

Client Helix runs made-to-order e-commerce on a **WordPress-class** stack with **no CRM**. Operations rely on **decentralized Google Sheets**, email, and ad-platform UIs. The to-be state introduces a **Workspace-first hub** (Option B) that coordinates workflows and reporting while preserving e-commerce as order system of record.

**Unsupported metrics** (reporting hours, lead delay) remain **hypotheses** until measured.

---

## 2. Lead management

| Dimension | As-is | To-be (Option B) |
|-----------|-------|------------------|
| Intake | Web form → legacy Sheet / email | Google Form → Apps Script → `Leads` |
| Ownership | Unclear; multi-day lag (**hypothesis**) | Assigned owner + task with due date |
| Data quality | Duplicate emails, free-text chaos | Normalized email, dedupe keys, validation errors logged |
| Alerting | Manual inbox monitoring | Coordinator alert (design &lt; 2 min) |
| Mobile | Phone browser on Sheet | AppSheet Leads app |
| Consent | Ad-hoc | `Consent` registry before outbound |

**Gap to close:** Discovery workshop (**not completed**) to confirm SLA and assignment rules.

---

## 3. Pipeline & CRM

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Tooling | None — tabs in personal Sheets | Hub `Contacts`, `Organizations`, `Opportunities` |
| Forecast | Owner asks verbally | Pipeline stages in workbook + Sites chart |
| History | Email threads | Activity notes linked to `HUB-*` IDs |

---

## 4. Orders & production

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Order truth | E-commerce admin only | Nightly/hourly import to hub |
| Production board | Whiteboard / separate Sheet | AppSheet Production app |
| Status conflicts | Multiple Sheet versions | Single master + `record_version` |
| Exceptions | Slack/email | `Reconciliation exceptions` + tasks |

---

## 5. Marketing performance

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Spend data | Meta/Google UIs only | CSV/API → hub tables (ADR-HUB-003) |
| Revenue tie-in | Manual VLOOKUP across files | Keyed joins + exception queue |
| Reporting | Agency PDF + manual slides | Sites + locked KPI tab |

---

## 6. Weekly executive reporting

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Effort | ~6–8 h coordinator (**Pending** verification) | Automated roll-up; target &lt; 15 min review |
| Trust | Formula errors in local copies | Protected ranges, Finance-owned definitions |
| BI stack | Ad hoc charts | Sheets + Sites (**no Looker** per ADR-HUB-004) |

---

## 7. Governance & security

| Dimension | As-is | To-be |
|-----------|-------|-------|
| Sharing | Open links reported on pricing | Group-based Drive; no public master |
| Authorization | Hidden rows | AppSheet filters + training (**hidden ≠ secure**) |
| Audit | Minimal | Import logs, version history, admin audit |

---

## 8. Deliberately not changing (baseline)

- E-commerce checkout and payment flows  
- Physical production craftsmanship process  
- Agency creative production (only data handoff standardizes)

---

## 9. References

- [`sipoc.md`](sipoc.md) · [`bpmn.md`](bpmn.md)  
- [`../project-management/scope-baseline.md`](../project-management/scope-baseline.md)


---

# Test Plan — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-VAL-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Levels** | Unit (Script libraries), integration, UAT |

---

## 1. Objectives

Verify hub behavior against [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md) with emphasis on **imports, consent, concurrency, and quotas** (FMEA themes).

**Portfolio note:** This repository does not host Client Helix production Script code; tests below describe **pilot tenant** execution.

---

## 2. Test levels

| Level | Scope | Owner | Tools |
|-------|-------|-------|-------|
| L1 Component | Pure functions: email normalize, dedupe key, schema validate | Delivery | Apps Script QUnit or clasp + local Vitest mirror if extracted |
| L2 Integration | End-to-end import batches, form triggers | IT Admin + Ops | Pilot workbook, sandbox exports |
| L3 Security | Group access, AppSheet filters | IT Admin | Manual + checklist |
| L4 UAT | Business scenarios | Business roles | [`../project-management/uat-plan.md`](../project-management/uat-plan.md) |

---

## 3. L1 test cases (representative)

| TC ID | Function | Input | Expected |
|-------|----------|-------|----------|
| TC-NORM-01 | `normalizeEmail` | ` User@Example.COM ` | `user@example.com` |
| TC-DED-01 | `leadDedupeKey` | same email + campaign | collision detected |
| TC-SCH-01 | `validateOrderRow` | missing `external_order_id` | reject with code |
| TC-CSV-01 | `sanitizeCsvCell` | `=CMD()` prefix | stripped / rejected |
| TC-VER-01 | `checkRecordVersion` | stale version | conflict |

---

## 4. L2 integration scenarios

| TC ID | Scenario | Pass criteria |
|-------|----------|---------------|
| TC-INT-01 | Full order CSV import | Row counts match; log SUCCESS |
| TC-INT-02 | Partial file mid-quota | Continuation run completes; log PARTIAL then SUCCESS |
| TC-INT-03 | Meta CSV schema v2 | FAIL until mapping updated |
| TC-INT-04 | Form flood 50 submits | No Script hard fail; alerts bounded |
| TC-INT-05 | KPI Sunday job | Summary tab values match Finance fixture |

---

## 5. Non-functional tests

| TC ID | NFR | Method |
|-------|-----|--------|
| TC-NFR-Q01 | 6 min execution cap | Import 10k rows chunked | Wall clock via execution log |
| TC-NFR-S01 | No secrets in cells | Scanner script on workbook | Zero matches |
| TC-NFR-P01 | Consent gate | Outreach script on withheld consent | Block + audit row |

---

## 6. Test data

| Dataset | Source | PII |
|---------|--------|-----|
| `orders_sample_v1.csv` | Synthetic generator | None |
| `meta_sample_v1.csv` | Synthetic | None |
| Pilot copy | Client Helix redacted export | Real — pilot only |

---

## 7. Entry / exit (technical)

| Entry | Exit |
|-------|------|
| Schema v1 frozen | L2 pass rate ≥ 95% |
| Script deployed to pilot | All S1 defects closed |
| | UAT entry criteria met |

---

## 8. References

- [`experimental-protocol.md`](experimental-protocol.md)  
- [`../project-management/fmea.md`](../project-management/fmea.md)


---

# Experimental Protocol — Client Helix Hub Pilot Measurement

| Field | Value |
|-------|--------|
| **Document ID** | HUB-VAL-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Aligned with** | Open Science lifecycle — hypotheses before verified results |

---

## 1. Research questions

| ID | Question | Hypothesis (not fact) |
|----|----------|----------------------|
| RQ-01 | Does hub lead routing reduce time-to-first-contact? | Median contact time drops from multi-day to &lt; 4 business hours |
| RQ-02 | Does automated KPI roll-up reduce coordinator effort? | After authorized time study, compare measured baseline hours to post-automation review time (historical draft ~6–8 h is **hypothesis only**) |
| RQ-03 | Do reconciliation exceptions decrease after keyed imports? | Exception rate &lt; 5% of order rows |
| RQ-04 | Does AppSheet reduce concurrent write conflicts vs direct Sheet edits? | Conflict events &lt; 2/week in pilot |

**Baseline measurements for RQ-01 and RQ-02 are Pending** — discovery workshop and time-motion not completed.

---

## 2. Study design

| Element | Design |
|---------|--------|
| Type | Before/after pilot with A/B avoided (ethical/practical) |
| Duration | 8 weeks post go-live minimum |
| Population | Sales (n≈3), Ops coordinators (n≈2) — synthetic team sizes |
| Unit of analysis | Lead events, weekly reporting sessions |
| Confounders | Seasonality, campaign spend spikes, staffing |

---

## 3. Variables

| Variable | Operationalization | Source |
|----------|-------------------|--------|
| Lead response time | `first_contact_at` − `submitted_at` | Leads table |
| Reporting minutes | Self-log + optional screen timelapse | Coordinator diary |
| Import reliability | SUCCESS / total imports | Import logs |
| Adoption | Hub leads / total leads | Hub vs legacy audit |

---

## 4. Protocol steps

1. **Pre-phase (Pending):** Collect 2-week as-is baseline for RQ-01, RQ-02.  
2. **Instrument:** Ensure timestamps immutable via Script on create.  
3. **Pilot week 0:** Training complete; shadow Sheets declared read-only.  
4. **Weeks 1–8:** Weekly metrics pull; no mid-pilot KPI definition changes (change control).  
5. **Analysis:** Median and interquartile range; not mean-only (outlier-sensitive).  
6. **Classification:** Results recorded as **Tested** only if protocol followed; else **Pending**.

---

## 5. Stopping rules

| Condition | Action |
|-----------|--------|
| S1 privacy incident | Halt outreach automation; root-cause |
| Import failure &gt; 50% for 3 days | Pause go-live expansion |
| Sales abandons AppSheet (&lt; 50% hub leads week 4) | UX remediation sprint |

---

## 6. Limitations

- No randomized control — causal claims weak.  
- Self-reported time has bias.  
- Portfolio repository will not contain Client Helix production metrics.

---

## 7. Outputs

| Output | Location |
|--------|----------|
| Pilot results memo | Client Helix Drive + update [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |
| Evidence register updates | [`../results/evidence.json`](../results/evidence.json) — careful classification |

---

## 8. References

- [`test-plan.md`](test-plan.md) · [`../project-management/change-adoption.md`](../project-management/change-adoption.md)


---

# Acceptance Matrix — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-RES-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Purpose

Map **requirements** to **acceptance tests** and **sign-off status** for go-live. Default status is **Pending** until Client Helix pilot executes UAT.

---

## 2. Matrix

| Req ID | Requirement (short) | UAT / test ID | Acceptance criterion | Sign-off role | Status |
|--------|---------------------|---------------|----------------------|---------------|--------|
| REQ-HUB-001 | Master workbook schema | UAT-DM-01 | All v1 tabs present | Ops Lead | Pending |
| REQ-HUB-002 | Hub-native IDs | UAT-DM-02 | Prefix pattern enforced | Ops Lead | Pending |
| REQ-HUB-003 | Order import (non-SoR) | UAT-INT-01 | Matches sample export | Finance | Pending |
| REQ-HUB-004 | Form → Leads | UAT-CRM-01 | Row + task | Sales | Pending |
| REQ-HUB-005 | Lead alert SLA | UAT-CRM-02 | Measured vs design target | Ops Lead | Pending |
| REQ-HUB-006 | AppSheet role filters | UAT-SEC-03 | No cross-role leakage | IT Admin | Pending |
| REQ-HUB-007 | Production app | UAT-OPS-01 | Stage transitions logged | Ops Lead | Pending |
| REQ-HUB-008 | Fulfillment linkage | UAT-OPS-02 | Order join intact | Ops Lead | Pending |
| REQ-HUB-009 | Meta CSV import | UAT-MKT-01 | Validated load | Marketing agency | Pending |
| REQ-HUB-010 | Weekly KPI lock | UAT-RPT-01 | Finance formula match | Finance | Pending |
| REQ-HUB-011 | Sites portal | UAT-RPT-02 | Exec read-only path | Owner | Pending |
| REQ-HUB-012 | Reconciliation queue | UAT-FIN-01 | Exception → task | Finance | Pending |
| REQ-HUB-013 | Consent registry | UAT-PRI-01 | Block without consent | Owner | Pending |
| REQ-HUB-014 | Import logs | UAT-INT-02 | FAIL visible | Ops Lead | Pending |
| REQ-HUB-015 | record_version | UAT-DM-03 | Conflict handling | Ops Lead | Pending |
| NFR-HUB-001 | Least privilege groups | UAT-SEC-01 | Denied access | IT Admin | Pending |
| NFR-HUB-002 | No secrets in cells | TC-NFR-S01 | Scanner clean | IT Admin | Pending |
| NFR-HUB-003 | Quota-safe imports | TC-NFR-Q01 | Chunked complete | IT Admin | Pending |
| NFR-HUB-004 | GDPR readiness | DPIA-01 | DPIA signed | Owner | Pending |
| NFR-HUB-005 | Hidden ≠ auth | UAT-SEC-04 | Training + groups | IT Admin | Pending |

---

## 3. Gate summary

| Gate | Must-pass count | Current pass | Ready? |
|------|-----------------|--------------|--------|
| G2 Reporting | REQ 009–011, 014 | 0 | **No** |
| G3 CRM | REQ 004–008, 013 | 0 | **No** |
| G4 Go-live | All M requirements | 0 | **No** |

---

## 4. Exclusions (accepted at baseline)

| EX ID | Exclusion | Accepted by |
|-------|-----------|-------------|
| EX-HUB-001 | Looker Studio | Owner (ADR-HUB-004) |
| EX-HUB-002 | BigQuery | Owner (ADR-HUB-001) |
| EX-HUB-003 | Cloud Run | Owner |
| EX-HUB-004 | Standalone CRM | Owner |
| EX-HUB-005 | Paid iPaaS | Owner |
| EX-HUB-006 | E-commerce replacement | Owner |

---

## 5. References

- [`../project-management/uat-plan.md`](../project-management/uat-plan.md)  
- [`../project-management/requirements-traceability.md`](../project-management/requirements-traceability.md)  
- [`results-and-limitations.md`](results-and-limitations.md)


---

# Eight Capability Areas — Client Helix Digital Business Operations Hub

**Purpose:** Translate discovery themes into implementable work packages without implying each capability is already built or deployed.  
**Evidence map:** `EVID-HUB-001` through `EVID-HUB-012` in [`../results/evidence.json`](../results/evidence.json).

---

## 1 — Organized Workspace

**Intent:** Replace ad-hoc file sprawl with a durable folder taxonomy, shared drives, naming conventions, and Workspace Admin audit visibility.

| Element | Design note |
|---------|-------------|
| Drive structure | `Hub/00_Governance`, `01_Imports`, `02_Exports`, `03_Agency`, `04_Archive` |
| Access model | Groups: `hub-admin`, `hub-ops`, `hub-sales`, `hub-marketing`, `hub-exec-readonly` |
| Change control | Version history + protected ranges on master workbooks |

**Depends on:** `EVID-HUB-001`, `EVID-HUB-007`.

---

## 2 — CRM / B2B opportunity management

**Intent:** CRM-lite in governed Sheets and AppSheet — **no standalone CRM SaaS** in baseline (ADR-HUB-001).

| Element | Design note |
|---------|-------------|
| Core tables | `Contacts`, `Leads`, `Opportunities`, stage definitions |
| Dedup keys | Email + normalized company name; manual merge queue for exceptions |
| B2B | Quote requests and wholesale pipeline distinct from retail order rows |

**Depends on:** `EVID-HUB-004`, `EVID-HUB-008`.

---

## 3 — Made-to-order tracking

**Intent:** Link e-commerce line items to production tasks and shipment milestones for configurable products.

| Element | Design note |
|---------|-------------|
| Status model | Order line → production job → QC → ship → delivered |
| SoR boundary | Paid amounts and SKUs from store import; hub never invents revenue |
| Field UI | AppSheet slices for shop floor / fulfillment updates |

**Depends on:** `EVID-HUB-006`, `EVID-HUB-008`.

---

## 4 — Customer journeys

**Intent:** Align reporting to a shared lifecycle language across marketing and operations.

**Stages:** Acquisition → Website Visit → Purchase → Production → Delivery → Repeat Purchase.

| Element | Design note |
|---------|-------------|
| Funnel metrics | Session and campaign metrics from GA4/ads — **indicative** |
| Revenue metrics | Order-based KPIs from store (`EVID-HUB-011`) |
| Repeat purchase | Cohort flags on `Contacts` tied to order history imports |

**Depends on:** `EVID-HUB-005`, `EVID-HUB-011`.

---

## 5 — Data quality & reconciliation

**Intent:** Make imports idempotent, logged, and exception-driven instead of silent overwrite.

| Element | Design note |
|---------|-------------|
| `Import logs` | Run id, source, row counts, errors, duration |
| Validation | Apps Script schema checks before append |
| Exceptions | Human queue for header/line mismatch, unknown SKUs, duplicate leads |

**Depends on:** `EVID-HUB-007`, `EVID-HUB-008`.

---

## 6 — Marketing agency collaboration

**Intent:** Give agency partners controlled artifacts without granting admin on financial masters.

| Element | Design note |
|---------|-------------|
| Briefing | Docs templates + weekly narrative tab |
| Exports | Read-only views or sanitized CSV drops in `03_Agency` |
| Performance | Imported spend and campaign tables; ROAS uses hub KPI definitions |

**Depends on:** `EVID-HUB-009`, `EVID-HUB-011`.

---

## 7 — Governance & GDPR

**Intent:** Privacy-by-design placeholders for consent, suppression, and role separation — **not** a executed DPIA in this repo.

| Element | Design note |
|---------|-------------|
| `Consent records` | Purpose, lawful basis field placeholders for legal review |
| Suppression | Marketing sends respect opt-out flags |
| Retention | Policy requires Client Helix legal sign-off before production |

**Depends on:** `EVID-HUB-007` (admin audit), engagement legal review (Pending).

---

## 8 — Governed AI-assisted work

**Intent:** Optional acceleration for internal drafts — never autonomous financial or customer mutations.

| Element | Design note |
|---------|-------------|
| Use cases | Meeting summaries, SOP search, draft emails from approved rows |
| Controls | Human review, no training on customer data claims per Google enterprise terms |
| Prohibited | Auto-send to customers, auto-update paid order totals |

**Depends on:** `EVID-HUB-012`.

---

## Cross-capability sequencing (recommended)

1. Workspace organization + import logging (1, 5)  
2. Store order import + order SoR rules (3, 5, 8)  
3. CRM-lite leads and opportunities (2, 4)  
4. Sheets dashboards + Sites portal (4, 6, 9)  
5. Production AppSheet (3)  
6. GDPR hardening and AI guardrails (7, 8)