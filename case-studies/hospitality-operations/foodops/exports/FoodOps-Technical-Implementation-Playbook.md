# FoodOps Technical Implementation Playbook



---

# Chapter 1: Fundamental decisions & ownership

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Establish ownership boundaries between FoodOps, PMS, POS and accounting systems of record for an anonymized hospitality property.

## Requirements
- FoodOps owns F&B master data, procurement, inventory ledger, theoretical consumption, breakfast suggestions, supplier invoice staging.
- PMS remains authoritative for reservations and cover aggregates.
- POS remains authoritative for sold items; FoodOps maps recipes only.
- Accounting remains authoritative for payment; FoodOps never executes bank payment.

## Dependencies
- Property identity PROP-EU-001 (synthetic)
- Role simulation enum in reference app
- Proposed Microsoft Entra/Dataverse security (Pending production)

## Detailed implementation procedure
1. Document system-of-record matrix for each entity class.
2. Register export/license gates before any tenant copy of proprietary schema.
3. Implement command-level role checks (not UI hiding alone).
4. Publish simulation banners on every workbench surface.

## Data contracts
- Entity ownership table: Product/Supplier/PO/GR/InvoiceMatch → FoodOps; Reservation → PMS; SaleEvent → POS; GL payment → Accounting.
- Correlation ID required on every inventory movement.

## Business rules
- No silent overwrite of POS or PMS source totals.
- Deactivate master data rather than hard-delete when history exists.
- Cross-property access denied in simulation.

## Workflow diagram
```mermaid
flowchart LR
  pms[PMS] --> covers[CoverAggregates]
  pos[POS] --> sales[SaleEvents]
  food[FoodOps] --> ledger[InventoryLedger]
  acct[Accounting] --> pay[Payments]
```

## Failure modes
- Misassigned ownership → duplicate postings across systems.
- Missing license gate → blocked ALM promotion (production).

## Verification procedures
- Review ownership matrix in architecture/overview.md.
- T10 cross-property denial.

## Acceptance criteria
- Ownership matrix published and reviewed.
- Reference role checks enforced on commands.

## Production-only dependencies
- Entra ID app registration
- Dataverse security roles
- DLP / export approval

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 2: Discovery & Lean DMAIC

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Capture how operational immersion and DMAIC structure the FoodOps problem without fabricating measured savings.

## Requirements
- Preserve firsthand immersion vs owner-reported vs proposed design classes.
- SIPOC for purchasing, receiving, POS consumption, breakfast, waste, counts, exceptions.
- Voice-of-customer themes limited to anonymized qualitative notes.

## Dependencies
- SRC-FOPS-004 qualitative discovery notes (sanitized)
- Existing hospitality case study context

## Detailed implementation procedure
1. Define: charter problem statement and in/out scope.
2. Measure: fixture baselines and exception counts in synthetic scenarios only.
3. Analyze: FMEA for partial receipt, unmapped POS, bad attachments.
4. Improve: domain invariants + operable modules.
5. Control: Vitest, Playwright, evidence register.

## Data contracts
- Evidence category vocabulary: Directly Observed / Proposed / Implemented / Tested.
- No ROI numeric claim without Gate 5–6 measurement.

## Business rules
- Do not elevate design proposals to Directly Observed.
- Separate AS-IS qualitative narrative from TO-BE reference behavior.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter2Input] --> b[Chapter2Process]
  b --> c[Chapter2Output]
