#!/usr/bin/env node
import { writeFileSync, copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { artifacts, countStatuses, CHANGE_ID, DATE } from './lib/phase121-registers.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = resolve(root, 'docs/publication/phase-12');

function writeJson(rel, obj) {
  writeFileSync(resolve(root, rel), JSON.stringify(obj, null, 2) + '\n');
}

const counts = countStatuses(artifacts);
const clearedIds = artifacts.filter((a) => a.status === 'CLEARED').map((a) => a.artifactId);
const excludedIds = artifacts.filter((a) => a.status === 'EXCLUDED').map((a) => a.artifactId);

const rights = {
  schemaVersion: '1.1.0',
  documentId: 'PUB-RIGHTS-001',
  title: 'Artifact-Level Publication Rights Register',
  version: '1.1.0',
  date: DATE,
  changeId: CHANGE_ID,
  policy: 'fail-closed',
  disclaimer:
    'Not a legal opinion. EMP/CON provenance labels may remain; CLEARED requires explicit owner attestation (ODR-010). Third-party and EXCLUDED materials are never auto-cleared.',
  statusEnum: ['CLEARED', 'PENDING', 'REWRITE_REQUIRED', 'EXCLUDED', 'THIRD_PARTY'],
  supportingOwnerDecisions: ['ODR-001', 'ODR-002', 'ODR-007', 'ODR-008', 'ODR-009', 'ODR-010', 'ODR-011'],
  counts,
  artifacts: artifacts.map(({ priorHistory, ...rest }) => {
    // strip helper-only field if present
    void priorHistory;
    return rest;
  }),
};

writeJson('docs/publication/phase-12/publication-rights-register.json', rights);

const pathMappings = artifacts
  .filter((a) => a.path && a.path !== '(policy)' && !a.path.includes('(vendor'))
  .map((a) => ({
    pathPattern: a.path,
    artifactId: a.artifactId,
    proposedSpdx: a.proposedLicense,
    appliedSpdx: a.appliedLicense,
    rightsStatus: a.status,
    action:
      a.status === 'CLEARED'
        ? 'APPLIED'
        : a.status === 'EXCLUDED'
          ? 'NEVER_LICENSE'
          : a.status === 'THIRD_PARTY'
            ? 'NOTICE_ONLY'
            : 'UNRESOLVED_PENDING',
  }));

const licensing = {
  schemaVersion: '1.1.0',
  documentId: 'PUB-LIC-001',
  title: 'Path-Level Licensing Manifest',
  version: '1.1.0',
  date: DATE,
  changeId: CHANGE_ID,
  policy: 'Apply approved architecture only to CLEARED artifacts; path-level exceptions for EXCLUDED/THIRD_PARTY',
  ownerDecisions: ['ODR-003', 'ODR-004', 'ODR-005', 'ODR-009', 'ODR-010'],
  officialTexts: {
    'Apache-2.0': {
      spdx: 'Apache-2.0',
      path: 'docs/publication/phase-12/licenses/Apache-2.0.txt',
      appliedRootPath: 'LICENSE-APACHE-2.0',
      source: 'https://www.apache.org/licenses/LICENSE-2.0.txt',
    },
    'CC-BY-4.0': {
      spdx: 'CC-BY-4.0',
      path: 'docs/publication/phase-12/licenses/CC-BY-4.0.txt',
      appliedRootPath: 'LICENSE-DOCUMENTATION',
      source: 'https://creativecommons.org/licenses/by/4.0/legalcode.txt',
    },
    'CC0-1.0': {
      spdx: 'CC0-1.0',
      path: 'docs/publication/phase-12/licenses/CC0-1.0.txt',
      appliedRootPath: 'LICENSE-DATA',
      source: 'https://creativecommons.org/publicdomain/zero/1.0/legalcode.txt',
    },
  },
  rootLicense: {
    present: false,
    reason:
      'No single blanket LICENSE file. Split LICENSE-APACHE-2.0 / LICENSE-DOCUMENTATION / LICENSE-DATA plus LICENSING.md exceptions index.',
  },
  licensingIndexPath: 'LICENSING.md',
  noticePath: 'NOTICE',
  thirdPartyNoticesPath: 'THIRD-PARTY-NOTICES',
  copyrightAttributionGuidance: {
    status: 'CONFIRMED_ROLE',
    attributionLine: 'Copyright (c) Portfolio owner of openscienceAI. See NOTICE.',
    rules: [
      'Do not invent personal legal names in NOTICE without owner-confirmed citation authorship fields',
      'Third-party packages retain their own copyright notices',
      'EXCLUDED and THIRD_PARTY paths are outside portfolio license grants',
    ],
  },
  mixedLicenseDocumentation: {
    summary:
      'Cleared software Apache-2.0; cleared documentation CC-BY-4.0; cleared synthetic data CC0-1.0; third-party not relicensed; restricted/ excluded.',
    overlapRule:
      'When a file matches both ART-SW-SRC and ART-DATA-FIXTURES, inventory prefers the data artifact for CC0 marking; TypeScript source remains Apache-2.0 capable under software grant. See LICENSING.md.',
    contributorInbound: 'docs/publication/phase-12/07-contribution-policy.md',
  },
  pathMappings,
  unresolvedLicensingActions: [
    'Confirm personal author names for CITATION.cff (still pending)',
    'F&B Operations Intelligence display rename (ODR-006 residual risk)',
    'Explicit public-release / visibility authorization (ODR-009)',
  ],
};

writeJson('docs/publication/phase-12/licensing-manifest.json', licensing);

const candidate = {
  schemaVersion: '1.1.0',
  documentId: 'PUB-CAND-001',
  title: 'Publication Candidate Manifest',
  version: '1.1.0',
  date: DATE,
  changeId: CHANGE_ID,
  packageType: 'existing-repository-preparation',
  hosting: 'EXISTING_GITHUB_REPOSITORY',
  repository: 'juntosvamosA-CEO/openscienceAI',
  publicReleaseAuthorized: false,
  policy: 'fail-closed',
  baseline: 'v0.9.1',
  rules: [
    'Only CLEARED artifacts may appear in publicationEligible',
    'PENDING, REWRITE_REQUIRED, and EXCLUDED must not appear in publicationEligible',
    'THIRD_PARTY may appear only in thirdPartyExceptions with notices, never as relicensed content',
    'Restricted directories must be absent from package inventory files',
    'Inventory paths+sha256 must match working tree for CLEARED content',
  ],
  publicationEligible: clearedIds,
  pending: artifacts.filter((a) => a.status === 'PENDING').map((a) => a.artifactId),
  rewriteRequired: artifacts.filter((a) => a.status === 'REWRITE_REQUIRED').map((a) => a.artifactId),
  thirdPartyExceptions: [
    { artifactId: 'ART-3P-VENDOR-DOCS', treatment: 'cite-only', relicense: false },
    { artifactId: 'ART-3P-NPM', treatment: 'dependency-notices', relicense: false },
    { artifactId: 'ART-3P-LICENSE-TEXTS', treatment: 'official-license-text-redistribution', relicense: false },
  ],
  restricted: [
    {
      artifactId: 'ART-EXCL-PHASE11-RESTRICTED',
      path: 'docs/audit/phase-11/restricted/',
      note: 'Local-only sensitive companion; gitignored except README which is still excluded from approved inventory',
    },
  ],
  excluded: excludedIds,
  inventoryPath: 'docs/publication/phase-12/publication-package-inventory.json',
  stagingDirectory: 'docs/publication/phase-12/staging/',
  nonActions: [
    'No visibility change',
    'No GitHub Release published',
    'No history rewrite',
    'No Phase 13',
    'No new remote repository',
  ],
};

writeJson('docs/publication/phase-12/publication-candidate-manifest.json', candidate);

// Apply license text files at repo root (path-scoped names — not blanket LICENSE)
const licenseDir = resolve(pub, 'licenses');
copyFileSync(resolve(licenseDir, 'Apache-2.0.txt'), resolve(root, 'LICENSE-APACHE-2.0'));
copyFileSync(resolve(licenseDir, 'CC-BY-4.0.txt'), resolve(root, 'LICENSE-DOCUMENTATION'));
copyFileSync(resolve(licenseDir, 'CC0-1.0.txt'), resolve(root, 'LICENSE-DATA'));

console.log('Phase 12.1 registers written. Counts:', counts);
console.log('CLEARED:', clearedIds.length);
