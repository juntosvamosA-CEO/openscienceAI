# Control Plan — FoodOps 365

> **Document ID:** FOPS-PM-008 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference controls + proposed production controls.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Purpose

The control plan defines the mechanisms that ensure FoodOps domain operations remain correct, consistent, and auditable over time. It maps each control domain from its reference implementation to its proposed production equivalent and identifies gaps that must be addressed before production deployment.

---

## 2. Control Matrix

| Control Domain | What It Prevents | Reference Mechanism | Production Mapping (Pending) | Evidence |
|---------------|-----------------|--------------------|-----------------------------|----------|
| **Atomic postings** | Partial writes creating phantom stock | Domain command all-or-nothing commit logic | Dataverse `ExecuteTransaction` for multi-entity atomic commits | `EVID-FOPS-001` |
| **Idempotency** | Duplicate event processing creating double entries | External ID + payload hash check; duplicate key rejected | Platform-level idempotency store (Azure Service Bus dedup or Dataverse unique constraint) | `EVID-FOPS-007`, T02 |
| **Outstanding enforcement** | Unauthorized over-receiving beyond PO authorization | Domain guard: receipt qty ≤ PO line remaining | Dataverse business rule or Power Automate pre-condition check | `EVID-FOPS-007` |
| **Role-based access** | Unauthorized operations (e.g., finance approval by kitchen staff) | Simulated role enum in UI — **not a security control** | Entra ID + Dataverse security roles per module (Row-level security for multi-property) | Simulated only |
| **Audit trail** | Untraced changes to operational state | In-memory `auditTrail` array with actor, action, timestamp | Dataverse native auditing + custom `AuditEntry` table | Architecture |
| **Three-way match** | Premature invoice approval for disputed deliveries | `approveInvoiceSimulated` blocked when open exceptions exist | Power Automate condition check in approval flow | `EVID-FOPS-004` |
| **Count double-post prevention** | Double stock adjustment from repeated approval | Status transition guard: submitted → approved_posted (once only) | Dataverse status field with business rule preventing re-approval | `EVID-FOPS-007` |
| **Outbox isolation** | Notification failure corrupting domain state | Domain commits before notification dispatch; outbox retry is independent | Async notification via Service Bus or Power Automate with dead-letter handling | `EVID-FOPS-005` |
| **Document quarantine** | Invalid supplier documents entering processing pipeline | Validation on ingest; failed documents get `DOCUMENT_ATTACHMENT_FAIL` exception | AI Builder validation + quarantine queue + manual review workflow | `EVID-FOPS-008` |
| **Analytics honesty** | Misleading KPIs from missing denominators | `computeFoodOpsAnalytics` returns "unavailable" when denominators are missing | Power BI measures with `IF ISBLANK` / `DIVIDE(x, y, BLANK())` patterns | `EVID-FOPS-010` |
| **Evidence integrity** | Inflated or misclassified claims | JSON SSOT (`evidence.json`) with CI schema validation | Organizational evidence governance process | CI-validated |
| **Privacy** | PII exposure in public artifacts | Zero PII in synthetic fixtures; automated privacy audit | GDPR-compliant data flows with PII minimization at integration boundary | `EVID-HOSP-009` |

---

## 3. Control Verification Schedule

| Control | Verification Method | Frequency | Responsible |
|---------|-------------------|-----------|-------------|
| Atomic postings | Vitest T03 (failure injection) | Every CI run | Automated |
| Idempotency | Vitest T02 (replay) | Every CI run | Automated |
| Outstanding enforcement | Vitest invariants (cumulative outstanding) | Every CI run | Automated |
| Three-way match | Vitest T01 (shortfall + match) | Every CI run | Automated |
| Count double-post | Vitest invariants (double-approve) | Every CI run | Automated |
| Outbox isolation | Vitest T12 (notification failure) | Every CI run | Automated |
| Document quarantine | Vitest T09 (invalid document) | Every CI run | Automated |
| Analytics honesty | Vitest + Playwright WF11 | Every CI run | Automated |
| Privacy | Privacy audit test suite | Every CI run | Automated |
| Evidence integrity | Evidence schema validation | Every CI run | Automated |
| Role-based access | Manual review (reference is simulated only) | Per release | Portfolio engineering |

---

## 4. Gap Analysis: Reference → Production

| Control | Reference Status | Production Gap | Priority |
|---------|:----------------:|---------------|:--------:|
| Atomic postings | Implemented + Tested | Dataverse transaction wrapping required | High |
| Idempotency | Implemented + Tested | Platform-level dedup store required | High |
| Role-based access | **Simulated only** | Full Entra ID + Dataverse security implementation | **Critical** |
| Audit trail | Implemented (in-memory) | Persistent Dataverse audit configuration | High |
| Data encryption | None (browser local) | Dataverse managed encryption + TLS 1.3 | **Critical** |
| Network security | None (local app) | Virtual network integration + firewall rules | High |
| Backup / DR | None (ephemeral demo) | Dataverse backup + geo-redundancy | High |

---

## 5. Limitations

- Reference controls verify domain logic correctness, not production infrastructure security.
- Production control mappings are proposed, not implemented or tested.
- Control verification in the reference is fully automated; production may require both automated and manual verification.
- The gap analysis identifies what must be built for production but does not estimate effort or timeline.

---

*Document FOPS-PM-008. Governance: GOV-005, GOV-009, GOV-010.*