```

## Failure modes
- Conflating forecast covers with served covers in KPI claims.
- Treating scenario buttons as UAT evidence for module acceptance.

## Verification procedures
- phase71-gap-analysis.md and evidence.json categories.
- DMAIC roadmap file consistency.

## Acceptance criteria
- DMAIC artifacts exist with prospective/retrospective labels.
- SIPOC and FMEA present.

## Production-only dependencies
- On-property time studies
- Approved VoC survey instruments

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 3: Microsoft environments & ALM

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Describe the proposed Dev/Test/Prod ALM path for a future Microsoft implementation without claiming tenant existence.

## Requirements
- Solution layering strategy (unmanaged Dev → managed Test/Prod).
- Environment variables for connector endpoints stored outside git.
- ALM pipeline gates tied to pilot gates 0–6.

## Dependencies
- Power Platform pipelines (proposed)
- Azure DevOps or GitHub Actions for solution import (proposed)

## Detailed implementation procedure
1. Create Dev environment with synthetic publisher prefix.
2. Build unmanaged solution containing tables/apps/flows.
3. Export managed to Test; run UAT gates.
4. Promote to Prod only after Gate 6 go/no-go.

## Data contracts
- Solution unique name: openscienceai_foodops (proposed).
- Connection references parameterized; no secrets in repo.

## Business rules
- Local React reference is NOT a substitute for Dataverse ALM.
- No production connector credentials in portfolio.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter3Input] --> b[Chapter3Process]
  b --> c[Chapter3Output]
```

## Failure modes
- Unmanaged solution in Prod → drift.
- Hard-coded org URLs in flows.

## Verification procedures
- implementation/microsoft-mapping.md reviewed as Proposed only.

## Acceptance criteria
- ALM narrative published; production status remains Pending.

## Production-only dependencies
- Actual Power Platform tenant
- Pipeline service principal
- Environment DLP policies

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 4: Dataverse data model

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Map the local FoodOps typed model to a proposed Dataverse schema for transactional F&B operations.

## Requirements
- Tables for Product, Supplier, SupplierProduct, PO, POLine, GoodsReceipt, Movement, Exception, Invoice.
- Alternate keys for external POS/PMS ids.
- Integer currency minor units and quantity micro-units.

## Dependencies
- Local types.ts as semantic reference
- Dataverse plug-in / Custom API for atomic posts (proposed)

## Detailed implementation procedure
1. Model 1:1 logical entities from domain/types.ts.
2. Define relationships: PO 1-N Line; GR N-1 PO; Movement N-1 Location/Product.
3. Add status choice columns matching PurchaseOrderStatus and ExceptionState.
4. Index idempotencyKey as alternate key.

## Data contracts
- quantityBaseMicro: Int64
- netPriceMinor: Int32
- businessDate: DateOnly
- occurredAtUtc: DateTime

## Business rules
- Append-only movements; compensating entries for corrections.
- RecipeVersion retained on PosSaleEvent.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter4Input] --> b[Chapter4Process]
  b --> c[Chapter4Output]
```

## Failure modes
- Floating money fields → rounding disputes.
- Missing alternate key → duplicate integration apply.

## Verification procedures
- data/data-dictionary.md
- seedState fixtures compile.

## Acceptance criteria
- Dictionary covers required entities; local types compile.

## Production-only dependencies
- Dataverse table creation
- Plug-in registration for transactions

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 5: Transactional operations

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Specify the command boundary for atomic inventory and document operations in the reference and proposed Dataverse target.

## Requirements
- Validate role, property, quantities, units, idempotency before mutate.
- Commit all related movements/exceptions or none.
- Separate outbox notifications from committed stock.

## Dependencies
- commands.ts
- validation.ts
- idempotencyRecords

## Detailed implementation procedure
1. Begin command; validate inputs.
2. Stage pending movements/exceptions in memory.
3. On injected failure before commit → throw; no array push.
4. On success push + remember idempotency fingerprint.
5. Enqueue outbox after commit when needed.

## Data contracts
- Idempotency: same key+hash → replay; same key+different hash → reject.
- failAfterLineIndex supported only in reference for T03.

## Business rules
- Notification failure must not roll back stock.
- Over-receive blocked unless explicitly authorized.

## Workflow diagram
```mermaid
flowchart TD
  cmd[Command] --> val[Validate]
  val -->|ok| stage[Stage]
  stage --> commit[AtomicCommit]
  stage -->|fail| roll[Rollback]
  commit --> out[Outbox]
