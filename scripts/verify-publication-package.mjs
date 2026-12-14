#!/usr/bin/env node
/**
 * Fail-closed publication package validator (Phase 12).
 * Ensures uncleared artifacts cannot enter an approved publication set.
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ALLOWED = new Set(['CLEARED', 'PENDING', 'REWRITE_REQUIRED', 'EXCLUDED', 'THIRD_PARTY']);

function loadJson(rel) {
  const path = resolve(root, rel);
  if (!existsSync(path)) {
    throw new Error(`Missing required register: ${rel}`);
  }
  return JSON.parse(readFileSync(path, 'utf8'));
}

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

function main() {
  const rights = loadJson('docs/publication/phase-12/publication-rights-register.json');
  const licensing = loadJson('docs/publication/phase-12/licensing-manifest.json');
  const candidate = loadJson('docs/publication/phase-12/publication-candidate-manifest.json');
  const decisions = loadJson('docs/publication/phase-12/owner-decisions.json');

  const byId = new Map();
  for (const art of rights.artifacts ?? []) {
    if (!art.artifactId) fail('rights artifact missing artifactId');
    if (byId.has(art.artifactId)) fail(`duplicate artifactId ${art.artifactId}`);
    byId.set(art.artifactId, art);
    if (!ALLOWED.has(art.status)) fail(`${art.artifactId} has invalid status ${art.status}`);
    if (!art.path && art.path !== '') fail(`${art.artifactId} missing path`);
    if (!Array.isArray(art.decisionHistory) || art.decisionHistory.length === 0) {
      fail(`${art.artifactId} missing decisionHistory`);
    }
    if ((art.materialClassification === 'EMP' || art.materialClassification === 'CON') && art.status === 'CLEARED') {
      fail(`${art.artifactId} EMP/CON must never be auto-CLEARED`);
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
  }

  // Count consistency
  const counts = { CLEARED: 0, PENDING: 0, REWRITE_REQUIRED: 0, EXCLUDED: 0, THIRD_PARTY: 0 };
  for (const art of byId.values()) counts[art.status] += 1;
  for (const [k, v] of Object.entries(counts)) {
    if ((rights.counts?.[k] ?? -1) !== v) {
      fail(`rights.counts.${k}=${rights.counts?.[k]} but observed ${v}`);
    }
  }

  // Licensing consistency
  if (licensing.rootLicense?.present === true) {
    fail('rootLicense.present must be false while uncleared materials exist');
  }
  for (const text of Object.values(licensing.officialTexts ?? {})) {
    if (!existsSync(resolve(root, text.path))) fail(`missing license text ${text.path}`);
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
  }

  // Candidate fail-closed
  if (candidate.policy !== 'fail-closed') fail('candidate policy must be fail-closed');
  if (candidate.hosting !== 'UNDECIDED') fail('hosting must remain UNDECIDED in Phase 12');
  for (const id of candidate.publicationEligible ?? []) {
    const art = byId.get(id);
    if (!art) fail(`publicationEligible unknown ${id}`);
    if (art.status !== 'CLEARED') fail(`publicationEligible contains non-CLEARED ${id}`);
  }
  for (const id of candidate.pending ?? []) {
    const art = byId.get(id);
    if (!art) fail(`pending unknown ${id}`);
    if (art.status !== 'PENDING') fail(`pending list contains ${id} with status ${art.status}`);
  }
  for (const id of candidate.rewriteRequired ?? []) {
    const art = byId.get(id);
    if (!art) fail(`rewriteRequired unknown ${id}`);
    if (art.status !== 'REWRITE_REQUIRED') fail(`rewriteRequired list mismatch for ${id}`);
  }
  for (const id of candidate.excluded ?? []) {
    const art = byId.get(id);
    if (!art) fail(`excluded unknown ${id}`);
    if (art.status !== 'EXCLUDED') fail(`excluded list mismatch for ${id}`);
  }

  // No root LICENSE file (blanket application guard)
  if (existsSync(resolve(root, 'LICENSE'))) {
    fail('root LICENSE present — withhold blanket license while uncleared materials exist');
  }
  if (existsSync(resolve(root, 'LICENSE.md'))) {
    fail('root LICENSE.md present — withhold blanket license while uncleared materials exist');
  }

  // Owner decisions present
  const ids = new Set((decisions.decisions ?? []).map((d) => d.decisionId));
  for (const required of ['ODR-001', 'ODR-002', 'ODR-003', 'ODR-004', 'ODR-005', 'ODR-006', 'ODR-007', 'ODR-008', 'ODR-009']) {
    if (!ids.has(required)) fail(`missing owner decision ${required}`);
  }

  if (process.exitCode) {
    console.error('Publication package validation failed.');
    process.exit(process.exitCode);
  }
  console.log('Publication package validation passed (fail-closed; approved set empty or CLEARED-only).');
  console.log(`Artifacts: ${byId.size}; CLEARED=${counts.CLEARED}; PENDING=${counts.PENDING}; REWRITE_REQUIRED=${counts.REWRITE_REQUIRED}; EXCLUDED=${counts.EXCLUDED}; THIRD_PARTY=${counts.THIRD_PARTY}`);
}

main();
