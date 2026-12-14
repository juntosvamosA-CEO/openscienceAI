import type { CaseStudy } from '../types/caseStudy';
import { HOSPITALITY_METRIC_DEFINITIONS } from '../features/hospitality';
import {
  DIGITAL_HUB_EVIDENCE,
  ENTERPRISE_EVIDENCE,
  HOSPITALITY_EVIDENCE,
  WAREHOUSE_EVIDENCE,
} from './evidenceCatalog';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hospitality-operations',
    title: 'Hospitality Operations Intelligence Platform',
    publicAlternativeTitle: 'Modernizing Operational Intelligence for a European Hospitality Operator',
    category: 'Hospitality Tech & Data Integration',
    maturity: 'Early Implementation Initiative',
    executiveSummary:
      'A governed, privacy-by-design solution architecture and reference prototype addressing operational workflow fragmentation between Property Management Systems (PMS), Point of Sale (POS), payment terminals, and service teams.',
    problemStatement:
      'A European hospitality operator managing hotels and serviced apartments experienced operational friction caused not by an absence of software, but by fragmented system silos. Nightly reconciliations required manual spreadsheet copy-pasting, breakfast planning suffered from multi-occupancy discrepancy errors, and late arrivals lacked systematic daytime-to-night audit handoffs.',
    anonymizationNotice:
      'Strictly anonymized professional case study with an independently developed reference prototype. All property locations, parent company entities, staff names, internal API endpoints, and live transactions have been removed or replaced with synthetic pseudonyms.',
    demoAvailable: true,
    tags: ['Systems Integration', 'Data Reconciliation', 'Workflow Automation', 'Open Science', 'GDPR Art. 25'],
    metricDefinitions: HOSPITALITY_METRIC_DEFINITIONS,
    /** Canonical source: case-studies/hospitality-operations/results/evidence.json */
    evidenceRegister: HOSPITALITY_EVIDENCE,

    architectureLayers: [
      {
        layer: 'Layer A — Systems of Record',
        title: 'Authoritative Domain Systems',
        description: 'Existing business systems remain authoritative for their own domains. PMS governs reservations, folios, and guest check-in states; POS governs restaurant/bar transactions; Payment Terminals govern credit card settlements. No unauthorized duplication of primary customer data.',
        technologies: ['Property Management System (PMS)', 'Point-of-Sale (POS)', 'Payment Terminals'],
        securityControls: ['Source authorization', 'Domain ownership separation', 'Credential isolation'],
        deterministic: true,
      },
      {
        layer: 'Layer B — Integration Layer',
        title: 'Governed Integration & Normalization',
        description: 'Controlled REST API clients and scheduled ingest workers. Normalizes heterogeneous date formats, handles network retries with exponential backoff, enforces idempotency keys, and rejects malformed payloads.',
        technologies: ['REST Webhooks', 'Schema Normalization Workers', 'Idempotency Registry'],
        securityControls: ['TLS 1.3 in-transit', 'API key token rotation', 'IP allowlisting', 'Rate limiting'],
        deterministic: true,
      },
      {
        layer: 'Layer C — Governed Operational Data',
        title: 'Data Contracts & Lineage Storage',
        description: 'Introduces a unified operational schema with explicit data contracts, source attribution, quality gates, and automated data retention policies adhering to GDPR Article 5 (Storage Limitation).',
        technologies: ['Data Contracts', 'Lineage Metadata Engine', 'Encrypted Operational Store'],
        securityControls: ['GDPR Art. 25 Data Minimization', 'Zero PII in analytical persistence', 'AES-256 at rest'],
        deterministic: true,
      },
      {
        layer: 'Layer D — Workflow Automation',
        title: 'Deterministic Business Logic Engine',
        description: 'Executes nightly financial closing reconciliation, automated kitchen breakfast forecast computation, and late-arrival triage. Uses deterministic software logic rather than LLMs to ensure reproducible arithmetic.',
        technologies: ['Deterministic State Machine', 'Integer-Cent Arithmetic Engine', 'Simulated SHA-256 Hash Chains'],
        securityControls: ['Simulated client-side audit hash chaining', 'Deterministic replayability', 'Append-only WORM storage target for production'],
        deterministic: true,
      },
      {
        layer: 'Layer E — Business Intelligence',
        title: 'Operational KPI & Variance Reporting',
        description: 'Computes auditable management benchmarks (Occupancy %, ADR, RevPAR, TrevPAR, Payment Discrepancies) with full mathematical transparency, documented sources, and explicit limitations.',
        technologies: ['KPI Aggregator', 'Variance Attribution Visualizer', 'Operational Dossier Generator'],
        securityControls: ['RBAC role segregation', 'Auditable formula definitions'],
        deterministic: true,
      },
      {
        layer: 'Layer F — Governed AI Assistance',
        title: 'Human-in-the-Loop Intelligence Support',
        description: 'Optional, modular assistance layer designed for summarizing shift briefings, drafting exception explanations, and semantic documentation search. Strictly prohibited from autonomously authorizing payments or modifying folios.',
        technologies: ['Governed LLM Summarizer', 'RAG over Approved Standard Operating Procedures (SOPs)'],
        securityControls: ['Zero autonomous financial action', 'Mandatory human sign-off', 'Model hallucination guardrails'],
        deterministic: false,
      },
    ],
  },
  {
    id: 'digital-business-hub',
    title: 'Digital Business Operations Hub',
    publicAlternativeTitle: 'Centralizing Information & Reporting for a European Business',
    category: 'Digital Transformation & SME Cloud',
    maturity: 'Solution Design & Consulting',
    executiveSummary:
      'An anonymized Workspace-first consulting architecture for Client Helix, a European made-to-order e-commerce operator without a dedicated CRM or centralized operational hub. The design consolidates leads, orders, production status, and marketing imports in governed Google Sheets, Apps Script, AppSheet, and Sites—preserving the WordPress-class store as order system of record and excluding Looker Studio, warehouse infrastructure, and standalone CRM from the baseline.',
    problemStatement:
      'Discovery confirmed fragmented operational information across ad platforms, informal files, and the existing web store, with no purpose-built CRM and no single reporting spine. Leadership needed trustworthy weekly KPIs and coordinated made-to-order fulfillment visibility without replacing e-commerce or funding a data platform team.',
    anonymizationNotice:
      'Anonymized technology consulting and solution-design case study. All proprietary corporate names, proprietary product lines, and internal staff data have been withheld.',
    demoAvailable: false,
    tags: ['Google Workspace', 'Apps Script', 'Google Sheets', 'AppSheet', 'Process Centralization', 'Low-Code Governance'],
    metricDefinitions: [
      {
        name: 'Net Revenue',
        code: 'NET_REVENUE',
        formula: 'SUM(net_revenue_cents) for eligible imported e-commerce orders in period',
        source: 'Orders table (store import)',
        unit: 'EUR (integer cents internally)',
        description: 'Official sales KPI sourced from the e-commerce system of record, not ad-platform conversion value fields.',
        limitations: 'Design specification in case-study KPI formulas; not measured against Client Helix production data in this repository.',
      },
      {
        name: 'Inbound Lead Alert Latency (Design Target)',
        code: 'LAL_TARGET',
        formula: 'Elapsed time from Google Form submit to on-duty coordinator notification via Apps Script onFormSubmit',
        source: 'Architectural workflow design (EVID-HUB-002)',
        unit: 'minutes',
        description: 'Unverified proposed service-level design target of under two minutes; no benchmark sandbox in this portfolio.',
        limitations: 'Proposed only (OVR-006); prior multi-day baseline narratives removed pending owner timestamp audit.',
      },
    ],
    /** Canonical source: case-studies/digital-business-hub/results/evidence.json */
    evidenceRegister: DIGITAL_HUB_EVIDENCE,
    architectureLayers: [
      {
        layer: 'Layer A — Systems of Record',
        title: 'Governed Relational Sheets & Forms',
        description: 'Standardized Master Google Sheets configured with strict data validation rules, protected cell ranges, and automated version history tracking.',
        technologies: ['Google Sheets (Master Schemas)', 'Google Forms', 'Enterprise Shared Drives'],
        securityControls: ['Google Workspace Drive permissions', 'Range edit restrictions', '2-Step Verification (2SV)'],
        deterministic: true,
      },
      {
        layer: 'Layer B — Integration Layer',
        title: 'Event-Driven Apps Script Automation',
        description: 'Lightweight, serverless Google Apps Script triggers listening to form submissions and scheduled nightly jobs. Validates data formats and routes notifications.',
        technologies: ['Google Apps Script (V8 runtime)', 'Triggers (onFormSubmit, time-driven)', 'REST Webhooks'],
        securityControls: ['Scoped OAuth 2.0 permissions', 'Script project ownership isolation', 'Exception logging'],
        deterministic: true,
      },
      {
        layer: 'Layer C — Governed Operational Data',
        title: 'Consolidated Operational Data Mart',
        description: 'Structured aggregation tab applying strict data contracts. Separates raw operational intake records from analytical management rollups.',
        technologies: ['Data Validation Rules', 'Named Ranges', 'Change Log Audit Sheet'],
        securityControls: ['Read-only view permissions for general staff', 'Historical audit trail'],
        deterministic: true,
      },
      {
        layer: 'Layer D — Workflow Automation',
        title: 'AppSheet Operational Workflows',
        description: 'No-code business application built on AppSheet enabling frontline employees to update task status, submit requests, and review assignments from mobile or desktop.',
        technologies: ['Google AppSheet', 'Automated Email Reminders', 'Task Approval Workflows'],
        securityControls: ['User authentication via Google Workspace login', 'Row-level access filtering'],
        deterministic: true,
      },
      {
        layer: 'Layer E — Business Intelligence',
        title: 'Sheets Dashboards & Google Sites Portal',
        description:
          'An internal Google Sites hub surfacing governed Google Sheets chart dashboards, management summary tabs, and links to operational AppSheet views—without a parallel Looker Studio stack (ADR-HUB-004).',
        technologies: ['Google Sheets Chart Dashboards', 'Google Sites Hub', 'Executive Briefing Tab'],
        securityControls: ['Restricted internal domain sharing', 'Zero public web indexing'],
        deterministic: true,
      },
      {
        layer: 'Layer F — Governed AI Assistance',
        title: 'Assisted Document & Summary Generation',
        description: 'Optional Gemini in Google Workspace integration for drafting meeting summaries and standard client communications from approved sheet data.',
        technologies: ['Gemini for Google Workspace (Optional)'],
        securityControls: ['Zero training on customer Workspace data', 'Human review before sending'],
        deterministic: false,
      },
    ],
  },
  {
    id: 'warehouse-operations',
    title: 'AI-Augmented Warehouse Operations',
    publicAlternativeTitle:
      'Closing Decision Gaps Between Automation and Floor Work in a Highly Automated Fulfillment Environment',
    category: 'Warehouse Ops & Industrial Engineering',
    maturity: 'Independent Reference Prototype',
    executiveSummary:
      'An independent field-based engineering concept translating August 2026 operational immersion in a highly automated European e-commerce fulfillment environment into a testable operational-intelligence laboratory. Priority focus: stow search friction, storage availability intelligence, context-adjusted productivity, control-room decision support and progressive AI autonomy — without claiming live WMS access or measured production savings.',
    problemStatement:
      'High facility automation does not imply uniform decision automation. Field observation indicates picking is scanner-guided item by item while stow operators independently search for feasible storage space, creating measurable search waste sensitive to occupancy, dimensions and congestion. Trainer-reported productivity targets raise fairness and controllability questions that require context adjustment before individual performance conclusions.',
    anonymizationNotice:
      'Sanitized independent concept study. Original employer, client, facility location, proprietary WMS/WES/WCS details and identifying combinations of operational information are withheld. Synthetic facility layout does not reproduce any real warehouse. Public facility descriptors that would enable re-identification are omitted.',
    demoAvailable: true,
    tags: [
      'Operations Research',
      'Dynamic Slotting',
      'Lean / DMAIC',
      'Responsible AI',
      'Synthetic Digital Twin',
      'Open Science',
    ],
    metricDefinitions: [
      {
        name: 'Search Duration per Stow',
        code: 'SDS',
        formula: 'Sum of synthetic search + travel time components per completed stow task',
        source: 'Synthetic simulation laboratory (W08)',
        unit: 'seconds/stow',
        description: 'Primary friction metric for storage-availability interventions.',
        limitations: 'Synthetic timing model only; not calibrated to a live facility time study.',
      },
      {
        name: 'Failed Location Attempts',
        code: 'FLA',
        formula: 'Count of hard-constraint failures before a successful stow',
        source: 'Synthetic domain events',
        unit: 'attempts/task',
        description: 'Direct measure of search waste under occupancy and fit constraints.',
        limitations: 'Event taxonomy is synthetic; production scanner telemetry Pending.',
      },
      {
        name: 'Context-Adjusted Productivity Variance',
        code: 'CAPV',
        formula: 'Observed rate − expected rate under occupancy, travel, failures and downtime',
        source: 'W06 productivity model (synthetic coefficients)',
        unit: 'tasks/hour',
        description: 'Separates process friction from residual variance; not an employment score.',
        limitations: 'Coefficients are illustrative; must not be used for individual discipline.',
      },
    ],
    evidenceRegister: WAREHOUSE_EVIDENCE,
    architectureLayers: [
      {
        layer: 'Layer A — Systems of Record',
        title: 'Existing WMS / WES / WCS (External Authority)',
        description:
          'Authoritative warehouse execution systems remain outside this reference. The laboratory never connects to industrial equipment, PLCs or live task orchestration.',
        technologies: ['External WMS/WES/WCS (not integrated)', 'Handheld task UIs (observed pattern only)'],
        securityControls: ['Hard separation from safety-critical controls', 'No credential storage'],
        deterministic: true,
      },
      {
        layer: 'Layer B — Integration Layer',
        title: 'Synthetic Event & State Fabric',
        description:
          'Seeded events for tasks, occupancy, congestion, equipment delay and exceptions. Proposed production pattern: event bus over replicated operational data (Pending authorization).',
        technologies: ['Deterministic fixtures', 'Local snapshot persistence'],
        securityControls: ['Synthetic data only', 'No live network connectors'],
        deterministic: true,
      },
      {
        layer: 'Layer C — Governed Operational Data',
        title: 'Warehouse Digital Model',
        description:
          'Floors, zones, aisles, locations, products, capacity, restrictions, travel graph and occupancy with physical-fit invariants.',
        technologies: ['Typed domain model', 'Travel-distance graph', 'Evidence register'],
        securityControls: ['Anonymous operator IDs', 'Purpose limitation documented'],
        deterministic: true,
      },
      {
        layer: 'Layer D — Workflow Automation',
        title: 'Constrained Slotting & Exception Workflows',
        description:
          'Hard-constraint filtering, interpretable ranking, exception lifecycle with audit history, and L3 human-approved actions.',
        technologies: ['Operations-research style scoring', 'Exception state machine', 'Approval gates'],
        securityControls: ['Autonomy cap L3', 'L4/L5 blocked in reference'],
        deterministic: true,
      },
      {
        layer: 'Layer E — Business Intelligence',
        title: 'Control Room, Forecast & Sensitivity',
        description:
          'Backlog/occupancy/exception KPIs, capacity forecasting under explicit assumptions, and illustrative economic sensitivity — never presented as measured ROI.',
        technologies: ['Control-room snapshot', 'Forecast model', 'Sensitivity scenarios'],
        securityControls: ['Null-safe KPI denominators', 'Assumption disclosure'],
        deterministic: true,
      },
      {
        layer: 'Layer F — Governed AI Assistance',
        title: 'Knowledge Retrieval & Explainable Recommendations',
        description:
          'Approved-SOP keyword retrieval without external LLM credentials; slotting explanations and progressive autonomy L0–L3.',
        technologies: ['Local SOP corpus', 'Explainable recommendation text'],
        securityControls: ['Approved documents only', 'Responsible-AI limitations surfaced in W12'],
        deterministic: false,
      },
    ],
  },
  {
    id: 'enterprise-operations',
    title: 'AI-Native Enterprise Operations',
    publicAlternativeTitle:
      'Transforming ICT Outsourcing into Governed AI-Enabled Enterprise Service Delivery',
    category: 'Enterprise AI Operations & Contact Center Architecture',
    maturity: 'Independent Reference Prototype',
    executiveSummary:
      'An independent reconstruction of a July 2026 strategic implementation blueprint for an ICT outsourcing and managed-services environment. The provider-owned platform combines human agents, AI copilots, contact-center operations, trusted operational data, client integrations, QA intelligence, supervisor decision support, client transparency and enterprise governance — without replacing client CRM/ITSM/ERP systems of record. Reference laboratory E01–E16 runs on synthetic multi-tenant fixtures only.',
    problemStatement:
      'Traditional ICT outsourcing depends on client-owned stacks for case context, knowledge and reporting, fragmenting agent experience and limiting provider-owned operational intelligence, quality governance and transparent client trust surfaces. Unconstrained chatbots are insufficient; the need is a governed operations platform with explicit autonomy levels and integration discipline.',
    anonymizationNotice:
      'Sanitized independent concept study. Original employer, client identities, internal tools, proprietary workflows and confidential blueprint text are withheld. Synthetic tenants Aurora and Borealis do not represent real contractual clients. The July 2026 blueprint was an independent conceptual proposal — not an approved corporate strategy or completed production deployment.',
    demoAvailable: true,
    tags: [
      'Contact Center',
      'Governed AI',
      'Multi-Tenant Isolation',
      'MCP-Inspired Gateway',
      'FinOps',
      'Open Science',
    ],
    metricDefinitions: [
      {
        name: 'Average Handle Time',
        code: 'AHT',
        formula: 'mean(handleTimeSec) for completed interactions',
        source: 'Synthetic interaction fixtures',
        unit: 'seconds',
        description: 'Primary contact-center efficiency metric.',
        limitations: 'Synthetic timing; not calibrated to production ACD.',
      },
      {
        name: 'First Contact Resolution',
        code: 'FCR',
        formula: 'Explicit interaction.firstContactResolved flag — resolved ticket ≠ FCR',
        source: 'Synthetic interaction flags',
        unit: 'ratio',
        description: 'Requires explicit FCR observation; never inferred from ticket status alone.',
        limitations: 'Laboratory does not manufacture CSAT or business improvement claims.',
      },
      {
        name: 'Cost per Contact',
        code: 'CPC',
        formula: 'allocated period costCents / contactsInPeriod',
        source: 'E16 FinOps synthetic cost records',
        unit: 'cents',
        description: 'Illustrative commercial metric for FTE vs outcome pricing sensitivity.',
        limitations: 'Not audited TCO; not measured savings.',
      },
    ],
    evidenceRegister: ENTERPRISE_EVIDENCE,
    architectureLayers: [
      {
        layer: 'Layer A — Systems of Record',
        title: 'Client CRM / ITSM / ERP (External Authority)',
        description:
          'Clients retain authoritative business systems. The provider platform never replaces systems of record; failed sync must not silently claim SoR success.',
        technologies: ['External CRM/ITSM/ERP (not integrated live)', 'Synthetic adapters only'],
        securityControls: ['Hard SoR separation', 'No live credentials', 'Failed sync visibility'],
        deterministic: true,
      },
      {
        layer: 'Layer B — Integration Layer',
        title: 'Governed Events, Outbox & MCP-Inspired Tool Gateway',
        description:
          'Synthetic CRM/ITSM adapters with retries, DLQ, reconciliation and L4 approval-bound writes. MCP is interoperability inspiration, not a security boundary; no live MCP transport.',
        technologies: ['Outbox / DLQ simulation', 'Idempotent receipts', 'Apigee/Application Integration (target mapping)'],
        securityControls: ['Allowlist tools', 'Tenant binding', 'Consume-once approvals'],
        deterministic: true,
      },
      {
        layer: 'Layer C — Governed Operational Data',
        title: 'Multi-Tenant Operational Store',
        description:
          'Tenant-scoped interactions, tickets, knowledge versions, QA, costs and audit with domain-boundary isolation.',
        technologies: ['Typed domain model', 'Seeded fixtures', 'Canonical KPI registry'],
        securityControls: ['Tenant scope on every command/query', 'PII redaction demos'],
        deterministic: true,
      },
      {
        layer: 'Layer D — Workflow Automation',
        title: 'Contact Center, Ticketing & Approval Workflows',
        description:
          'Synthetic voice/chat lifecycle, ticket state machine, L4 approval-bound writes and supervisor SLA risk workflows.',
        technologies: ['CCAI Platform / Agent Assist (target mapping)', 'Deterministic copilots', 'Approval gates'],
        securityControls: ['No real telephony', 'Assist outputs require human verification'],
        deterministic: true,
      },
      {
        layer: 'Layer E — Business Intelligence',
        title: 'Command Center, Client Portal & FinOps',
        description:
          'Canonical KPI registry, tenant-scoped client transparency, illustrative TCO/ROI sensitivity — never manufactured CSAT or savings.',
        technologies: ['KPI registry', 'Client portal export', 'FinOps model'],
        securityControls: ['Null-safe denominators', 'Role-gated exports'],
        deterministic: true,
      },
      {
        layer: 'Layer F — Governed AI Assistance',
        title: 'Eight-Agent Catalog & Evaluation Laboratory',
        description:
          'Knowledge, Triage, QA, SLA, Reporting, RCA, Compliance and Integration agents as deterministic/lexical reference implementations with reproducible evaluation scenarios.',
        technologies: ['ADK / Gemini (target mapping only)', 'Rule-based agents', 'Lexical knowledge retrieval'],
        securityControls: ['Declared autonomy L1–L4', 'Abstention', 'No fake LLM hallucination rates'],
        deterministic: true,
      },
    ],
  },
];
