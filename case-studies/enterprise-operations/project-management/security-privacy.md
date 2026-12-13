# Security & Privacy Assessment — Enterprise Operations Intelligence

> **Document ID:** EO-PM-SEC · **Version:** 1.0 · **Date:** 2026-12-13  
> **Scope:** TARGET enterprise security patterns + portfolio synthetic prototype constraints.

---

## 1. Purpose

This document provides a consolidated security and privacy assessment covering both the TARGET production architecture and the OpenscienceAI synthetic prototype. It is a companion to the unified risk assessment in [`../documents/11-risk-security-compliance-assessment.md`](../documents/11-risk-security-compliance-assessment.md).

---

## 2. Security Architecture (TARGET Production)

### 2.1 Defense-in-Depth Layers

| Layer | TARGET Control | Enforcement |
|-------|---------------|-------------|
| **Identity** | Cloud Identity SSO with workforce identity federation | Per-operator authentication; per-tenant group membership |
| **Perimeter** | VPC Service Controls | Restrict BigQuery, Cloud Storage, Cloud Run, Secret Manager to authorized projects |
| **API Security** | Apigee OAuth scopes, API keys, quotas, rate limiting | Per-client API products with tenant-specific credentials |
| **Application** | Gateway allowlist, schema validation, L4 approval binding | Fail-closed defaults; SHA-256 digest binding; SoD enforcement |
| **Data** | BigQuery row-level access policies on `tenant_id` | No cross-tenant query results without explicit policy |
| **Secrets** | Secret Manager with per-tenant rotation schedule | Separate integration credentials per tenant; no shared keys |
| **Audit** | Immutable approval and gateway receipts; Cloud Logging | Correlation IDs from suggestion through execution |
| **Network** | VPC-SC perimeter; no shared admin service account | Per-service IAM; no mega-key patterns |
| **PII Protection** | Sensitive Data Protection (SDP) | Classification and redaction before analytics ingest |

### 2.2 Zero-Trust Design Principles

| Principle | Application |
|-----------|------------|
| **Verify explicitly** | Every gateway call verifies tenant, role, operation permission, and schema |
| **Least privilege** | Per-tenant service accounts; L4 scoped to specific mutation templates; Apigee scopes per product |
| **Assume breach** | Cross-tenant negative tests; independent audit logging; VPC-SC perimeter as backstop |

### 2.3 Authentication Architecture

| Actor | Authentication Method | Authorization |
|-------|----------------------|---------------|
| Operator (agent) | Cloud Identity SSO → workforce federation | Tenant group + role → operation permissions |
| Coach / Supervisor | Cloud Identity SSO → workforce federation | Tenant group + coach role → approval permissions |
| Service (gateway → SoR) | Per-tenant service account → Secret Manager | Apigee OAuth scope per integration product |
| Platform admin | Cloud Identity SSO → IAP | Separate admin role; break-glass audit |
| Analyst (BI) | Cloud Identity → BigQuery row policy | Tenant-scoped query results |

---

## 3. Security of the Portfolio Prototype

### 3.1 Prototype Security Model

| Capability | Prototype Implementation | Limitation |
|------------|-------------------------|------------|
| Authentication | Browser role/tenant simulation | **Not production auth** (EVID-EO-018) |
| Authorization | Domain-level identity-derived permissions | No IAM/VPC-SC enforcement |
| Tenant isolation | Domain command/query boundary | No infrastructure isolation |
| Approval binding | SHA-256 canonical digest + single-use token | EVID-EO-009 — logic is transferable |
| SoD | Proposer ≠ approver at domain level | EVID-EO-019 — transferable to IAM |
| Audit | In-memory event log | Not tamper-evident storage |
| Secrets | No real secrets in repository | No Secret Manager integration |
| PII | Synthetic data only; no real PII | SDP not deployed |

### 3.2 What the Prototype Demonstrates (Security Design Patterns)

Despite not being production-grade, the prototype demonstrates transferable security design patterns:

1. **Fail-closed defaults** — Missing tenant ID denies tool registration; missing grounding blocks suggestions.
2. **Separation of duties** — Proposer ≠ approver at the domain logic level, transferable to production IAM rules.
3. **Idempotency** — Gateway receipts prevent duplicate execution, transferable to Apigee policy.
4. **Immutable audit trail** — Every gateway action produces a receipt with correlation IDs.
5. **Snapshot validation** — State imports validate identity, role, relationship, and hash integrity (EVID-EO-019).

---

## 4. Privacy Themes

### 4.1 Data Minimization

| Principle | Application |
|-----------|------------|
| Minimal event payloads | `OperationalEvent` captures interaction metadata, not full conversation text |
| SDP before analytics | PII fields stripped or redacted before BigQuery ingest (TARGET) |
| No biometric monitoring | Explicitly prohibited in responsible AI policy |
| Queue-level aggregation | Workforce analytics aggregate at queue level in external communications |
| Citation-only suggestions | Suggestions reference article IDs and citations, not raw customer PII |

