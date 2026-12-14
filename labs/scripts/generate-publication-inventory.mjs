#!/usr/bin/env node
/**
 * Generate publication-package-inventory.json from CLEARED artifact path patterns
 * and current git-tracked files. Fail-closed: never includes EXCLUDED paths.
 */
import { writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadJson as loadJsonAt, matchPattern, sha256File, isRestrictedPath } from './lib/publication-validation.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

function loadJson(rel) {
  return loadJsonAt(root, rel);
}

function gitLsFiles() {
  const r = spawnSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'buffer' });
  if (r.status !== 0) throw new Error('git ls-files failed');
  const tracked = r.stdout
    .toString('utf8')
    .split('\0')
    .filter(Boolean);
  // Include newly created untracked license/docs that belong in the package once added
  const extras = [
    'LICENSING.md',
    'LICENSE-APACHE-2.0',
    'LICENSE-DOCUMENTATION',
    'LICENSE-DATA',
    'NOTICE',
    'THIRD-PARTY-NOTICES',
  ];
  for (const e of extras) {
    if (existsSync(resolve(root, e)) && !tracked.includes(e)) tracked.push(e);
  }
  // Include new phase-12 files not yet committed
  function walk(dir, acc = []) {
    for (const name of readdirSync(dir)) {
      const abs = join(dir, name);
      const rel = relative(root, abs).replaceAll('\\', '/');
      const st = statSync(abs);
      if (st.isDirectory()) walk(abs, acc);
      else if (!tracked.includes(rel)) acc.push(rel);
    }
    return acc;
  }
  if (existsSync(resolve(root, 'docs/publication/phase-12'))) {
    for (const rel of walk(resolve(root, 'docs/publication/phase-12'))) {
      if (!isRestrictedPath(rel)) tracked.push(rel);
    }
  }
  return [...new Set(tracked)];
}

const EXCLUDE_PREFIXES = [
  'docs/archive/phase-11/restricted/',
  'node_modules/',
  'dist/',
  '.git/',
];

function isExcludedPath(file) {
  if (EXCLUDE_PREFIXES.some((p) => file === p.slice(0, -1) || file.startsWith(p))) return true;
  if (isRestrictedPath(file)) return true;
  if (/(^|\/)\.env(\.|$)/.test(file) && file !== '.env.example') return true;
  // Self-referential inventory cannot hash-lock itself
  if (file === 'docs/publication/phase-12/publication-package-inventory.json') return true;
  return false;
}

function main() {
  const rights = loadJson('docs/publication/phase-12/publication-rights-register.json');
  const decisions = loadJson('docs/publication/phase-12/owner-decisions.json');
  const odr013 = (decisions.decisions || []).find((d) => d.decisionId === 'ODR-013');
  const publicReleaseAuthorized = odr013?.status === 'AUTHORIZED';
  const cleared = (rights.artifacts || []).filter((a) => a.status === 'CLEARED');
  const tracked = gitLsFiles();

  const files = [];
  const byArtifact = {};

  // Prefer specific / data grants before broad case-study trees to resolve overlaps.
  const specificity = (art) => {
    let score = 0;
    if (art.appliedLicense === 'CC0-1.0') score += 100;
    if (art.path.includes('|') && !art.path.endsWith('/')) score += 50; // explicit file lists
    if (art.path.includes('fixtures')) score += 40;
    if (art.path.includes('evidence.json')) score += 40;
    if (art.path.startsWith('labs/src/') || art.path.startsWith('labs/tests/') || art.path.startsWith('labs/e2e/') || art.path.startsWith('labs/scripts/') || art.path.startsWith('src/') || art.path.startsWith('tests/') || art.path.startsWith('e2e/') || art.path.startsWith('scripts/'))
      score += 30;
    score += Math.min(art.path.length, 80);
    return score;
  };
  const ordered = [...cleared].sort((a, b) => specificity(b) - specificity(a));

  for (const art of ordered) {
    const pattern = art.path;
    const matched = tracked.filter((f) => matchPattern(f, pattern) && !isExcludedPath(f));
    byArtifact[art.artifactId] = { pathPattern: pattern, fileCount: matched.length, license: art.appliedLicense };
    for (const f of matched) {
      const abs = resolve(root, f);
      if (!existsSync(abs)) continue;
      files.push({
        path: f,
        artifactId: art.artifactId,
        license: art.appliedLicense,
        sha256: sha256File(abs),
      });
    }
  }

  // De-dupe overlapping matches: first (higher specificity) wins; record overlaps.
  const seen = new Map();
  const overlaps = [];
  const unique = [];
  for (const entry of files) {
    if (seen.has(entry.path)) {
      overlaps.push({ path: entry.path, keptArtifactId: seen.get(entry.path), alsoMatched: entry.artifactId });
      continue;
    }
    seen.set(entry.path, entry.artifactId);
    unique.push(entry);
  }

  unique.sort((a, b) => a.path.localeCompare(b.path));

  const inventory = {
    schemaVersion: '1.1.0',
    documentId: 'PUB-INV-001',
    generatedAt: new Date().toISOString(),
    changeId: 'GOV-CHG-024',
    policy: 'fail-closed',
    hosting: 'EXISTING_GITHUB_REPOSITORY',
    repository: 'juntosvamosA-CEO/openscienceAI',
    publicReleaseAuthorized,
    clearedArtifactCount: cleared.length,
    fileCount: unique.length,
    excludedPrefixes: EXCLUDE_PREFIXES,
    byArtifact,
    overlaps,
    files: unique,
  };

  const out = resolve(root, 'docs/publication/phase-12/publication-package-inventory.json');
  writeFileSync(out, JSON.stringify(inventory, null, 2) + '\n');
  console.log(`Wrote ${relative(root, out)} with ${unique.length} files across ${cleared.length} CLEARED artifacts (${overlaps.length} overlaps recorded).`);
}

main();
