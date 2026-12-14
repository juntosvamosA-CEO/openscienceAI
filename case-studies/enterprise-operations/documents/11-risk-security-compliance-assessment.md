# Risk, Security & Compliance Assessment — AI-Native Enterprise Operations Intelligence

> **Document ID:** EO-DOC-011 · **Version:** 1.0 · **Date:** 2026-12-13  
> **Classification:** Unified risk and security assessment — portfolio + TARGET production patterns.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## Table of Contents

1. [Purpose and Scope](#1-purpose-and-scope)
2. [Risk Register Summary](#2-risk-register-summary)
3. [FMEA Analysis](#3-fmea-analysis)
4. [Security Architecture Themes](#4-security-architecture-themes)
5. [Privacy and Data Protection](#5-privacy-and-data-protection)
6. [Responsible AI and Workforce Ethics](#6-responsible-ai-and-workforce-ethics)
7. [Separation of Duties and L4 Governance](#7-separation-of-duties-and-l4-governance)
8. [Tenant Isolation Security Model](#8-tenant-isolation-security-model)
9. [Prototype vs Production Security Boundary](#9-prototype-vs-production-security-boundary)
10. [Compliance Considerations](#10-compliance-considerations)
11. [Residual Risk Summary](#11-residual-risk-summary)

---

## 1. Purpose and Scope

This document consolidates risk management, security architecture, privacy considerations, responsible AI commitments, and compliance themes into a single assessment. It synthesizes content from:

- [`../project-management/risk-register.md`](../project-management/risk-register.md) — project risk register
- [`../project-management/fmea.md`](../project-management/fmea.md) — failure mode and effects analysis
- [`../project-management/security-privacy.md`](../project-management/security-privacy.md) — security and privacy themes
- [`../governance/responsible-ai.md`](../governance/responsible-ai.md) — responsible AI principles
- [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md) — tenant isolation model

**Scope boundary:** This assessment covers both the OpenscienceAI synthetic prototype and the TARGET production architecture patterns. It does **not** constitute a formal security audit, penetration test report, or compliance certification.

---

## 2. Risk Register Summary

### 2.1 Risk Inventory

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|----|------|-----------|--------|------------|-------|
| R-EO-01 | Cross-tenant data leakage | Medium | Critical | Partition tests TISO-*; VPC-SC TARGET | Platform eng |
| R-EO-02 | Unsupervised generative reply to customer | Medium | High | Cap L2 in pilot; no L4 messaging | Product |
| R-EO-03 | Integration over-permissioned writes | Medium | High | Apigee scopes; L4 only | Integration |
| R-EO-04 | Approval fatigue / rubber-stamping | Medium | Medium | UX optimization + sampling audits | Ops QA |
| R-EO-05 | Model drift breaks citations | Low | Medium | E13 replay gates; model pinning | ML ops |
| R-EO-06 | Cost overrun on CCAI/Gemini | Medium | Medium | E15 telemetry; tier selection | FinOps |
| R-EO-07 | Conflicting client policy on corpus | Medium | Medium | Client authority on corpus publish | Client PM |
| R-EO-08 | Inflated portfolio claims | Low | High | EVID-EO-010; governance review | Portfolio owner |

### 2.2 Risk Heat Map

```
Impact ↑
Critical │ R-EO-01
   High  │ R-EO-02  R-EO-03                    R-EO-08
 Medium  │ R-EO-04  R-EO-06  R-EO-07  R-EO-05
    Low  │
         └────────────────────────────────────────→
           Low        Medium        High   Likelihood
```

### 2.3 Review Cadence

Risk review is conducted at each Marco gate. Risk owners are illustrative for multi-client BPO governance patterns; in the portfolio, the portfolio owner holds review responsibility.

---

## 3. FMEA Analysis

### 3.1 Full FMEA Table

| ID | Failure Mode | Effect | S | O | D | RPN | Controls |
|----|-------------|--------|---|---|---|-----|----------|
| F-EO-01 | Cross-tenant retrieval | Wrong client policy applied | 10 | 3 | 4 | 120 | Corpus partition; TISO tests |
| F-EO-02 | L4 executed without approval | Unauthorized SoR change | 10 | 2 | 3 | 60 | Single-use token; fail closed |
| F-EO-03 | Stale article version cited | Customer mis-advised | 8 | 5 | 5 | 200 | Version metadata; QA sample |
| F-EO-04 | PII in analytics lake | Regulatory breach | 10 | 3 | 4 | 120 | SDP TARGET; field minimization |
| F-EO-05 | Integration storm on outage | Agent desktop blank | 6 | 4 | 4 | 96 | Cached context TTL; degrade L1 |
| F-EO-06 | Model hallucination unflagged | Trust erosion | 7 | 4 | 5 | 140 | grounding_status blocked |
| F-EO-07 | Approval queue timeout | Stuck work items | 5 | 5 | 3 | 75 | Escalation to coach |
| F-EO-08 | Shared service account | Credential blast radius | 9 | 2 | 3 | 54 | Per-tenant SAs TARGET |

**Scoring note:** S/O/D on 1–10 scale. Scores are **not calibrated to production data** — they serve as a prioritization workshop tool for pilot design.

### 3.2 Prioritized Action Items

1. **F-EO-03 (RPN 200):** Implement version-aware corpus publishing with effective-date metadata and mandatory QA sampling of cited articles per evaluation cycle.
2. **F-EO-06 (RPN 140):** Enforce `grounding_status` on every customer-affecting suggestion; block suggestions with `insufficient` grounding from reaching L2+ recommendation.
3. **F-EO-01/F-EO-04 (RPN 120):** Deploy tenant partition tests (TISO-01..03) in CI; configure SDP (TARGET) classification before analytics ingest.

---

## 4. Security Architecture Themes

### 4.1 Defense-in-Depth Layers

| Layer | TARGET Control | Portfolio Implementation |
|-------|---------------|------------------------|
| **Identity** | Cloud Identity SSO with workforce federation | Simulated roles in browser (EVID-EO-018) |
| **Perimeter** | VPC Service Controls around BigQuery, buckets, Cloud Run | Documented architecture only |
| **API access** | Apigee quotas, OAuth scopes, per-client API keys | E11 mock integration products |
| **Application** | Gateway allowlist, schema validation, L4 approval binding | E12 gateway with SHA-256 digests (EVID-EO-009) |
| **Data** | BigQuery row-level access policies, SDP classification | Tenant-scoped domain queries |
| **Secrets** | Secret Manager with per-tenant rotation | No real secrets in repository |
| **Audit** | TARGET: immutable/WORM approval and gateway receipts · Portfolio: simulated in-memory receipts | E14 event schema + E12 audit log (EVID-EO-009) |
| **Monitoring** | Cloud Logging, Error Reporting, alerting | E01 command center (synthetic) |

### 4.2 Zero-Trust Principles Applied

| Principle | Application |
|-----------|------------|
| Verify explicitly | Every gateway call verifies tenant, role, and operation permission |
| Least privilege | Per-tenant service accounts; L4 scoped to specific mutation templates |
| Assume breach | Cross-tenant negative tests validate isolation even when inner defenses fail |

### 4.3 Authentication and Authorization

**TARGET production model:**
- Operators authenticate via Cloud Identity with workforce federation (SSO).
- Service accounts are per-tenant integration, not shared mega-keys.
- API access governed through Apigee OAuth scopes and product subscriptions.
- VPC-SC perimeter restricts resource access to authorized projects.
- IAP (Identity-Aware Proxy) for administrative console access.

**Portfolio prototype model:**
- Browser role/tenant simulation is **not production authentication or authorization** (EVID-EO-018).
- Production would enforce isolation via identity federation, IAM, VPC-SC, IAP, and API policy independently of the UI.

---

## 5. Privacy and Data Protection

### 5.1 Data Minimization

| Design Principle | Implementation |
|-----------------|----------------|
| Minimal operational event payloads | `OperationalEvent` captures interaction metadata, not full conversation text |
| SDP classification before analytics | PII fields stripped or redacted before BigQuery ingest (TARGET) |
| No biometric or keystroke monitoring | Explicitly prohibited in responsible AI policy |
| Workforce analytics at queue level | Individual agent performance not published in external materials |

### 5.2 Interaction Logging

| Concern | Mitigation |
|---------|------------|
| Transcript retention | SDP classification determines retention tier; production policy = client-contractual |
| PII in assist suggestions | Suggestions reference article IDs and citations, not raw PII |
| PAN/SSN exposure | SDP hooks on logging pipeline strip sensitive patterns before storage (TARGET) |
| Employee monitoring perception | Responsible AI policy: decision support, not discipline automation |

### 5.3 Data Residency

Production data residency is **client-contract dependent** — not specified in this synthetic case study. The architecture supports regional BigQuery datasets and regional Cloud Run deployments as standard GCP features.

### 5.4 Open Privacy Gaps

| Gap | Description | Priority |
|-----|-------------|----------|
| GAP-EO-002 | Legal/privacy review for interaction logging, SDP classification, and workforce analytics | P1 |
| GAP-EO-003 | Live CCAI deployment requires production privacy impact assessment | P2 |

---

## 6. Responsible AI and Workforce Ethics

### 6.1 Core Principles

Source: [`../governance/responsible-ai.md`](../governance/responsible-ai.md)

| # | Principle | Enforcement |
|---|-----------|-------------|
| 1 | **Decision support, not discipline automation** | Assist does not auto-generate performance scores for HR action |
| 2 | **Grounding or abstain** | Customer-affecting text requires citations or `insufficient` state |
| 3 | **Staged autonomy** | Default L1–L2; L4 only with recorded approver |
| 4 | **Tenancy respect** | No cross-client retrieval or training data commingling |
| 5 | **Transparency** | Assist version and Marco cap visible in coach tools (E16) |

### 6.2 Prohibited Patterns (Pilot)

| Pattern | Why Prohibited |
|---------|---------------|
| Covert sentiment scoring for disciplinary use | Workforce ethics — surveillance without disclosure |
| Unsupervised outbound email/SMS to end customers | Governance risk — no human review of customer-facing content |
| Biometric monitoring | Privacy — disproportionate to operational need |
| Using synthetic portfolio metrics as production-validated | Evidence integrity — EVID-EO-010 boundary |
| Cross-tenant training data blending | Tenant isolation — contractual and privacy violation |

### 6.3 Human Oversight Matrix

| Autonomy Level | Oversight Mechanism |
|---------------|-------------------|
| L1–L2 | Agent in loop — suggestions presented, agent decides |
| L3 | Agent confirms draft before gateway staging |
| L4 | Named approver role with recorded approval action |
| L4 escalation | E07 routes to coach with immutable timeline |

---

## 7. Separation of Duties and L4 Governance

### 7.1 L4 Approval Security Model

The L4 approval pathway implements separation of duties (SoD) to prevent a single actor from both proposing and executing a system-of-record mutation:

| Security Property | Implementation | Evidence |
|------------------|----------------|----------|
| **Single-use tokens** | Each approval token can be consumed exactly once | EVID-EO-009 |
| **SHA-256 canonical digest** | Approval binds to specific payload hash; tampered payloads rejected | EVID-EO-009 |
| **Separation of duties** | Proposer ≠ approver enforced at gateway level | EVID-EO-019 |
| **Expiry** | Approval tokens expire after configurable TTL | EVID-EO-009 |
| **Revocation** | Approvals can be revoked before consumption | EVID-EO-009 |
| **Audit receipt** | Every execution produces a simulated audit receipt with correlation IDs (prototype; not WORM storage) | EVID-EO-009 |

### 7.2 Approval Lifecycle

```
Agent proposes L3 draft
  → Gateway validates schema + tenant + role
    → Payload hashed (SHA-256 canonical)
      → Approval request sent to qualified approver
        → Approver reviews payload + citations
          → Approve (token bound to hash + approver identity)
            → Gateway executes: token consumed, receipt logged
          → Reject (reason recorded; agent returns to L1)
          → Timeout (escalation to coach)
```

### 7.3 Attack Vectors Addressed

| Vector | Defense | Test |
|--------|---------|------|
| Token reuse | Single-use enforcement; reject on second consume | Gateway test suite |
| Payload tampering | SHA-256 digest binding; mismatch = reject | Gateway test suite |
| Self-approval | SoD check: proposer identity ≠ approver identity | Isolation test suite |
| Expired approval | TTL enforcement; expired token = reject | Gateway test suite |
| Cross-tenant approval | Tenant scope on approval request | Isolation test suite |

---

## 8. Tenant Isolation Security Model

### 8.1 Isolation Planes

Source: [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md)

| Plane | Mechanism (TARGET + Portfolio) |
|-------|-------------------------------|
| **Identity** | Cloud Identity groups scoped per tenant; per-tenant operator mapping |
| **API credentials** | Separate Apigee apps per tenant; no shared keys |
| **Corpus** | Physical or logical index partition per `tenant_id` |
| **Analytics** | BigQuery row access policies on `tenant_id` |
| **Network** | VPC-SC perimeter; no shared admin service account |
| **Session** | Session claim must match queue tenant at assist time |
| **Domain** | Command/query boundary enforces `tenant_id` on every operation (EVID-EO-019) |

### 8.2 Negative Test Catalog

| ID | Scenario | Expected Result |
|----|----------|----------------|
| TISO-01 | Aurora operator queries Borealis article ID | Empty result + audit event |
| TISO-02 | Replay event with mismatched tenant | Reject ingest |
| TISO-03 | Shared dev key in manifest lint | CI failure |

### 8.3 Portfolio Tenant Isolation Testing

The prototype validates tenant isolation through:

- Domain-level tenant scope gates on all commands and queries (EVID-EO-007)
- Negative tenant-isolation tests expanded in Phase 9.1 (EVID-EO-019)
- Snapshot import validation rejects elevated or cross-tenant state (EVID-EO-019)

**Production gap:** Portfolio isolation operates at the application domain level. Production requires additional enforcement via Cloud Identity, IAM, VPC-SC, and BigQuery row policies — which are documented as TARGET controls but not deployed.

---

## 9. Prototype vs Production Security Boundary

### 9.1 Explicit Boundary Statement

**EVID-EO-018:** *"Browser role and tenant simulation is not production authentication or authorization; production would enforce isolation via identity federation, IAM, VPC-SC, IAP, and API policy independently of the UI."*

### 9.2 Boundary Matrix

| Security Capability | Prototype Status | Production Requirement |
|--------------------|-----------------|----------------------|
| Authentication | Browser simulation | Cloud Identity + workforce federation |
| Authorization | Domain-level role check | IAM + Apigee scopes + IAP |
| Network isolation | None (local dev) | VPC-SC perimeter |
| Secret management | No real secrets | Secret Manager with rotation |
| PII protection | Synthetic data only | SDP classification + redaction |
| Audit immutability | In-memory event log | Cloud Logging + tamper-evident storage |
| Penetration testing | Not performed | Required before production |

### 9.3 What the Prototype Security Model Demonstrates

Despite not being production-grade, the prototype demonstrates important **design patterns**:

1. **Fail-closed defaults** — Missing tenant ID denies tool registration; missing grounding blocks suggestions.
2. **SoD enforcement** — Proposer ≠ approver at the domain logic level, transferable to production IAM rules.
3. **Idempotency** — Gateway receipts prevent duplicate execution, a pattern that transfers to Apigee policy.
4. **Audit completeness** — Every gateway action produces a receipt with correlation IDs.

---

## 10. Compliance Considerations

### 10.1 Regulatory Themes (Not Legal Advice)

| Theme | Relevance | Mitigation Pattern |
|-------|-----------|-------------------|
| Data protection (GDPR-style) | Interaction logging, PII in suggestions | SDP classification; data minimization; residency controls |
| Workforce monitoring | QA insights, agent performance data | Responsible AI: aggregate at queue level; no covert scoring |
| Financial services | If clients operate in regulated sectors | L4 audit trail; dual-control approvals; TARGET immutable receipts (prototype: simulated) |
| Telecommunications | CCAI telephony integration | Carrier compliance; recording consent |
| Cross-border data transfer | Multi-region operations | Regional BigQuery datasets; contractual clauses |

### 10.2 Portfolio Compliance Position

This portfolio is a **synthetic research prototype** — it does not process real personal data, operate in regulated environments, or require compliance certification. The compliance themes above are documented for production planning awareness.

---

## 11. Residual Risk Summary

### 11.1 Risks Mitigated by Portfolio

| Risk | Mitigation Demonstrated |
|------|------------------------|
| Cross-tenant retrieval (R-EO-01) | Domain isolation + negative tests (EVID-EO-007, EVID-EO-019) |
| Unsupervised generative replies (R-EO-02) | Grounding requirement + L2 cap in pilot design |
| Integration over-permissioning (R-EO-03) | Gateway allowlist + L4-only writes (EVID-EO-009) |
| Inflated claims (R-EO-08) | EVID-EO-010 boundary + evidence governance |

### 11.2 Residual Risks Requiring Production Action

| Risk | Why Residual | Required Action |
|------|-------------|-----------------|
| R-EO-01 at infrastructure level | Portfolio tests domain logic, not VPC-SC | Infrastructure security review |
| R-EO-04 approval fatigue | Cannot test human behavior in prototype | UX research during pilot |
| R-EO-05 model drift | No live Gemini model in portfolio | E13 replay gates in production |
| R-EO-06 cost overrun | No real billing in portfolio | E15 telemetry + FinOps alerting |
| GAP-EO-002 legal review | Out of portfolio scope | Required before production logging |

---

## References

- [`../project-management/risk-register.md`](../project-management/risk-register.md)
- [`../project-management/fmea.md`](../project-management/fmea.md)
- [`../project-management/security-privacy.md`](../project-management/security-privacy.md)
- [`../governance/responsible-ai.md`](../governance/responsible-ai.md)
- [`../architecture/tenant-isolation.md`](../architecture/tenant-isolation.md)
- [`../architecture/autonomy-model.md`](../architecture/autonomy-model.md)
- [`../results/evidence.json`](../results/evidence.json)
