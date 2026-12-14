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