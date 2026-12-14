# Operational Workflows — Client Helix Hub

Each workflow lists **triggers**, **conditions**, **responsibilities (RACI)**, **outputs**, **retries**, **failure handling**, and **manual fallback**. Transactional customer communication is separated from marketing outreach; consent purposes are enforced via `Consent records`.

**Orchestration:** Apps Script (primary), AppSheet actions (field triggers), Forms (intake).

---

## 1. Lead capture and qualification

| Step | Detail |
|------|--------|
| **Trigger** | Google Form submit (`onFormSubmit`) or webhook to Script (future) |
| **Conditions** | Valid email OR phone; honeypot field empty |
| **Process** | Normalize → create/update `Contacts` → insert `Leads` (`status=new`) → compute `qualification_score` from rubric (budget, timeline, product interest) |
| **Responsible** | **R:** Script automation · **A:** Sales coordinator · **C:** Marketing (form copy) · **I:** Leadership |
| **Outputs** | `Leads` row, optional `Tasks` (“First touch in 4h”), email alert to on-duty sales |
| **Retries** | 3× on transient MailApp/Drive errors; backoff 30s |
| **Failure** | Log `Import logs` failed; append row to `Leads_Staging` for manual copy |
| **Manual fallback** | Coordinator enters lead directly in AppSheet Lead app |

**Design target:** Alert within 2 minutes of submit (Pending pilot measurement — EVID-HUB-002).

---

## 2. Duplicate contact resolution

| Step | Detail |
|------|--------|
| **Trigger** | Nightly job + post-import from store customers |
| **Conditions** | Matching `dedup_hash` or fuzzy name+email |
| **Process** | Auto-merge only if `store_customer_id` exact match; else create `Reconciliation exceptions` (`duplicate_contact`) |
| **Responsible** | **R:** Script auto-merge rules · **A:** Sales lead · resolves exceptions |
| **Outputs** | Survivor `Contacts.record_id`, merged audit in exception notes |
| **Retries** | Single pass; large batches chunked by 500 rows |
| **Failure** | Skip batch with checkpoint; alert admin |
| **Manual fallback** | AppSheet “Merge contacts” SOP (admin-only) |

---

## 3. Opportunity assignment and follow-up

| Step | Detail |
|------|--------|
| **Trigger** | Lead `status=qualified` OR manual create |
| **Conditions** | Open lead without `duplicate_of`; consent allows sales outreach |
| **Process** | Create `Opportunities` (`stage=discovery`), assign `owner_email` via round-robin table, create `Tasks` with due dates per stage SLA |
| **Responsible** | **R:** Account owner · **A:** Sales lead |
| **Outputs** | Pipeline row; weekly pipeline view tab |
| **Retries** | N/A (user-driven updates) |
| **Failure** | If assignee invalid email, route to coordinator queue |
| **Manual fallback** | Direct Sheet edit (admin) |

**Marketing vs transactional:** Assignment emails are **transactional/service** (`legitimate_interest` / pre-contract) — not promotional newsletters.

---

## 4. Order ingestion

| Step | Detail |
|------|--------|
| **Trigger** | Hourly time-driven + Drive file detector for CSV |
| **Conditions** | New/changed `store_order_id` since checkpoint |
| **Process** | Parse → upsert `Orders` + `Order items` → link `contact_id` via `store_customer_id` → initialize `Production status=queued` |
| **Responsible** | **R:** Script · **A:** Ops manager · **C:** Finance |
| **Outputs** | Updated orders; `Import logs` success/partial |
| **Retries** | Per-page 3× for REST; resume checkpoint |
| **Failure** | `partial` import; never delete orders on failed run |
| **Manual fallback** | Finance drops CSV; ops verifies counts in store admin |

---

## 5. Production and delivery updates

| Step | Detail |
|------|--------|
| **Trigger** | AppSheet edit on `Production status` / `Fulfillment` |
| **Conditions** | User in `hub-ops`; order not `cancelled` |
| **Process** | Validate state machine → stamp `updated_at` → optional Slack/email stub (if Client Helix enables Chat webhook — Pending) |
| **Responsible** | **R:** Shop floor via AppSheet · **A:** Production lead |
| **Outputs** | Status timeline (optional history tab append-only) |
| **Retries** | AppSheet sync retry (platform) |
| **Failure** | User sees conflict message if `updated_at` stale |
| **Manual fallback** | Whiteboard + end-of-day batch Sheet update (discouraged) |

---

## 6. Post-purchase communication

