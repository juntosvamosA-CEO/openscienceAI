import type { ADRRecord } from '../types/evidence';

export interface OpenSciencePrinciple {
  title: string;
  badge: string;
  description: string;
  implementationInPortfolio: string;
  nasaRef: string;
}

export const OPEN_SCIENCE_PRINCIPLES: OpenSciencePrinciple[] = [
  {
    title: 'Transparency',
    badge: 'Core Ethos',
    description: 'Documenting research methodologies, explicit assumptions, engineering trade-offs, and operational limitations openly.',
    implementationInPortfolio: 'Every case study includes a detailed limitations section, evidence register, and architectural trade-off analysis.',
    nasaRef: 'NASA Open Science 101 — Module 1 (Ethos of Open Science)',
  },
  {
    title: 'Reproducibility',
    badge: 'Technical Rigor',
    description: 'Enabling independent researchers or reviewers to re-run simulations and obtain identical results.',
    implementationInPortfolio: 'Demonstration operates with Mulberry32 PRNG with fixed deterministic seed (42) and automated CI test assertions.',
    nasaRef: 'NASA Open Science 101 — Module 4 (Open Results & Analysis)',
  },
  {
    title: 'FAIR Data Principles',
    badge: 'Findable, Accessible, Interoperable, Reusable',
    description: 'Structuring data schemas and metadata for machine readability, discoverability, and portable reuse.',
    implementationInPortfolio: 'All synthetic datasets conform to documented TypeScript schemas, exportable JSON formats, and open data dictionaries.',
    nasaRef: 'NASA Open Science 101 — Module 2 (Open Tools & Data)',
  },
  {
    title: 'Ethical Sharing & Privacy by Design',
    badge: 'Security & Ethics',
    description: 'Protecting human privacy, proprietary commercial secrets, and individual rights while sharing architectural knowledge.',
    implementationInPortfolio: 'Strict anonymization, synthetic pseudonyms only, zero live PII, and GDPR Article 25 compliance.',
    nasaRef: 'NASA Open Science 101 — Module 1 & 5 (Ethical Open Science & Code)',
  },
  {
    title: 'Research Provenance & Evidence Grading',
    badge: 'Epistemic Honesty',
    description: 'Explicitly distinguishing verified facts from hypotheses, proposals, and prototype implementations.',
    implementationInPortfolio: 'Formal 9-tier Evidence Classification Register applied to every performance or technical claim.',
    nasaRef: 'NASA Open Science 101 — Research Lifecycle Standards',
  },
];