```

## Failure modes
- Partial GR lines posted
- Transfer without paired in/out
- Key reuse with different payload

## Verification procedures
- T01–T03, T07, T12
- invariants.test.ts

## Acceptance criteria
- All atomicity tests green; rollback audit recorded.

## Production-only dependencies
- ExecuteTransaction or synchronous Custom API
- Outbox processor with retry policy

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 6: Power Apps UX

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Map reference workbench modules F01–F14 to proposed Canvas/Model-driven Power Apps surfaces.

## Requirements
- Today/Receive/Count/Waste/Transfer/My Exceptions mobile Canvas apps (proposed).
- Model-driven forms for master data and finance review.
- Keyboard-accessible forms; empty/error states.

## Dependencies
- Local FoodOpsWorkbench as UX prototype
- Dataverse tables from ch.4

## Detailed implementation procedure
1. Prototype interactions in React reference first.
2. Translate each module to Canvas screens with same field set.
3. Bind to Custom API actions for posts.
4. Keep simulation labels until Prod Gate 6.

## Data contracts
- Screen field → Dataverse column map in microsoft-mapping.md.
- Offline draft for counts maps to local draft status then sync.

## Business rules
- Hidden buttons ≠ authorization.
- Scenario runner is educational only in reference.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter6Input] --> b[Chapter6Process]
  b --> c[Chapter6Output]
```

## Failure modes
- Posting from Canvas without Custom API atomicity.

## Verification procedures
- Manual UI walkthrough F01–F14
- Playwright form workflows

## Acceptance criteria
- Each module operable without scenario buttons.

## Production-only dependencies
- Canvas app publish
- Offline profile configuration

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 7: POS integration

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Define synthetic POS event handling: book, cancel, map recipes, quarantine unmapped items.

## Requirements
- Idempotent externalId apply.
- Effective-dated PosRecipeMapping.
- Cancellation compensates theoretical consumption without deleting history.
- Unmapped items quarantine + UNMAPPED_POS exception.

## Dependencies
- applyPosSale
- synthetic POS adapter
- recipe versions

## Detailed implementation procedure
1. Receive item_booked event.
2. Resolve mapping for businessDate.
3. If missing → quarantine; stop.
4. Apply consumption movements; store recipeVersionIdApplied.
5. On cancel → locate original; reverse open theoretical entries.

## Data contracts
- Event: {externalId, posItemId, outletId, quantity, cancelled?, cancelsExternalId?}
- Outlet must match on cancel.

## Business rules
- Never equate theoretical use to physical count.
- Preserve original recipe version on past sales (T06).

## Workflow diagram
```mermaid
sequenceDiagram
  POS->>FoodOps: item_booked
  FoodOps->>FoodOps: map recipe
  alt unmapped
    FoodOps->>FoodOps: quarantine
  else mapped
    FoodOps->>FoodOps: consume
  end
```

## Failure modes
- Duplicate externalId silent double consume (prevented).
- Cancel without original → quarantine.

## Verification procedures
- T04 T05 T06

## Acceptance criteria
- Cancel net zero theoretical impact; unmapped quarantined.

## Production-only dependencies
- Vendor webhook signature validation
- Rate limits
- Shift close reconciliation API

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 8: PMS breakfast feeds

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Ingest read-only breakfast cover aggregates without guest PII.

## Requirements
- Property/date/service/adult/child covers only.
- Compare aggregate to official-report equivalent when available.
- No guest names, rooms, or identity documents.

## Dependencies
- createSyntheticPmsAdapter
- forecastBreakfast

## Detailed implementation procedure
1. Fetch aggregate for service date.
2. Optionally compare to report fixture; record mismatch exception if diverge.
3. Pass covers into forecast; do not post stock.

## Data contracts
- BreakfastCoverAggregate schema
- source: pms_aggregate | official_report_equivalent

