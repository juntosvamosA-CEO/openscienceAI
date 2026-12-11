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
- **Architectural Implementation:** Detailed operational shift records are retained for 30 days to facilitate audit reviews and discrepancy resolution. After 30 days, individual records are rolled into fully anonymized aggregate KPI benchmarks, and raw logs are purged.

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
- **Preliminary Architectural Screening vs. Full DPIA:** Preliminary screening indicates low privacy risk in the **synthetic reference prototype** (no real personal data, biometrics, profiling, or autonomous decisions producing legal effects under GDPR Art. 22). However, **preliminary screening is not a substitute for a formal GDPR Article 35 DPIA**. Prior to any production deployment involving operational staff logs or guest transaction records, the data controller must conduct and sign off on a formal Article 35 DPIA (consulting supervisory authority blacklists/whitelists where applicable).

---

## 3. German Hospitality Registration Obligations (*Bundesmeldegesetz*)
- Under §§ 29-30 of the German *Bundesmeldegesetz* (BMG), guests must sign a registration form (*Meldeschein*) containing statutory identity fields upon check-in.
- **Separation of Concerns:** The statutory Meldeschein data remains locked inside the accredited PMS system of record. The Operational Intelligence Platform only accesses an operational boolean flag (`registration_complete: true`) and never extracts or persists statutory registration documents.
