/**
 * Shared publication validation logic (Phase 12.1).
 */
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

export const ALLOWED_STATUS = new Set(['CLEARED', 'PENDING', 'REWRITE_REQUIRED', 'EXCLUDED', 'THIRD_PARTY']);

export const RESTRICTED_PREFIXES = ['docs/archive/phase-11/restricted/'];

export function loadJson(root, rel) {
  const path = resolve(root, rel);
  if (!existsSync(path)) throw new Error(`Missing required register: ${rel}`);
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function sha256File(abs) {
  return createHash('sha256').update(readFileSync(abs)).digest('hex');
}

export function matchPattern(file, pattern) {
  if (pattern.includes('|')) {
    return pattern.split('|').some((p) => matchPattern(file, p.trim()));
  }
  if (pattern.endsWith('/**') || pattern.endsWith('/')) {
    const prefix = pattern.replace(/\*\*$/, '').replace(/\/$/, '') + '/';
    return file === prefix.slice(0, -1) || file.startsWith(prefix) || file === pattern.replace(/\/\*\*$/, '').replace(/\/$/, '');
  }
  if (pattern.includes('*')) {
    const escaped = pattern
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*\*/g, ':::GLOBSTAR:::')
      .replace(/\*/g, '[^/]*')
      .replace(/:::GLOBSTAR:::/g, '.*');
    return new RegExp(`^${escaped}$`).test(file);
  }
  return file === pattern || file.startsWith(pattern.endsWith('/') ? pattern : pattern + '/') || file === pattern.replace(/\/$/, '');
}

export function isRestrictedPath(file) {
  return RESTRICTED_PREFIXES.some((p) => file === p.slice(0, -1) || file.startsWith(p));
}

/**
 * @returns {{ ok: boolean, errors: string[], stats: object }}
 */