### 4.2 Privacy Impact Categories

| Data Category | Sensitivity | Protection (TARGET) |
|---------------|------------|---------------------|
| Customer identity (name, account ID) | High | SDP classification; not stored in assist logs |
| Interaction transcript | High | SDP redaction; retention per client contract |
| Agent identity | Medium | Aggregate in external reports; individual in internal coaching |
| Operational event metadata | Low–Medium | Tenant-scoped; retention policy applied |
| Knowledge articles | Low (no PII in articles) | Version-controlled; tenant-partitioned |
| Approval decisions | Medium | Immutable audit log; access-controlled |

### 4.3 Privacy by Design Measures

| Measure | Implementation |
|---------|----------------|
| Purpose limitation | Event data collected for operational improvement, not surveillance |
| Storage limitation | Retention tiers: hot (30d) → warm (90d) → cold (1y) per policy |
| Accuracy | Knowledge version metadata ensures current articles cited |
| Integrity | SHA-256 digest on approval payloads; immutable receipts |
| Confidentiality | VPC-SC + tenant-scoped BigQuery + SDP (all TARGET) |

---

## 5. Data Residency

### 5.1 Production Considerations

Production data residency is **client-contract dependent** and not specified in this synthetic case study. The architecture supports:

- **Regional BigQuery datasets** — Data stays in specified region.
- **Regional Cloud Run deployments** — Compute in specified region.
- **Regional Cloud Storage** — Corpus buckets in specified region.
- **Multi-regional considerations** — Cross-region replication requires explicit client consent.

### 5.2 Portfolio Position

The portfolio operates entirely on local synthetic data with no cloud residency implications.

---

## 6. Specific Security Concerns

### 6.1 Prompt Injection Defense

| Vector | Defense | Evidence |
|--------|---------|----------|
| Injection via retrieved knowledge text | Retrieval refuses tool invocation driven solely by retrieved text | EVID-EO-012 |
| Injection via user query | Gateway validates all tool arguments against schema; unexpected args rejected | EVID-EO-009 |
| Injection via imported state | Snapshot validation checks hash integrity | EVID-EO-019 |

### 6.2 Integration Security

| Concern | Mitigation |
|---------|------------|
| Over-permissioned integration credentials | Per-tenant service accounts; Apigee scopes limit to declared operations |
| Secret exposure | Secret Manager with rotation; no secrets in code or config |
| Integration outage propagation | Circuit breaker pattern; L1 degradation; cached context TTL |
| Replay attacks on SoR mutations | Idempotency keys; single-use approval tokens |

### 6.3 Model Security

| Concern | Mitigation |
|---------|------------|
| Model drift affecting citation quality | E13 offline replay gates per Marco phase |
| Model extracting training data | Grounding policy; model usage via API (not fine-tuning on client data in prototype) |
| Jailbreak/prompt manipulation | Grounding requirement; `insufficient` state blocks ungrounded responses |

---

## 7. Compliance Themes (Not Legal Advice)

| Theme | Relevance | Mitigation Pattern |
|-------|-----------|-------------------|
| GDPR-style data protection | Interaction logging, PII in suggestions | SDP classification; data minimization; residency controls |
| Workforce monitoring regulations | QA insights, agent performance | Responsible AI: aggregate reporting; no covert scoring |
| Financial services compliance | Regulated client operations | L4 audit trail; dual-control approvals; immutable receipts |
| Telecommunications compliance | CCAI telephony integration | Carrier compliance; recording consent |
| Cross-border transfer | Multi-region operations | Regional deployment; contractual clauses |

> This portfolio is a synthetic research prototype — compliance themes are documented for production planning, not certification.

---

## 8. Open Security Gaps

| Gap | Description | Priority | Action Required |
|-----|-------------|----------|-----------------|
| GAP-EO-002 | Legal/privacy review for interaction logging, SDP classification, workforce analytics | P1 | Engage legal before production |
| VPC-SC deployment | Infrastructure perimeter not deployed | P1 (production) | Provision during Marco 1 |
| Penetration testing | External security assessment not performed | P1 (production) | Required before production launch |
| SDP configuration | PII classification rules not tuned | P1 (production) | Configure per tenant data types |
| Load testing | Performance under production volume unknown | P2 (production) | Required for capacity planning |

---

## References

- [`../documents/11-risk-security-compliance-assessment.md`](../documents/11-risk-security-compliance-assessment.md) — unified assessment
- [`../governance/responsible-ai.md`](../governance/responsible-ai.md) — AI principles
- [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md) — isolation model
- [`risk-register.md`](risk-register.md) — risk inventory
- [`fmea.md`](fmea.md) — failure mode analysis
- [`../results/evidence.json`](../results/evidence.json) — evidence SSOT