## Business rules
- Forecast covers are not served covers for KPI purposes.
- Children weighted at 0.5 adult-equivalent in reference formula (documented).

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter8Input] --> b[Chapter8Process]
  b --> c[Chapter8Output]
```

## Failure modes
- Using forecast as served in cost/cover KPI (corrected to unavailable).

## Verification procedures
- T11
- analytics breakfast_cost_per_cover unavailable

## Acceptance criteria
- Forecast does not mutate movements; KPI honesty documented.

## Production-only dependencies
- PMS vendor API contract
- Report equivalence sign-off

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 9: Procurement & receiving

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate multi-line POs with supplier selection, MOQ/pack rules, cumulative partial receipts.

## Requirements
- Draft→submit→approve/reject→simulate send.
- Multi-line PO UI with supplier filter.
- Cumulative outstanding; unauthorized over-receive rejected.
- Receipt shortfall opens RECEIPT_QTY_MISMATCH.

## Dependencies
- createPurchaseOrder
- postGoodsReceipt
- outstandingPacks

## Detailed implementation procedure
1. Select supplier and add lines.
2. Submit; manager approve; simulate send.
3. Receive accepted/rejected per line against outstanding.
4. Repeat partials until closed.

## Data contracts
- PO line: productId, supplierProductId, quantityPacks, unitPriceMinor, currency
- GR line: acceptedPacks, rejectedPacks, purchaseOrderLineId

## Business rules
- Human approval required before send.
- No real supplier email/API in reference.

## Workflow diagram
```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted
  submitted --> approved
  submitted --> rejected
  approved --> sent_simulated
  sent_simulated --> partially_received
  partially_received --> closed
```

## Failure modes
- Over-receive
- Receive on draft PO
- T03 mid-line failure

## Verification procedures
- T01 T03
- Playwright procurement/receiving

## Acceptance criteria
- Partial receive updates stock by accepted only; exception owned.

## Production-only dependencies
- Supplier EDI/email connector
- Approval thresholds

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 10: Supplier invoices & 3-way match

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Stage supplier documents, edit extracted fields, match PO↔receipt↔invoice, block finance approval on unresolved issues.

## Requirements
- Select specific PO and GR (not first-only).
- Editable qty/price/tax/description.
- Duplicate documentHash → exception.
- Attachment failure quarantines (T09).
- No bank payment.

## Dependencies
- threeWayMatchInvoice
- ingestSupplierDocument
- approveInvoiceSimulated

## Detailed implementation procedure
1. Ingest document metadata.
2. Select PO/GR; edit lines; run match.
3. If matched and no open receipt exceptions → staged.
4. Finance approve simulated record only.

## Data contracts
- documentHash, extractionConfidenceMicro, matchResult enum

## Business rules
- Open RECEIPT_QTY_MISMATCH blocks auto-approve.
- Partial receipt may yield partial_receipt_pending.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter10Input] --> b[Chapter10Process]
  b --> c[Chapter10Output]
```

## Failure modes
- Matching wrong GR to PO
- Approving exception status

## Verification procedures
- T01 T09
- invoice UI selection E2E

## Acceptance criteria
- Editable match path; payment never executed.

## Production-only dependencies
- AI Builder invoice model
- AP system handoff

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 11: Inventory & theoretical consumption

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Maintain append-only ledger, paired transfers, waste, count adjustments, and theoretical consumption separation.

## Requirements
- Paired transfer_out/transfer_in with idempotency.
- Physical projection exclude/include theoretical via flag.
- Count adjustments once; offline conflict.
- Waste with optional costMinor.

## Dependencies
- transferStock
- postWaste
- approveCountAdjustment
- projectStockBaseMicro

## Detailed implementation procedure
1. Inspect balances by product/location.
2. Transfer with validated qty/locations.
3. Record waste with reason/evidence.
4. Count → sync → manager approve adjustments.

## Data contracts
- InventoryMovementType set
- correlationId links paired transfers

