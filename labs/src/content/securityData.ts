export interface SecurityRiskItem {
  id: string;
  category: 'Privacy / GDPR' | 'Integration Security' | 'AI & Decision Support' | 'Operational Continuity';
  threat: string;
  severity: 'High' | 'Medium' | 'Low';
  technicalMitigation: string;
  governanceControl: string;
  residualRisk: 'Low' | 'Acceptable';
}

export const RISK_REGISTER: SecurityRiskItem[] = [
  {
    id: 'RISK-01',
    category: 'Privacy / GDPR',
    threat: 'Unauthorized exposure of guest Personal Identifiable Information (PII) during daily closing data aggregation.',
    severity: 'High',
    technicalMitigation: 'Strip guest names, contact details, and payment card numbers at Layer B (Integration Layer). Aggregate data using synthetic hashes and room tokens.',
    governanceControl: 'GDPR Article 25 (Data Protection by Design & by Default) and strict Purpose Limitation under Article 5(1)(b).',
    residualRisk: 'Low',
  },
  {
    id: 'RISK-02',
    category: 'Privacy / GDPR',
    threat: 'Non-compliance with European and German hospitality guest registration obligations (§ 29 BMG for foreign nationals, permitted electronic procedures, and statutory exceptions).',
    severity: 'Medium',
    technicalMitigation: 'Digital Meldeschein data retained in PMS system of record; integration layer queries strictly non-PII operational counts.',
    governanceControl: 'Separation of statutory registration storage from daily operational business intelligence.',
    residualRisk: 'Low',
  },
  {
    id: 'RISK-03',
    category: 'AI & Decision Support',
    threat: 'Autonomous AI hallucination executing unauthorized folio credit or releasing guaranteed room bookings.',
    severity: 'High',
    technicalMitigation: 'Architectural circuit breaker: AI layer is strictly read-only and conversational. Zero write API permissions to PMS/POS.',
    governanceControl: 'Mandatory Human-in-the-Loop Duty Manager sign-off for any financial adjustment or status escalation.',
    residualRisk: 'Low',
  },
  {
    id: 'RISK-04',
    category: 'Integration Security',
    threat: 'Man-in-the-Middle (MitM) eavesdropping or spoofed batch settlement uploads from POS/terminals.',
    severity: 'High',
    technicalMitigation: 'TLS 1.3 encryption with certificate pinning, HMAC SHA-256 webhook signatures, and strict IP allowlisting.',
    governanceControl: 'Quarterly API key rotation policy and automated anomaly alerting.',
    residualRisk: 'Low',
  },
  {
    id: 'RISK-05',
    category: 'Operational Continuity',
    threat: 'Network interruption during nightly audit closing causing duplicate journal entries upon retry.',
    severity: 'Medium',
    technicalMitigation: 'Idempotency keys generated per business date and transaction batch ID. Retry engine uses exponential backoff.',
    governanceControl: 'Clear reconciliation exception alert queue requiring manager verification before duplicate resolution.',
    residualRisk: 'Low',
  },
];

export interface GDPRArticleAnalysis {
  article: string;
  title: string;
  requirement: string;
  architecturalResponse: string;
  status: 'Design Aligned' | 'Requires Production Validation';
}

export const GDPR_ANALYSIS: GDPRArticleAnalysis[] = [
  {
    article: 'Article 5(1)(c)',
    title: 'Data Minimization',
    requirement: 'Personal data shall be adequate, relevant and limited to what is necessary in relation to the purposes.',
    architecturalResponse: 'The operational integration layer ingests only room numbers, monetary amounts, and timestamps. Guest full names, phone numbers, and passport details never leave the authoritative PMS.',
    status: 'Design Aligned',
  },
  {
    article: 'Article 5(1)(e)',
    title: 'Storage Limitation',
    requirement: 'Kept in a form which permits identification of data subjects for no longer than is necessary.',
    architecturalResponse: 'Architectural assumption: 30-day operational log retention before anonymized KPI aggregation (requires legal/operational validation prior to production; not an approved policy). Synthetic test fixtures contain zero real data.',
    status: 'Requires Production Validation',
  },
  {
    article: 'Article 25',
    title: 'Data Protection by Design and by Default',
    requirement: 'Implement appropriate technical and organizational measures to implement data-protection principles effectively.',
    architecturalResponse: 'Zero-trust integration boundaries, strict RBAC role segregation, automated pseudonymization, and cryptographic hash-chained audit trails (simulated in-memory in prototype; WORM storage required in production).',
    status: 'Design Aligned',
  },
  {
    article: 'Article 28',
    title: 'Processor Obligations & Data Processing Agreements',
    requirement: 'Processing governed by binding contracts setting out subject matter, duration, purpose, and security.',
    architecturalResponse: 'All third-party cloud components (e.g. Cloud Run, Firestore) must be bound by standard GDPR Data Processing Addenda (DPAs) within EU sovereign regions prior to production.',
    status: 'Requires Production Validation',
  },
  {
    article: 'Article 32',
    title: 'Security of Processing',
    requirement: 'Technical measures including pseudonymization, encryption, confidentiality, and regular testing of effectiveness.',
    architecturalResponse: 'AES-256 encryption at rest, TLS 1.3 in-transit, HMAC webhook validation, and automated unit testing of privacy assertions.',
    status: 'Design Aligned',
  },
  {
    article: 'Article 35',
    title: 'Data Protection Impact Assessment (DPIA)',
    requirement: 'Assess high risk to rights and freedoms of natural persons prior to systematic processing.',
    architecturalResponse: 'Preliminary architectural DPIA screening indicates low residual risk in the synthetic prototype. Under GDPR Art. 35(1)/(3)/(4) (EDPB/WP29 WP 248 rev.01), a full controller-executed DPIA is required in production only if processing meets the conditional high-risk threshold.',
    status: 'Requires Production Validation',
  },
];

export const PUBLICATION_READINESS_CHECKLIST = [
  { item: 'No customer brand or parent company names present in public artifacts', verified: true },
  { item: 'No physical property addresses or uniquely identifying European locations disclosed', verified: true },
  { item: 'Zero employee or guest PII (all names are synthetic pseudonyms like "Guest A-101")', verified: true },
  { item: 'Zero internal API domains, staging URLs, or private IP addresses', verified: true },
  // Phase 11: tree scan found no credential literals; historical/metadata linkage remains owner-gated (see docs/audit/phase-11/).
  { item: 'Zero credentials, private keys, API tokens, or secrets committed in git history', verified: false },
  { item: 'All currency and accounting formulas tested with integer cents arithmetic', verified: true },
  { item: 'Synthetic data generator verified 100% reproducible with Mulberry32 Seed 42', verified: true },
  // Phase 11: taxonomy alignment improved; residual claim-breadth qualifications remain in scientific evidence audit.
  { item: 'NASA Open Science evidence categories clearly distinguished across all claims', verified: false },
  { item: 'Clear simulation disclaimers displayed prominently on interactive demonstrator', verified: true },
  { item: 'Vitest automated test suite passing cleanly in CI/local runner', verified: true },
];
