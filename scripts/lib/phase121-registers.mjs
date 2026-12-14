/**
 * Historical Phase 12.1 register snapshot. Do not apply.
 * scripts/apply-phase121-registers.mjs is retired and will not write these values.
 * Authoritative records: docs/publication/phase-12/*.json
 */
export const CHANGE_ID = 'GOV-CHG-024';
export const DATE = '2026-12-14';
export const OWNER = 'Portfolio owner (ODR-010 confirmation)';

const hist = (events) => events;

function cleared(base, license, note) {
  return {
    ...base,
    rightsHolder: OWNER,
    rightsHolderConfirmed: true,
    supportingAuthorization: 'ODR-010; ODR-003/004/005',
    proposedLicense: license,
    appliedLicense: license,
    publicationEligibility: true,
    status: 'CLEARED',
    outstandingRestrictions: [
      'Public release / visibility change still NOT authorized (ODR-009)',
      ...(base.outstandingRestrictions || []),
    ],
    decisionHistory: hist([
      ...(base.priorHistory || []),
      {
        date: DATE,
        event: 'Phase 12.1 owner independent-development confirmation',
        status: 'CLEARED',
        note: note || 'Cleared under ODR-010; license applied path-scoped',
      },
    ]),
  };
}

export const artifacts = [
  cleared(
    {
      artifactId: 'ART-SW-SRC',
      path: 'src/',
      materialClassification: 'IA',
      origin: 'Independently developed portfolio reference software',
      provenance: 'Git history Phases 6–10; owner ODR-010',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'Apache-2.0',
  ),
  cleared(
    {
      artifactId: 'ART-SW-TESTS',
      path: 'tests/',
      materialClassification: 'IA',
      origin: 'Portfolio Vitest suites',
      provenance: 'Mirrors features/; CI-enforced',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'Apache-2.0',
  ),
  cleared(
    {
      artifactId: 'ART-SW-E2E',
      path: 'e2e/',
      materialClassification: 'IA',
      origin: 'Playwright e2e suites',
      provenance: 'Portfolio authored',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'Apache-2.0',
  ),
  cleared(
    {
      artifactId: 'ART-SW-SCRIPTS',
      path: 'scripts/',
      materialClassification: 'IA',
      origin: 'Export and verification scripts',
      provenance: 'Portfolio authored',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'Apache-2.0',
  ),
  cleared(
    {
      artifactId: 'ART-SW-BUILD',
      path: 'package.json|package-lock.json|vite.config.ts|vitest.config.ts|playwright.config.ts|tsconfig.json|tsconfig.app.json|tsconfig.node.json|index.html|.oxlintrc.json|public/|.env.example|.github/',
      materialClassification: 'IA',
      origin: 'Build and toolchain configuration, static public assets, env example template, CI/workflows',
      provenance: 'Portfolio authored; npm deps remain THIRD_PARTY; .env.example contains no secrets',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'Apache-2.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-GOV',
      path: 'docs/governance/',
      materialClassification: 'IA',
      origin: 'Portfolio governance framework',
      provenance: 'GOV-001…011',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-METHOD',
      path: 'docs/methodology/',
      materialClassification: 'IA',
      origin: 'Methodology guides',
      provenance: 'Portfolio authored',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-ADR',
      path: 'docs/decisions/',
      materialClassification: 'IA',
      origin: 'Architecture decision records',
      provenance: 'Portfolio authored',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-SECURITY',
      path: 'docs/security/',
      materialClassification: 'IA',
      origin: 'Security documentation',
      provenance: 'Portfolio authored',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-PHASE11-SANITIZED',
      path: 'docs/audit/phase-11/',
      materialClassification: 'IA',
      origin: 'Sanitized audit suite (excluding restricted/)',
      provenance: 'Phase 11 / 11.1',
      outstandingRestrictions: ['Restricted companion under ART-EXCL-PHASE11-RESTRICTED never included'],
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-PHASE12',
      path: 'docs/publication/phase-12/',
      materialClassification: 'IA',
      origin: 'Phase 12 / 12.1 publication preparation',
      provenance: 'GOV-CHG-023/024',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-AUDITS',
      path: 'docs/audits/',
      materialClassification: 'IA',
      origin: 'Historical audit markdown',
      provenance: 'Portfolio authored',
      priorHistory: [],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DOC-ROOT',
      path: 'README.md|CONTRIBUTING.md|SECURITY.md|CODE_OF_CONDUCT.md|CHANGELOG.md|AGENTS.md|CITATION.cff|LICENSING.md|LICENSE-APACHE-2.0|LICENSE-DOCUMENTATION|LICENSE-DATA|NOTICE|THIRD-PARTY-NOTICES|.gitignore',
      materialClassification: 'IA',
      origin: 'Portfolio shell documentation and applied license notices',
      provenance: 'Portfolio authored',
      outstandingRestrictions: ['FoodOps public display rename still withheld (ODR-006)'],
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-DATA-SYNTH-HUB',
      path: 'case-studies/digital-business-hub/data/synthetic/',
      materialClassification: 'IA',
      origin: 'Synthetic Hub CSV fixtures',
      provenance: 'Deterministic synthetic; ODR-010',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC0-1.0',
  ),
  cleared(
    {
      artifactId: 'ART-DATA-FIXTURES',
      path: 'src/features/hospitality/fixtures/|src/features/hospitality/foodops/fixtures/|src/features/warehouse/fixtures/|src/features/enterprise-operations/fixtures/|src/features/digital-business-hub/fixtures/',
      materialClassification: 'IA',
      origin: 'In-code synthetic seed fixtures (SEED=42)',
      provenance: 'Portfolio authored; overlapping software license Apache-2.0 for TS sources',
      outstandingRestrictions: [
        'Overlap: TypeScript fixture modules also match ART-SW-SRC (Apache-2.0); data dedication is CC0-1.0 per LICENSING.md',
      ],
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC0-1.0',
  ),
  cleared(
    {
      artifactId: 'ART-EVID-JSON',
      path: 'case-studies/hospitality-operations/results/evidence.json|case-studies/hospitality-operations/foodops/results/evidence.json|case-studies/warehouse-operations/results/evidence.json|case-studies/enterprise-operations/results/evidence.json|case-studies/digital-business-hub/results/evidence.json|docs/governance/portfolio-evidence.json',
      materialClassification: 'IA',
      origin: 'Canonical evidence registers',
      provenance: 'SSOT claim text; ODR-010',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-CASE-HOSP',
      path: 'case-studies/hospitality-operations/',
      materialClassification: 'IA',
      origin: 'Hospitality + FoodOps case-study library (independently developed)',
      provenance: 'Owner ODR-010; no proprietary source/internal corporate docs incorporated',
      outstandingRestrictions: [
        'Immersion framing remains epistemic; not corporate approval',
        'FoodOps public rename withheld (ODR-006)',
      ],
      priorHistory: [
        { date: DATE, event: 'Phase 12 intake', status: 'PENDING' },
        { date: DATE, event: 'Phase 12 EMP review', status: 'REWRITE_REQUIRED' },
      ],
    },
    'CC-BY-4.0',
    'Owner attestation clears independently developed case docs/presentations/architectures',
  ),
  cleared(
    {
      artifactId: 'ART-CASE-WH',
      path: 'case-studies/warehouse-operations/',
      materialClassification: 'IA',
      origin: 'Warehouse case-study library (independently developed)',
      provenance: 'Owner ODR-010',
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-CASE-EO',
      path: 'case-studies/enterprise-operations/',
      materialClassification: 'IA',
      origin: 'Enterprise case-study library (independently developed)',
      provenance: 'Owner ODR-010; blueprint is independent reconstruction not corporate-approved strategy',
      outstandingRestrictions: ['Not corporate-approved strategy (epistemic label preserved)'],
      priorHistory: [{ date: DATE, event: 'Phase 12 intake', status: 'PENDING' }],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-CASE-HUB',
      path: 'case-studies/digital-business-hub/',
      materialClassification: 'IA',
      origin: 'Digital Business Hub case-study library (independently developed)',
      provenance: 'Owner ODR-010; no client proprietary materials incorporated',
      outstandingRestrictions: ['Consulting context anonymized; no SOW publication claimed'],
      priorHistory: [
        { date: DATE, event: 'Phase 12 intake', status: 'REWRITE_REQUIRED', note: 'Previously CON-class pending attestation' },
      ],
    },
    'CC-BY-4.0',
  ),
  cleared(
    {
      artifactId: 'ART-CASE-TEMPLATE',
      path: 'case-studies/_project-template/',
      materialClassification: 'IA',
      origin: 'Reusable case-study template',
      provenance: 'Portfolio authored',
      priorHistory: [],
    },
    'CC-BY-4.0',
  ),
  {
    artifactId: 'ART-EXCL-PHASE11-RESTRICTED',
    path: 'docs/audit/phase-11/restricted/',
    materialClassification: 'EXCL',
    origin: 'Local-only sensitive audit companion',
    provenance: 'Gitignored except README; SENSITIVE-FINDINGS.local.md must never publish',
    rightsHolder: null,
    rightsHolderConfirmed: false,
    supportingAuthorization: 'ODR-001; ODR-009',
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'EXCLUDED',
    outstandingRestrictions: ['Never publish', 'Not cleared by ODR-010'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'EXCLUDED' },
      { date: DATE, event: 'Phase 12.1', status: 'EXCLUDED', note: 'Explicit exclusion preserved' },
    ],
  },
  {
    artifactId: 'ART-EXCL-GIT-METADATA',
    path: '.git/',
    materialClassification: 'EXCL',
    origin: 'Git object store / history (not a licensed work package)',
    provenance: 'Retained under ODR-008/011 existing-repository hosting; owner accepts namespace and author history',
    rightsHolder: null,
    rightsHolderConfirmed: false,
    supportingAuthorization: 'ODR-008; ODR-011',
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'EXCLUDED',
    outstandingRestrictions: [
      'Not SPDX-licensed as portfolio content',
      'Will be part of future public exposure surface if visibility changes — confidentiality/privacy not waived',
      'Do not rewrite history',
    ],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'EXCLUDED' },
      {
        date: DATE,
        event: 'Phase 12.1 hosting decision',
        status: 'EXCLUDED',
        note: 'Existing repo selected; history preserved and accepted; still excluded from license grant',
      },
    ],
  },
  {
    artifactId: 'ART-EXCL-ENV',
    path: '.env*',
    materialClassification: 'EXCL',
    origin: 'Secrets / environment',
    provenance: 'Gitignored; .env.example separately reviewed under shell docs if tracked',
    rightsHolder: null,
    rightsHolderConfirmed: false,
    supportingAuthorization: 'ODR-001',
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'EXCLUDED',
    outstandingRestrictions: ['Never publish secrets'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'EXCLUDED' },
      { date: DATE, event: 'Phase 12.1', status: 'EXCLUDED' },
    ],
  },
  {
    artifactId: 'ART-EXCL-UNRELATED',
    path: '(policy)',
    materialClassification: 'EXCL',
    origin: 'Unrelated proprietary project references',
    provenance: 'AGENTS.md §2.2',
    rightsHolder: null,
    rightsHolderConfirmed: false,
    supportingAuthorization: 'ODR-001',
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'EXCLUDED',
    outstandingRestrictions: ['Out of portfolio scope'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'EXCLUDED' },
      { date: DATE, event: 'Phase 12.1', status: 'EXCLUDED' },
    ],
  },
  {
    artifactId: 'ART-3P-VENDOR-DOCS',
    path: 'case-studies/**/documents/* (vendor TARGET citations)',
    materialClassification: '3P',
    origin: 'Microsoft / Google / WooCommerce / Meta documentation mappings',
    provenance: 'Cited TARGET architectures; not redeployed vendor docs',
    rightsHolder: 'Respective vendors',
    rightsHolderConfirmed: true,
    supportingAuthorization: null,
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'THIRD_PARTY',
    outstandingRestrictions: ['Do not relicense', 'Brand-use comfort remains owner judgment'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'THIRD_PARTY' },
      { date: DATE, event: 'Phase 12.1', status: 'THIRD_PARTY', note: 'Not auto-cleared' },
    ],
  },
  {
    artifactId: 'ART-3P-NPM',
    path: 'node_modules/ (declared via package-lock.json)',
    materialClassification: '3P',
    origin: 'npm dependencies',
    provenance: 'See THIRD-PARTY-NOTICES',
    rightsHolder: 'Respective package authors',
    rightsHolderConfirmed: true,
    supportingAuthorization: null,
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'THIRD_PARTY',
    outstandingRestrictions: ['Retain original licenses'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'THIRD_PARTY' },
      { date: DATE, event: 'Phase 12.1', status: 'THIRD_PARTY' },
    ],
  },
  {
    artifactId: 'ART-3P-LICENSE-TEXTS',
    path: 'docs/publication/phase-12/licenses/',
    materialClassification: '3P',
    origin: 'Official Apache / Creative Commons legal texts',
    provenance: 'Fetched from apache.org / creativecommons.org',
    rightsHolder: 'Apache Software Foundation / Creative Commons',
    rightsHolderConfirmed: true,
    supportingAuthorization: 'ODR-003…005',
    proposedLicense: null,
    appliedLicense: null,
    publicationEligibility: false,
    status: 'THIRD_PARTY',
    outstandingRestrictions: ['Redistributable under their own terms; not a portfolio license grant'],
    decisionHistory: [
      { date: DATE, event: 'Phase 12 intake', status: 'THIRD_PARTY' },
      { date: DATE, event: 'Phase 12.1', status: 'THIRD_PARTY' },
    ],
  },
];

export function countStatuses(list) {
  const counts = { CLEARED: 0, PENDING: 0, REWRITE_REQUIRED: 0, EXCLUDED: 0, THIRD_PARTY: 0 };
  for (const a of list) counts[a.status] += 1;
  return counts;
}