## Business rules
- Do not sum mixed base units across SKUs in KPIs.
- Insufficient stock rejects transfer.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter11Input] --> b[Chapter11Process]
  b --> c[Chapter11Output]
```

## Failure modes
- Single-sided transfer
- Double count post

## Verification procedures
- T07 T08
- invariants transfer/count

## Acceptance criteria
- Ledger reconstructible; theoretical separate from physical.

## Production-only dependencies
- Warehouse barcode scanners
- Cycle count policy

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 12: Breakfast replenishment

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Forecast ingredient need from versioned standards and outstanding inbound; human-approved suggestions only.

## Requirements
- Configurable BreakfastConsumptionStandard.
- Service date input.
- Inbound = outstanding packs after partial receipts.
- Approve suggestions → draft PO only (no auto-send).

## Dependencies
- upsertBreakfastStandard
- forecastBreakfast
- approveBreakfastSuggestionsAsDraftPo

## Detailed implementation procedure
1. Maintain standards per product.
2. Enter covers + safety factor + service date.
3. Review need/on-hand/inbound/suggested packs.
4. Human approve to draft PO.

## Data contracts
- perCoverBaseMicro, safetyFactorMicro
- suggestedPacks rounded to MOQ

## Business rules
- Reservations/forecast never post physical stock.
- Inactive products/suppliers excluded.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter12Input] --> b[Chapter12Process]
  b --> c[Chapter12Output]
```

## Failure modes
- Hard-coded coefficients (removed in 7.1).
- Auto-ordering without approval.

## Verification procedures
- T11
- inbound outstanding invariant

## Acceptance criteria
- Standards editable; draft PO requires human approval.

## Production-only dependencies
- Official consumption standards approval
- Cutoff calendars

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 13: Exceptions & control engine

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate the exception state machine with ownership, evidence, escalation and reopen.

## Requirements
- States OPEN→ACKNOWLEDGED→IN_PROGRESS→RESOLVED→CLOSED / REOPENED.
- Assignable ownerRole.
- Evidence refs on resolve.
- Escalation flag auditable.

## Dependencies
- assignExceptionOwner
- resolveException
- escalateException

## Detailed implementation procedure
1. Create via domain rules (receipt mismatch, unmapped POS, invoice fail, doc fail).
2. Assign owner; acknowledge; work; resolve with evidence; close.
3. Reopen if needed; escalate when overdue.

## Data contracts
- FoodOpsException fields
- dueAtUtc for proxy closure ratio

## Business rules
- Escalation does not destroy state history.
- Closure ratio is not timed SLA.

## Workflow diagram
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> IN_PROGRESS
  IN_PROGRESS --> RESOLVED
  RESOLVED --> CLOSED
  CLOSED --> REOPENED
```

## Failure modes
- Close before resolve

## Verification procedures
- Exception UI E2E
- reopen_rate metric

## Acceptance criteria
- Full lifecycle operable with evidence.

## Production-only dependencies
- Teams adaptive cards
- SLA clocks

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 14: Analytics & reporting

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Publish honest KPIs with formulas, denominators, units and availability classification.

## Requirements
- inventory_accuracy, stockout_rate (proxy), waste_value, mapping coverage, supplier variance, reopen_rate, freshness.
- breakfast_cost_per_cover unavailable until served covers + COGS exist.
- waste_quantity unavailable as cross-SKU total.

## Dependencies
- computeFoodOpsAnalytics

## Detailed implementation procedure
1. Compute each metric independently.
2. Set availability available|proxy|unavailable.
3. Render n/a when value null.

## Data contracts
- MetricValue {key,label,value,unit,definition,denominator,limitation,availability}

## Business rules
- Never display 0 for undefined.
- Never sum incompatible physical units.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter14Input] --> b[Chapter14Process]
  b --> c[Chapter14Output]
```

## Failure modes
- Labeling proxy as SLA
- Using forecast as served

