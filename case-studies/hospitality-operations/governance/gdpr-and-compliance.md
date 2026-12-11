# Privacy by Design, GDPR & Regulatory Governance

## 1. Regulatory Context
European hospitality operations are subject to strict data protection standards (EU General Data Protection Regulation - GDPR) as well as national hotel guest registration statutes (such as the German *Bundesmeldegesetz* §§ 29-30).

The reference architecture enforces **Privacy by Design and by Default (GDPR Article 25)** by decoupling primary statutory identity records from operational analytical workflows.

---

## 2. GDPR Articles Analysis

### Article 5(1)(c) — Data Minimization
- **Requirement:** Personal data must be adequate, relevant, and limited to what is necessary in relation to the purposes for which they are processed.
- **Architectural Implementation:** The operational intelligence platform requires room numbers, charge amounts, entitlement flags, and reservation timestamps. It has **no requirement** for guest passport numbers, home addresses, phone numbers, or credit card PANs. These sensitive attributes are stripped at Layer B before operational ingestion.

### Article 5(1)(e) — Storage Limitation
- **Requirement:** Personal data shall be kept in a form which permits identification of data subjects for no longer than is necessary for the purposes for which the personal data are processed.
- **Architectural Assumption (Pending Validation):** A 30-day retention window for detailed operational shift logs (followed by aggregation into anonymized KPI benchmarks) is proposed as an **architectural assumption** only. It is **not** an approved corporate retention policy and requires formal legal, tax/accounting, and operational validation prior to production deployment.

### Article 25 — Data Protection by Design & by Default
- **Requirement:** Controllers must implement appropriate technical and organizational measures (such as pseudonymization) designed to implement data-protection principles.
- **Architectural Implementation:**
  1. Default pseudonymization: In public and demonstrator code, all guest references use synthetic identifiers (`Guest Alpha-101`).
  2. Least Privilege RBAC: Operational staff only see room-level status; management sees aggregated financial indicators.
  3. No live customer data is ever deployed to the public demonstrator or committed into repository history.

### Article 28 — Processor Obligations
- **Requirement:** Cloud infrastructure and service processors must provide sufficient guarantees regarding technical and organizational security measures.
- **Architectural Implementation:** Sovereign European cloud regions (e.g., `europe-west3` Frankfurt or `europe-west1` Belgium) are designated for production deployments, backed by standard GDPR Data Processing Addenda (DPAs).

### Article 32 — Security of Processing
- **Requirement:** Measures including encryption, confidentiality, integrity, availability, and regular security testing.
- **Architectural Implementation:**
  - In-transit encryption using TLS 1.3 with modern cipher suites.
  - At-rest encryption using AES-256 GCM.
  - HMAC SHA-256 signatures on inbound webhook messages.
  - Continuous CI testing for privacy assertions (`tests/security/privacy-audit.test.ts`).

### Article 35 — Data Protection Impact Assessment (DPIA)
- **Legal Threshold & Screening:** Under **Regulation (EU) 2016/679 (GDPR) Article 35(1)**, a formal DPIA is legally required only where processing is *"likely to result in a high risk to the rights and freedoms of natural persons"* (further specified in Art. 35(3) and national supervisory authority lists under Art. 35(4), as interpreted in **EDPB / WP29 Guidelines on DPIA, WP 248 rev.01**).
- **Preliminary Screening Outcome:** Preliminary architectural screening indicates that the synthetic reference prototype does not process real personal data, conduct large-scale profiling, or perform automated decision-making with legal effects (Art. 22). For any future production deployment, the data controller must perform a formal DPIA screening against Art. 35(1)/(3)/(4) criteria and execute a full DPIA **if** the high-risk threshold is met.

---

## 3. German Hospitality Registration Obligations (*Bundesmeldegesetz* § 29 BMG)
- Under **§ 29 Abs. 2 BMG** (as amended by the *Viertes Bürokratieentlastungsgesetz*, effective 2025-01-01), German nationals are exempt from the hotel registration form (*Meldeschein*) requirement for domestic stays; the statutory registration obligation applies to **foreign nationals** (*ausländische Gäste*), subject to statutory exceptions (e.g., accompanied family or tour-group members and long-term stays). Permitted **electronic registration procedures** (§ 29 Abs. 5 / § 30 BMG) may be used where statutory conditions are satisfied.
- **Separation of Concerns:** Statutory *Meldeschein* records remain locked inside the accredited PMS system of record. The Operational Intelligence Platform is designed to ingest only non-PII operational flags (`registration_complete: true`) and never extracts or persists statutory registration documents.
