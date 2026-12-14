# Digital Business Operations Hub — Executive Presentation



---

# Slide 1 — Digital Business Operations Hub

**Client Helix** · Anonymized European made-to-order e-commerce

- Centralize leads, orders, production, marketing, and weekly reporting in **Google Workspace**
- **Simplified architecture** (authoritative): Sheets + Apps Script + AppSheet + Sites
- Preserve **store** as order system of record
- Phase 10 solution design — **not** a claim of live production deployment

**Not claimed:** measured ROI, verified hours saved, WooCommerce production confirmation


---

# Slide 2 — The problem (qualitative)

Operations outgrew ad-hoc tooling:

- **Many spreadsheets** with conflicting SKUs and customer keys *(formal inventory Pending)*
- **Manual weekly packs** assembled from exports *(time study Pending)*
- **Slow lead handoff** from web inquiries *(timestamp audit Pending)*
- **Broad sharing** on sensitive pricing tabs

These are **discovery themes** — not portfolio-measured KPIs (EVID-HUB-001).


---

# Slide 3 — Journey

```mermaid
flowchart LR
  D[Discovery Oct 2026] --> P[Two proposal strands]
  P --> S[Simplified selected]
  S --> PH[Phased rollout 0-4]
  PH --> PIL[Pilot and measure]
```

| Stage | Output |
|-------|--------|
| Discovery | Pain themes + SoR map |
| Design | Simplified vs **Premium** (BQ/Looker historical only) |
| Build | Governed workbook + automation |
| Pilot | Logs-based acceptance — **client tenant** |


---

# Slide 4 — Workspace architecture (baseline)

**No Looker · No BigQuery · No Cloud Run** in Phase 10 baseline

```mermaid
flowchart TB
  subgraph ext [External]
    STORE[E-commerce store]
    ADS[Meta and Google Ads]
  end
  subgraph ws [Workspace hub]
    FORMS[Forms]
    SCRIPT[Apps Script]
    SHEETS[Sheets master]
    APP[AppSheet]
    SITES[Sites]
  end
  STORE --> SCRIPT
  ADS --> SCRIPT
  FORMS --> SCRIPT --> SHEETS
  SHEETS --> APP
  SHEETS --> SITES
```

Layers A–E: experience → orchestration → consolidation → collaboration → identity (see `architecture/overview.md`).


---

# Slide 5 — Systems of record

| Domain | Authority | Hub role |
|--------|-----------|----------|
| Paid orders, refunds | **E-commerce store** | Import + reconcile only |
| Pipeline, tasks | Governed **Sheets** | CRM-lite |
| Production status | Sheets + **AppSheet** | Operational updates |
| Ad metrics | Ad platforms | CSV/API import |
| Consent | **Consent records** tab | Marketing gate |

WooCommerce REST is a **plausible** connector — production stack **not verified** (ADR-HUB-002).


---

# Slide 6 — Eight capabilities

1. Lead capture and qualification  
2. Duplicate contact resolution  
3. Opportunity assignment and follow-up  
4. Order ingestion from store  
5. Production and fulfillment updates  
6. Post-purchase communication (transactional vs marketing)  
7. Weekly reporting pack — **Sheets BI**  
8. Marketing data reconciliation  

Engineering detail: `implementation/playbook/` chapters 1–8.


---

# Slide 7 — Phases 0–4

| Phase | Focus |
|-------|--------|
| **0** | Groups, Drive taxonomy, workbook skeleton, KPI dictionary |
| **1** | Forms + lead Script + core tables |
| **2** | Store + Meta imports, exception queue |
| **3** | AppSheet apps, Sites portal, weekly automation |
| **4** | Consent hardening, training, pilot retrospective |

Illustrative schedule in `documents/09-project-management-plan.md` — not a contractual date commitment.


---

# Slide 8 — Governance

- Workspace groups: `hub-admin`, `hub-sales`, `hub-marketing`, `hub-ops`, `hub-finance`, `hub-exec-readonly`
- Protected ranges for margin and unit cost
- `Import logs` for every Script job
- `Reconciliation exceptions` with severity and owner
- Consent purposes separated from transactional store email
- 2SV and Drive audit for sensitive folders

AppSheet filters supplement — do not replace — Drive ACLs.


---

# Slide 9 — Marketing reconciliation

**Day one:** Meta **CSV fallback** (ADR-HUB-003)  
**Later:** Marketing API if ownership and tokens sustainable

Daily job (capability 8):

- Align spend imports with platform totals  
- Compare GA4 revenue to orders — **informational**  
- Hub ROAS with formula guards (no bogus conversion sums)  
- Open exceptions for marketing lead review  

Attribution is **indicative** — not audited financial truth.


---

# Slide 10 — Executive BI (Sheets + Sites)

**ADR-HUB-004:** Looker Studio excluded from baseline

| Surface | Content |
|---------|---------|
| `Management_Summary` | Revenue, funnel, exception counts — charts in Sheets |
| `Marketing_Weekly` | Spend vs plan, campaign table |
| **Google Sites** | Internal portal embedding charts + SOP links |

`KPI definitions` tab = versioned semantic layer (`kpi-formulas.md`).

Mobile exec experience is weaker than dedicated BI — acceptable for **weekly** cadence design target.


---

# Slide 11 — Risks and honest limits

- Sheets scale ceiling — archival policy required  
- AppSheet ≠ row-level database security  
- Script 6-minute execution — batch and checkpoint  
- Premium **BigQuery + Looker** path deferred — not forbidden forever  
- No measured savings or lead SLA in public portfolio  
- Pilot must produce logs before operational claims  

Unified register: `documents/11-risk-security-compliance-assessment.md`.


---

# Slide 12 — Next steps

**Decision asks (Client Helix leadership):**

1. Approve **Simplified** baseline and Phase 0–1 funding  
2. Name hub admin, finance KPI owner, sales coordinator  
3. Confirm store integration path (REST vs CSV) — WooCommerce TBD  
4. Verify AppSheet licensing before Phase 3  
5. Define pilot success as **process evidence** (import success, exception aging) — not revenue promises  

**Deliverables ready:** architecture package, 14-document library, playbook, this deck.

Follow-up: bounded pilot → retrospective → expand / wait / revisit Premium only if scale demands.