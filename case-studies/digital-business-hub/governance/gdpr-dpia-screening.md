# GDPR DPIA Screening — Client Helix Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-GOV-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Jurisdiction** | EU / EEA (Client Helix operating context) |

---

## 1. Purpose

Screen whether a **Data Protection Impact Assessment (DPIA)** is required under GDPR Article 35 for the Workspace-first hub, and define outcomes before production scale-up.

This is a **screening and planning** document — not a completed DPIA unless Client Helix legal signs a full assessment.

---

## 2. Processing overview

| Element | Description |
|---------|-------------|
| Controller | Client Helix (commercial entity — anonymized) |
| Processors | Google Workspace, AppSheet; possible consulting processor during build |
| Subjects | Customers, prospects, newsletter subscribers |
| Data | Identity, contact, order history mirror, marketing interaction, consent |
| Purposes | Sales, fulfillment coordination, reporting, marketing measurement |
| Legal bases | Contract, legitimate interest, consent (per channel — **Pending** legal catalog) |

---

## 3. Article 35 screening checklist

| Criterion (WP248 / ICO-style) | Applicable? | Notes |
|------------------------------|:-----------:|-------|
| Systematic monitoring | **Partial** | Marketing analytics; not workplace surveillance |
| Large-scale special categories | **No** | No health/biometric in hub design |
| Automated decision-making with legal effect | **No** | No auto-credit or auto-reject at scale |
| Large-scale vulnerable subjects | **No** | General B2C |
| Innovative technology | **Partial** | Phase 4 AI drafting — triggers review |
| Data matching / combining datasets | **Yes** | Ads + orders + CRM-lite |
| Preventing data subject exercise of rights | **No** | Procedures planned |
| **Overall DPIA recommended?** | **Yes** | Consolidation + marketing matching |

**Outcome:** Proceed to **full DPIA** before go-live with production PII at scale and before Phase 4 AI features.

---

## 4. Risk themes for full DPIA

| Risk | Likelihood | Severity | Mitigation pointer |
|------|------------|----------|-------------------|
| Unlawful marketing email | Medium | High | Consent registry + Script gate |
| Over-retention | Medium | Medium | Retention schedule in security-privacy |
| Inadequate access control | Medium | High | Groups, AppSheet filters, not hidden rows |
| Processor sub-chain opacity | Low | Medium | Google DPA + SCCs |
| Agency as separate controller | Medium | Medium | Contract clarity **Pending** |
| Breach via over-sharing link | Low | High | CTL-03 audit |
| International transfer to US platforms | Medium | Medium | Meta/Google terms + transparency |

---

## 5. Actions

| ID | Action | Owner | Phase |
|----|--------|-------|-------|
| DPIA-01 | Commission full DPIA with Client Helix DPO/legal | Owner | Before G4 go-live |
| DPIA-02 | Record processing activities (ROPA) update | IT Admin | Phase 1 |
| DPIA-03 | Privacy notice update for hub processing | Owner | Phase 3 |
| DPIA-04 | Re-screen if AI narrative or API volumes change | Ops Lead | Phase 4 |

---

## 6. Data subject rights readiness

Cross-reference operational procedures: [`../project-management/security-privacy.md`](../project-management/security-privacy.md) §3.6.

---

## 7. Limitations

- OpenscienceAI does not provide legal advice; screening supports engineering readiness only.
- No real Client Helix personal data in portfolio repository.

---

## 8. References

- [ICO DPIA guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/) (accessed 2026-12-14)  
- [`responsible-ai.md`](responsible-ai.md)