export const ADR_RECORDS: ADRRecord[] = [
  {
    id: 'ADR-0001',
    title: 'Integer Cent Representation for Financial Determinism',
    status: 'Accepted',
    date: '2026-10-24',
    context:
      'Hospitality revenue reconciliation involves summing hundreds of room folios, restaurant tickets, and payment terminal transactions. Standard IEEE-754 floating point numbers (e.g. 0.1 + 0.2 === 0.30000000000000004) introduce cumulative rounding errors that corrupt clearing account balance calculations.',
    decision:
      'Store and manipulate all currency amounts strictly as integer cents (e.g., €150.00 = 15000 cents). Conversion to decimal representation occurs exclusively at the final rendering layer.',
    consequences: {
      positive: [
        'Deterministic addition and subtraction without IEEE-754 binary floating-point drift.',
        'Enables exact cent-level comparison between PMS and POS journals within safe integer bounds.',
        'Simplifies canonical serialization and hashing for audit log chaining.',
      ],
      negative: [
        'Requires developers to consistently use conversion helpers (toCents/fromCents).',
      ],
      neutral: [
        'Standard pattern across enterprise banking and payment gateways (Stripe, Adyen).',
      ],
    },
    complianceGuidelines: ['GAAP / IFRS financial ledger precision requirements'],
  },
  {
    id: 'ADR-0002',
    title: 'Seedable Pseudo-Random Number Generator for Synthetic Datasets',
    status: 'Accepted',
    date: '2026-10-24',
    context:
      'The public portfolio demonstrator must protect customer confidentiality by never loading real guest records. However, static mock data is unrealistic, while non-deterministic Math.random() produces unstable test results and makes peer review non-reproducible.',
    decision:
      'Implement a seedable 32-bit PRNG (Mulberry32) parameterized by default with Seed 42. Allow reviewers to toggle scenarios or change the seed while keeping each run strictly reproducible.',
    consequences: {
      positive: [
        'Adheres directly to NASA Open Science 101 reproducibility requirements.',
        'Unit tests in CI produce bit-for-bit identical assertions.',
        'Reviewers can independently verify edge cases on their local machines.',
      ],
      negative: [
        'Synthetic data may not capture all real-world chaotic human anomalies.',
      ],
    },
    complianceGuidelines: ['FAIR Guiding Principles for scientific data management'],
  },
  {
    id: 'ADR-0003',
    title: 'Governed Human-in-the-Loop Workflow Gate for AI Assistance',
    status: 'Accepted',
    date: '2026-10-24',
    context:
      'Deploying LLMs or autonomous agents in hospitality or enterprise operations creates substantial risks of erroneous financial transactions, guest folio overwrites, or unauthorized communications.',
    decision:
      'Enforce an architectural boundary separating intelligence assistance from execution. The AI layer may generate summaries, explain discrepancies, and propose actions, but CANNOT execute modifications. Execution requires explicit human duty manager sign-off.',
    consequences: {
      positive: [
        'Mitigates the risk of autonomous financial execution by enforcing a human sign-off gate.',
        'Provides an auditable human-attributed event in the non-repudiation log.',
        'Complies with EU AI Act High-Risk Human Oversight provisions.',
      ],
      negative: [
        'Requires human availability during shift closings (standard operating procedure anyway).',
      ],
    },
    complianceGuidelines: ['EU AI Act Article 14 (Human Oversight)', 'GDPR Article 22'],
  },
  {
    id: 'ADR-0004',
    title: 'Decoupled Internationalization (i18n) Architecture',
    status: 'Accepted',
    date: '2026-10-24',
    context:
      'The primary international portfolio language is English. However, to serve Portuguese-speaking markets (Portugal, Brazil) and demonstrate internationalization competence, the application must support Portuguese without restructuring the codebase.',
    decision:
      'Implement a typed translation dictionary structure (SupportedLocale = "en" | "pt") with fallback resolution and React context state, separating content strings from component layout.',
    consequences: {
      positive: [
        'English remains authoritative while Portuguese is instantly switchable.',
        'Zero schema redesign needed when adding additional languages (e.g., German, French).',
      ],
      negative: [
        'Slight boilerplate for defining translation keys in types/i18n.ts.',
      ],
    },
  },
  {
    id: 'ADR-0006',
    title: 'Lightweight Automation via Governed Workspace APIs',
    status: 'Accepted',
    date: '2026-10-24',
    context:
      'For SME digital business hubs, deploying heavy Kubernetes clusters, custom databases, and dedicated microservices creates excessive maintenance overhead and billing costs for small teams.',
    decision:
      'Utilize Google Workspace, Google Apps Script (V8 runtime), Sheets, and AppSheet for operational automation and data centralization, wrapping them in governed schemas and validation rules.',
    consequences: {
      positive: [
        'Zero server infrastructure to patch, monitor, or manage.',
        'Familiar interface for business users with high adoption speed.',
        'Drastically lower total cost of ownership (TCO) for small businesses.',
      ],
      negative: [
        'Subject to Google Apps Script execution quotas (6 min execution timeout, trigger limits).',
      ],
    },
  },
  {
    id: 'ADR-0007',
    title: 'Feature-Module Information Architecture with Canonical Evidence JSON',
    status: 'Accepted',
    date: '2026-12-12',
    context:
      'Portfolio chrome, hospitality domain engines, and case-study evidence claim text were mixed across flat component folders and duplicated Markdown/TypeScript registers, creating discoverability and SSOT drift risks.',
    decision:
      'Organize hospitality engines, fixtures, types, and workbench UI under src/features/hospitality; extract portfolio sections under src/sections; store canonical evidence claims in case-studies/*/results/evidence.json with runtime schema validation; keep the global evidence register as an ID/path index only.',
    consequences: {
      positive: [
        'Clear domain boundaries for contributors and reviewers.',
        'Single editable claim corpus per case study consumed by the UI.',
        'Preserved historical evidence IDs while closing gaps (EVID-HOSP-008/009 in the app surface).',
      ],
      negative: [
        'One-time import-path migration cost.',
        'Contributors must edit JSON (not Markdown prose) when changing claim wording.',
      ],
    },
    complianceGuidelines: ['GOV-001', 'GOV-005', 'GOV-006', 'GOV-008'],
  },
  {
    id: 'ADR-0008',
    title: 'F&B Operations Intelligence local synthetic reference with Microsoft target mapping',
    status: 'Accepted',
    date: '2026-12-13',
    context:
      'FoodOps requires a full F&B transactional reference (procurement, inventory, POS theoretical consumption, breakfast, invoices, exceptions) while the enterprise target remains Microsoft 365 / Power Platform. Live tenant access, vendor APIs and bank payments are out of scope for the public-safe portfolio.',
    decision:
      'Implement FoodOps as src/features/hospitality/foodops with typed domain commands, synthetic PMS/POS/document/notification adapters, localStorage snapshot persistence (explicit single-writer limitation), and a unified workbench. Document Microsoft mapping as proposed architecture only; never claim live Dataverse/Power Automate deployment.',
    consequences: {
      positive: [
        'Independently runnable scenarios A–F and acceptance tests T01–T12.',
        'Clear epistemic separation between reference software and production gates.',
        'Preserves parent hospitality demos and Phase 5 integrity wording.',
      ],
      negative: [
        'Browser role simulation is not Entra/Dataverse security.',
        'Snapshot persistence is not multi-writer transactional storage.',
        'OCR/AI Builder and live connectors remain mocked or pending.',
      ],
    },
    complianceGuidelines: ['GOV-005', 'GOV-006', 'GOV-009', 'GOV-011'],
  },
  {
    id: 'ADR-0009',
    title: 'Warehouse operations as independent synthetic laboratory with L0–L3 autonomy cap',
    status: 'Accepted',
    date: '2026-12-13',
    context:
      'August 2026 field immersion identified stow search friction, target controllability and control-room decision support as priorities. Live WMS/WES/WCS access is unavailable and must not be claimed. FoodOps must remain untouched.',
    decision:
      'Implement AI-Augmented Warehouse Operations as case-studies/warehouse-operations + src/features/warehouse with deterministic synthetic fixtures, constrained slotting, experimental arms A–D, and governance that allows L0–L3 demonstration while blocking L4–L5 and industrial control connections. Publish only sanitized derivatives of the field blueprint.',
    consequences: {
      positive: [
        'Second flagship case study with testable OR/IE methods.',
        'Clear epistemic separation of observed, reported, hypothesized and synthetic results.',
        'Responsible-AI boundaries encoded in domain logic and documentation.',
      ],
      negative: [
        'Synthetic results cannot be marketed as facility improvements.',
        'Production pilot still requires authorized data access and legal review.',
        'Additional portfolio surface area and CI E2E runtime.',
      ],
    },
    complianceGuidelines: ['GOV-005', 'GOV-006', 'GOV-009', 'GOV-011'],
  },
  {
    id: 'ADR-0010',
    title: 'Paired CRN experimental design and bound L3 approvals for warehouse laboratory',
    status: 'Accepted',
    date: '2026-12-13',
    context:
      'Phase 8.0 simulation used arm-contaminated randomness, task-level pseudo-samples, arm-exclusive quality bias, and unbound L3 approvals. Physical fit did not model fragmentation or reserved-product exclusivity.',
    decision:
      'Adopt paired common-random-number replications with Fisher–Yates policy shuffle; treat sample size as replications; return null throughput when undefined; use discrete contiguous compartments; bind L3 approvals to immutable operations with consume-once semantics; keep safety non-overridable; use illustrative synthetic productivity bases without publishing exact field target rates.',
    consequences: {
      positive: [
        'Scientifically defensible comparative experiments on synthetic data.',
        'Stronger transactional and approval integrity.',
        'Reduced indirect identification risk from exact target rates in code/UI.',
      ],
      negative: [
        'Compartment model is still not full 3D packing.',
        'Illustrative productivity coefficients remain uncalibrated.',
      ],
    },
    complianceGuidelines: ['GOV-005', 'GOV-006', 'GOV-010', 'GOV-011'],
  },
  {
    id: 'ADR-0011',
    title: 'Enterprise operations as third flagship with L1–L4 authority and SoR separation',
    status: 'Accepted',
    date: '2026-12-13',
    context:
      'July 2026 independent strategic blueprint for ICT outsourcing AI operations must be reconstructed as an OpenscienceAI case study without claiming corporate approval, live CCAI deployment, or measured savings. FoodOps and Warehouse must remain untouched. Unrelated external/proprietary products must not be referenced (AGENTS.md §2.2).',
    decision:
      'Implement AI-Native Enterprise Operations as case-studies/enterprise-operations + src/features/enterprise-operations with synthetic multi-tenant fixtures (Aurora/Borealis), E01–E16 modules, historical authority L1 Assist→L4 Execute with approval, MCP-inspired tool gateway simulation (not MCP transport), lexical knowledge retrieval (not generative RAG), deterministic eight-agent catalog, and explicit client SoR separation.',
    consequences: {
      positive: [
        'Third flagship with contact-center and enterprise governance depth.',
        'Clear epistemic separation of historical proposal vs reference implementation vs Pending production.',
        'Tenant isolation and approval binding encoded as testable domain invariants.',
      ],
      negative: [
        'Synthetic KPIs cannot be marketed as production outcomes.',
        'Google product mappings remain target architecture only.',
        'Additional CI E2E runtime for enterprise workbench.',
      ],
    },
    complianceGuidelines: ['GOV-005', 'GOV-006', 'GOV-009', 'GOV-011'],
  },
  {
    id: 'ADR-0012',
    title: 'Identity-derived simulated authorization with cryptographic approval binding',
    status: 'Accepted',
    date: '2026-12-13',
    context:
      'Phase 9.0 laboratory allowed role simulation patterns that reviewers found insufficiently coherent: possible role elevation, broad mutation permissions, non-cryptographic fingerprints, and confusion between gateway execution and external SoR delivery.',
    decision:
      'Derive effective permissions strictly from the selected synthetic identity (setRole elevation blocked); enforce operation-specific permissions and tenant membership at every command/query; bind L4 approvals to SHA-256 canonical payload digests with separation of duties; scope idempotency to identity+tenant; distinguish delivery_failed from SoR sync success; validate snapshots comprehensively; treat browser simulation and localStorage as non-production security boundaries.',
    consequences: {
      positive: [
        'Defensible simulated governance for educational laboratory use.',
        'Clearer defect-to-test traceability for auth, isolation, gateway, KPI and integration semantics.',
        'SoD and replay controls prevent common approval misuse paths in the demo.',
      ],
      negative: [
        'Workbench flows must switch identities for approve vs execute (educational friction).',
        'Still not production IAM/VPC-SC/IAP; must not be marketed as hardened auth.',
      ],
    },
    complianceGuidelines: ['GOV-005', 'GOV-006', 'GOV-009', 'GOV-010'],
  },
];