export function validatePublicationPackage(root, options = {}) {
  const errors = [];
  const fail = (msg) => errors.push(msg);

  const rights = loadJson(root, 'docs/publication/phase-12/publication-rights-register.json');
  const licensing = loadJson(root, 'docs/publication/phase-12/licensing-manifest.json');
  const candidate = loadJson(root, 'docs/publication/phase-12/publication-candidate-manifest.json');
  const decisions = loadJson(root, 'docs/publication/phase-12/owner-decisions.json');
  const inventoryRel = candidate.inventoryPath || 'docs/publication/phase-12/publication-package-inventory.json';
  const inventory = loadJson(root, inventoryRel);

  const byId = new Map();
  for (const art of rights.artifacts ?? []) {
    if (!art.artifactId) fail('rights artifact missing artifactId');
    if (byId.has(art.artifactId)) fail(`duplicate artifactId ${art.artifactId}`);
    byId.set(art.artifactId, art);
    if (!ALLOWED_STATUS.has(art.status)) fail(`${art.artifactId} has invalid status ${art.status}`);
    if (art.path === undefined || art.path === null) fail(`${art.artifactId} missing path`);
    if (!Array.isArray(art.decisionHistory) || art.decisionHistory.length === 0) {
      fail(`${art.artifactId} missing decisionHistory`);
    }
    // EMP/CON may be CLEARED only with explicit ODR-010 (or later) attestation — never "silent"
    if (
      (art.materialClassification === 'EMP' || art.materialClassification === 'CON') &&
      art.status === 'CLEARED' &&
      !String(art.supportingAuthorization || '').includes('ODR-010')
    ) {
      fail(`${art.artifactId} EMP/CON CLEARED without ODR-010 supportingAuthorization`);
    }
    if (art.status === 'CLEARED' && art.publicationEligibility !== true) {
      fail(`${art.artifactId} CLEARED requires publicationEligibility true`);
    }
    if (art.status !== 'CLEARED' && art.publicationEligibility === true) {
      fail(`${art.artifactId} non-CLEARED cannot be publicationEligible`);
    }
    if (art.appliedLicense && art.status !== 'CLEARED') {
      fail(`${art.artifactId} appliedLicense forbidden unless CLEARED`);
    }
    if (art.status === 'CLEARED' && !art.appliedLicense) {
      fail(`${art.artifactId} CLEARED requires appliedLicense`);
    }
    if (art.status === 'CLEARED' && !art.rightsHolderConfirmed) {
      fail(`${art.artifactId} CLEARED requires rightsHolderConfirmed`);
    }
  }

  const counts = { CLEARED: 0, PENDING: 0, REWRITE_REQUIRED: 0, EXCLUDED: 0, THIRD_PARTY: 0 };
  for (const art of byId.values()) counts[art.status] += 1;
  for (const [k, v] of Object.entries(counts)) {
    if ((rights.counts?.[k] ?? -1) !== v) fail(`rights.counts.${k}=${rights.counts?.[k]} but observed ${v}`);
  }

  // Licensing consistency
  if (licensing.rootLicense?.present === true) {
    fail('rootLicense.present must be false (use split LICENSE-* files, not blanket LICENSE)');
  }
  if (existsSync(resolve(root, 'LICENSE')) || existsSync(resolve(root, 'LICENSE.md'))) {
    fail('blanket root LICENSE/LICENSE.md forbidden while split licensing + exclusions apply');
  }
  for (const [spdx, text] of Object.entries(licensing.officialTexts ?? {})) {
    if (!existsSync(resolve(root, text.path))) fail(`missing license text ${text.path}`);
    if (text.appliedRootPath && !existsSync(resolve(root, text.appliedRootPath))) {
      fail(`missing applied license file ${text.appliedRootPath} for ${spdx}`);
    }
  }
  for (const required of ['LICENSING.md', 'NOTICE', 'THIRD-PARTY-NOTICES']) {
    if (!existsSync(resolve(root, required))) fail(`missing ${required}`);
  }

  for (const mapping of licensing.pathMappings ?? []) {
    const art = byId.get(mapping.artifactId);
    if (!art) fail(`licensing maps unknown artifact ${mapping.artifactId}`);
    if (mapping.rightsStatus !== art.status) {
      fail(`licensing ${mapping.artifactId} rightsStatus ${mapping.rightsStatus} != register ${art.status}`);
    }
    if (mapping.appliedSpdx && art.status !== 'CLEARED') {
      fail(`appliedSpdx set for non-CLEARED ${mapping.artifactId}`);
    }
    if (art.status === 'CLEARED' && mapping.appliedSpdx !== art.appliedLicense) {
      fail(`licensing appliedSpdx mismatch for ${mapping.artifactId}`);
    }
  }

  // Overlapping permission rules: no CLEARED path pattern may authorize EXCLUDED prefixes
  for (const art of byId.values()) {
    if (art.status !== 'CLEARED') continue;
    for (const excl of RESTRICTED_PREFIXES) {
      if (art.path === excl || (typeof art.path === 'string' && art.path.startsWith(excl))) {
        fail(`CLEARED artifact ${art.artifactId} overlaps restricted prefix ${excl}`);
      }
    }
  }

  // Candidate fail-closed. ODR-013 is the explicit v1.0.0 release authorization.
  if (candidate.policy !== 'fail-closed') fail('candidate policy must be fail-closed');
  const odr013 = (decisions.decisions || []).find((d) => d.decisionId === 'ODR-013');
  const releaseAuthorized = odr013?.status === 'AUTHORIZED';
  if (Boolean(candidate.publicReleaseAuthorized) !== releaseAuthorized) {
    fail(
      releaseAuthorized
        ? 'ODR-013 AUTHORIZED requires candidate.publicReleaseAuthorized true'
        : 'publicReleaseAuthorized must remain false until ODR-013 is AUTHORIZED',
    );
  }
  if (candidate.hosting !== 'EXISTING_GITHUB_REPOSITORY' && candidate.hosting !== 'UNDECIDED') {
    fail(`unexpected hosting value ${candidate.hosting}`);
  }
  for (const id of candidate.publicationEligible ?? []) {
    const art = byId.get(id);
    if (!art) fail(`publicationEligible unknown ${id}`);
    if (art.status !== 'CLEARED') fail(`publicationEligible contains non-CLEARED ${id}`);
  }
  for (const id of byId.keys()) {
    const art = byId.get(id);
    if (art.status === 'CLEARED' && !(candidate.publicationEligible ?? []).includes(id)) {
      fail(`CLEARED ${id} missing from publicationEligible`);
    }
  }
  for (const id of candidate.pending ?? []) {
    if (byId.get(id)?.status !== 'PENDING') fail(`pending list mismatch for ${id}`);
  }
  for (const id of candidate.rewriteRequired ?? []) {
    if (byId.get(id)?.status !== 'REWRITE_REQUIRED') fail(`rewriteRequired mismatch for ${id}`);
  }
  for (const id of candidate.excluded ?? []) {
    if (byId.get(id)?.status !== 'EXCLUDED') fail(`excluded mismatch for ${id}`);
  }

  // Inventory: paths, hashes, restricted exclusions, package contents
  if (!inventory.files || !Array.isArray(inventory.files)) fail('inventory.files missing');
  if (Boolean(inventory.publicReleaseAuthorized) !== releaseAuthorized) {
    fail(
      releaseAuthorized
        ? 'ODR-013 AUTHORIZED requires inventory.publicReleaseAuthorized true'
        : 'inventory must not claim public release authorized without ODR-013',
    );
  }
  const invPaths = new Set();
  for (const entry of inventory.files) {
    if (!entry.path || !entry.sha256 || !entry.artifactId || !entry.license) {
      fail(`inventory entry incomplete: ${JSON.stringify(entry)}`);
      continue;
    }
    if (invPaths.has(entry.path)) fail(`inventory duplicate path ${entry.path}`);
    invPaths.add(entry.path);
    if (isRestrictedPath(entry.path)) fail(`inventory contains restricted path ${entry.path}`);
    const art = byId.get(entry.artifactId);
    if (!art || art.status !== 'CLEARED') fail(`inventory path ${entry.path} not tied to CLEARED artifact`);
    if (entry.license !== art.appliedLicense && options.strictLicenseMatch !== false) {
      // Allow documented fixture overlap preference already encoded in inventory generator
      if (art.appliedLicense !== entry.license) {
        // entry.license should match the winning artifact's applied license
        fail(`inventory license ${entry.license} != artifact ${entry.artifactId} ${art.appliedLicense} for ${entry.path}`);
      }
    }
    const abs = resolve(root, entry.path);
    if (!existsSync(abs)) fail(`inventory path missing on disk: ${entry.path}`);
    else {
      const actual = sha256File(abs);
      if (actual !== entry.sha256) fail(`hash mismatch for ${entry.path}: inventory=${entry.sha256} actual=${actual}`);
    }
  }

  // Owner decisions
  const ids = new Set((decisions.decisions ?? []).map((d) => d.decisionId));
  for (const required of [
    'ODR-001',
    'ODR-002',
    'ODR-003',
    'ODR-004',
    'ODR-005',
    'ODR-006',
    'ODR-007',
    'ODR-008',
    'ODR-009',
    'ODR-010',
    'ODR-011',
    'ODR-012',
    'ODR-013',
  ]) {
    if (!ids.has(required)) fail(`missing owner decision ${required}`);
  }
  const odr008 = (decisions.decisions || []).find((d) => d.decisionId === 'ODR-008');
  if (odr008 && odr008.status === 'DEFERRED') fail('ODR-008 must not remain DEFERRED after Phase 12.1 hosting decision');

  // Tracked-file reconciliation (fail-closed): every tracked file must be inventoried
  // or intentionally excluded (restricted companion README; self-referential inventory).
  const intentionalUninventoried = new Set([
    'docs/publication/phase-12/publication-package-inventory.json',
    'docs/archive/phase-11/restricted/README.md',
  ]);
  const tracked = spawnSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' });
  if (tracked.error || tracked.status !== 0) {
    const detail = `${tracked.error?.message || ''} ${tracked.stderr || ''}`.trim();
    fail(
      `git ls-files failed (status ${tracked.status ?? 'n/a'}); tracked-file reconciliation was not performed${detail ? `: ${detail}` : ''}`,
    );
  } else {
    const files = tracked.stdout.split('\n').filter(Boolean);
    const invSet = new Set((inventory.files || []).map((f) => f.path));
    for (const f of files) {
      if (isRestrictedPath(f) && f !== 'docs/archive/phase-11/restricted/README.md') {
        fail(`restricted path is tracked unexpectedly: ${f}`);
        continue;
      }
      if (intentionalUninventoried.has(f)) continue;
      if (isRestrictedPath(f)) continue;
      if (!invSet.has(f)) fail(`tracked file missing from publication inventory: ${f}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      artifacts: byId.size,
      ...counts,
      inventoryFiles: inventory.files.length,
      overlaps: inventory.overlaps?.length ?? 0,
    },
  };
}