| Step | Detail |
|------|--------|
| **Trigger** | Order import detects `payment_status=paid` OR production `ready` |
| **Conditions** | **Transactional:** always allowed for order/f shipment notices. **Marketing:** requires `Consent records` purpose `marketing_email` = granted |
| **Process** | Store sends order confirmation (SoR). Hub may trigger **ops** emails (production delay) via Script only if template classified transactional |
| **Responsible** | **R:** Store plugin · **A:** CS lead · Hub only for ops templates |
| **Outputs** | Email log tab (message type, order id, timestamp) |
| **Retries** | MailApp quotas — batch |
| **Failure** | Task for CS to call customer |
| **Manual fallback** | Phone outreach |

**Separation:** Promotional campaigns stay in ESP/Meta — not bulk MailApp from Script.

---

## 7. Weekly reporting pack

| Step | Detail |
|------|--------|
| **Trigger** | Sunday 23:59 Europe/Berlin (configurable) time-driven |
| **Conditions** | Prior week imports `success` or `partial` with documented gaps |
| **Process** | Refresh pivot ranges → snapshot values to `Management_Summary_Weekly` (paste values) → generate PDF to Drive → email link to `hub-exec-readonly` |
| **Responsible** | **R:** Script · **A:** Finance reviewer · **C:** Marketing |
| **Outputs** | PDF + email; Sites page unchanged (embeds live charts) |
| **Retries** | 1 retry on timeout; split heavy aggregates to preceding Saturday job |
| **Failure** | Email “degraded report” with exception counts |
| **Manual fallback** | Finance exports CSV tabs |

**BI note:** Sheets-native dashboards per ADR-HUB-004 (no Looker).

---

## 8. Marketing data reconciliation

| Step | Detail |
|------|--------|
| **Trigger** | Daily 06:00 after ad imports |
| **Conditions** | Spend rows present for prior day |
| **Process** | Compare platform spend sums · compare GA4 revenue to orders (informational) · compute hub ROAS · flag if Meta+Google conversion **counts** were accidentally summed in dashboard (formula guard) |
| **Responsible** | **R:** Script · **A:** Marketing lead |
| **Outputs** | `Reconciliation exceptions` + comment on `Marketing_Weekly` |
| **Retries** | Standard |
| **Failure** | Skip GA4 API slice; continue with CSV-only |
| **Manual fallback** | Marketing pastes exports; stewards update `Campaign performance` |

---

## 9. Exception management

| Step | Detail |
|------|--------|
| **Trigger** | Any workflow creates `Reconciliation exceptions` |
| **Conditions** | `status=open` |
| **Process** | Daily digest email grouped by `severity` · auto-create `Tasks` for `high` |
| **Responsible** | **R:** Assignee · **A:** Hub admin |
| **Outputs** | Resolved/waived with reason code |
| **Retries** | N/A |
| **Failure** | Escalate to executive if >5 high open >48h |
| **Manual fallback** | Weekly standup triage |

---

## 10. Consent withdrawal and suppression

| Step | Detail |
|------|--------|
| **Trigger** | Form preference center, manual AppSheet entry, or store webhook (if enabled) |
| **Conditions** | `purpose` in marketing set |
| **Process** | Insert `Consent records` (`status=withdrawn`) → set `Contacts.marketing_opt_in=FALSE` → append email to `Suppression_List` named range → export for ESP audience exclusion (manual file until API) |
| **Responsible** | **R:** Marketing ops · **A:** DPO delegate |
| **Outputs** | Audit row; suppression export |
| **Retries** | 3× on Drive write |
| **Failure** | **Stop** marketing sends from hub immediately; manual ESP update |
| **Manual fallback** | Email request ticket |

**Purpose separation:** Withdrawing `marketing_email` does not block `transactional` shipment emails from store.

---

## Workflow dependency diagram

```mermaid
flowchart LR
  subgraph intake [Intake]
    F[Forms]
    STO[Store import]
  end
  subgraph core [Hub core]
    C[Contacts]
    L[Leads]
    O[Orders]
    P[Production]
  end
  subgraph govern [Governance]
    IMP[Import logs]
    REC[Reconciliation]
    CON[Consent]
  end
  F --> L --> C
  STO --> O --> P
  STO --> REC
  L --> REC
  O --> CON
```

---

## Related

- [`integrations.md`](integrations.md)  
- [`sites-and-appsheet.md`](sites-and-appsheet.md)  
- [`data-model.md`](data-model.md)