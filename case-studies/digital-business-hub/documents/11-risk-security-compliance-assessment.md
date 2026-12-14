# Risk, Security & Compliance Assessment — Digital Business Operations Hub

> **Document ID:** DBH-DOC-011 · **Version:** 1.0 · **Date:** 2026-12-14

---

## 1. Purpose

Unified view of delivery risks, Workspace security posture, privacy/consent themes, and compliance considerations for Client Helix **Simplified** baseline.

---

## 2. Risk register (selected)

| ID | Risk | L | I | Mitigation | Residual |
|----|------|---|---|------------|----------|
| R-01 | Evidence over-claim in marketing | M | H | Portfolio labels; EVID-HUB-001 notes | Low in repo |
| R-02 | Sheet link oversharing | M | H | Group ACLs; ban public links | M until audit |
| R-03 | AppSheet bypass → full sheet view | M | H | Separate finance workbook; training | M |
| R-04 | Import overwrites order financials | L | H | SoR policy — never overwrite paid totals from ads | L |
| R-05 | Script quota exhaustion | M | M | Chunking; Saturday pre-aggregate | M |
| R-06 | Meta API token leakage | L | H | Script Properties; no keys in Drive | L |
| R-07 | Marketing email without consent | M | H | `Consent records` gate workflow §6 | M until test |
| R-08 | WooCommerce assumption wrong | M | M | CSV fallback; confirm plugin | M |
| R-09 | AppSheet license gap | M | M | Verify subscription before Phase 3 | Open |
| R-10 | Premium path scope creep | M | M | ADR-HUB-001 change control | M |

*L/I = qualitative likelihood / impact for design review — not quantitative FMEA scores.*

---

## 3. Security posture (design target)

| Control | Implementation |
|---------|----------------|
| Identity | Google Workspace accounts + 2SV |
| Authorization | Groups per role; protected ranges for margin |
| Audit | Drive activity; `Import logs`; exception resolution |
| Secrets | Script Properties / Cloud Secret if API |
| Data minimization | Sites embeds exclude PII tabs |
| Vendor | Google Workspace DPA; store/hosting client-owned |

**Not claimed:** penetration test, formal ISO certification.

---

## 4. AppSheet and Sheets authorization limits

AppSheet security filters reduce **accidental** exposure; they do **not** replace database ACLs. Compensating controls in [`../architecture/sites-and-appsheet.md`](../architecture/sites-and-appsheet.md) and [`../implementation/appsheet/security-filters.md`](../implementation/appsheet/security-filters.md).

---

## 5. Privacy and consent (GDPR themes)

| Topic | Hub behavior |
|-------|--------------|
| Lawful basis | Client legal defines; hub records purposes in `Consent records` |
| Marketing vs transactional | Strict separation workflow §6 |
| Withdrawal | Workflow §10 — suppression export |
| Data subject access | Export from `Contacts` — procedure client legal |
| Processors | Google as processor; consultant as processor if applicable — DPA chain client-owned |

---

## 6. Integration security

| Integration | Risk | Control |
|-------------|------|---------|
| Store REST | Credential theft | OAuth; scoped read; no admin keys in Sheet |
| Meta CSV | Malicious file | Validate schema; quarantine folder |
| GA4 API | Over-broad property | Read-only service account |
| MailApp alerts | PII in email | Minimal fields in alert body |

---

## 7. Compliance monitoring

| Activity | Cadence |
|----------|---------|
| Group membership review | Quarterly |
| `Import logs` failure review | Weekly |
| Open high exceptions | Daily digest |
| KPI definition changes | Versioned approval |
| Consent audit sample | Quarterly marketing ops |

---

## 8. Related documents

- ADR-HUB-002 (SoR)  
- [06 Feasibility Study](06-feasibility-study.md) §6  
- [10 Process Engineering Dossier](10-process-engineering-dossier.md) §6