## Verification procedures
- analytics unit tests
- F12 UI

## Acceptance criteria
- All metrics documented; breakfast cost unavailable.

## Production-only dependencies
- Power BI semantic model
- Served-cover fact table

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 15: Security & compliance

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Document simulation vs production security boundaries and confidentiality controls.

## Requirements
- Browser roles are simulation only.
- No real hotel names, addresses, credentials.
- Private repository; no public release automation.

## Dependencies
- GOV-009
- SECURITY.md

## Detailed implementation procedure
1. Label every role switch as simulated.
2. Scan commits for secrets.
3. Keep adapters free of real endpoints.

## Data contracts
- FoodOpsRole enum
- ADAPTER_DISCLAIMER constant

## Business rules
- Hidden UI ≠ authZ.
- Evidence must not invent approvals.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter15Input] --> b[Chapter15Process]
  b --> c[Chapter15Output]
```

## Failure modes
- Leaking identifying combinations of systems

## Verification procedures
- npm audit
- manual confidential scan

## Acceptance criteria
- Disclaimers present; audit trail readable.

## Production-only dependencies
- Entra Conditional Access
- Dataverse field-level security
- Penetration test

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 16: Troubleshooting & migration

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Operate inbox/outbox replay, quarantine, reconciliation and synthetic migration previews.

## Requirements
- Replay quarantined/failed events.
- Reconcile after controlled review.
- Migration preview counts; reset/export/import snapshots.
- Reject invalid schemas/duplicate ids.

## Dependencies
- replayQuarantinedEvent
- reconcileIntegrationEvent
- localStore

## Detailed implementation procedure
1. Inspect inbox state.
2. Replay → retrying; reconcile → applied.
3. Retry failed outbox without stock mutation.
4. Import snapshot with validation.

## Data contracts
- IntegrationEventState
- StoredSnapshot schemaVersion 1.0.0

## Business rules
- No ERP export from reference.
- Id sequence hydrated after import.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter16Input] --> b[Chapter16Process]
  b --> c[Chapter16Output]
```

## Failure modes
- Blind retry of non-idempotent actions
- Import duplicate ids

## Verification procedures
- T09 T12
- persistence tests
- import E2E

## Acceptance criteria
- Replay/reconcile operable; invalid import rejected.

## Production-only dependencies
- Azure Service Bus / Event Grid
- Migration runbooks

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`



---

# Chapter 17: Roadmap, RACI & go-live gates

**Document class:** Sanitized implementation playbook (SRC-FOPS-002 derivative). **Not deployment evidence.**

## Purpose and scope
Sequence discovery→foundation→core ops→POS→procurement→breakfast→stabilize and define RACI/gates.

## Requirements
- Waves A–G / Phase 7.x documented.
- RACI for Eng/F&B/Proc/Fin/IT.
- Pilot gates 0–6; single-property acceptance before scale.

## Dependencies
- wbs-roadmap.md
- stakeholders-raci.md
- pilot-gates.md

## Detailed implementation procedure
1. Complete reference acceptance on PR.
2. Run property pilot only after tenant ready (Pending).
3. Measure benefits before Gate 6.
4. Scale only after go decision.

## Data contracts
- Gate checklist items
- RACI matrix

## Business rules
- No fabricated ROI.
- Reference acceptance ≠ production go-live.

## Workflow diagram
```mermaid
flowchart TD
  a[Chapter17Input] --> b[Chapter17Process]
  b --> c[Chapter17Output]
```

## Failure modes
- Scaling before Gate 6

## Verification procedures
- Matrix multi-status
- CI green on PR #3

## Acceptance criteria
- Reference DoD met; production explicitly Pending.

## Production-only dependencies
- Executive go/no-go
- Budget authority
- Support model

## References
- Phase 7 implementation brief (sanitized)
- `src/features/hospitality/foodops/`
- Evidence register `EVID-FOPS-*`
