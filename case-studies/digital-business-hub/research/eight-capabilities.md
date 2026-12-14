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