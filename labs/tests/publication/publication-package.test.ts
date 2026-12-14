import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { validatePublicationPackage } from '../../scripts/lib/publication-validation.mjs';

const root = resolve(import.meta.dirname, '../../..');

function readJson(rel: string) {
  return JSON.parse(readFileSync(resolve(root, rel), 'utf8'));
}

describe('Phase 12.1 publication package (fail-closed)', () => {
  it('clears only attested artifacts and keeps exclusions', () => {
    const rights = readJson('docs/publication/phase-12/publication-rights-register.json');
    expect(rights.counts.CLEARED).toBeGreaterThan(0);
    expect(rights.counts.EXCLUDED).toBeGreaterThan(0);
    expect(rights.counts.THIRD_PARTY).toBeGreaterThan(0);
    for (const art of rights.artifacts) {
      if (art.status === 'CLEARED') {
        expect(art.publicationEligibility).toBe(true);
        expect(art.appliedLicense).toBeTruthy();
        expect(art.rightsHolderConfirmed).toBe(true);
        expect(String(art.supportingAuthorization)).toMatch(/ODR-010/);
      }
      if (art.artifactId === 'ART-EXCL-PHASE11-RESTRICTED') {
        expect(art.status).toBe('EXCLUDED');
      }
      if (art.status === 'THIRD_PARTY') {
        expect(art.appliedLicense).toBeNull();
        expect(art.publicationEligibility).toBe(false);
      }
    }
  });

  it('applies split licenses without blanket root LICENSE', () => {
    expect(existsSync(resolve(root, 'LICENSE'))).toBe(false);
    expect(existsSync(resolve(root, 'LICENSE.md'))).toBe(false);
    expect(existsSync(resolve(root, 'LICENSE-APACHE-2.0'))).toBe(true);
    expect(existsSync(resolve(root, 'LICENSE-DOCUMENTATION'))).toBe(true);
    expect(existsSync(resolve(root, 'LICENSE-DATA'))).toBe(true);
    expect(existsSync(resolve(root, 'LICENSING.md'))).toBe(true);
    const licensing = readJson('docs/publication/phase-12/licensing-manifest.json');
    expect(licensing.rootLicense.present).toBe(false);
    for (const mapping of licensing.pathMappings) {
      if (mapping.rightsStatus === 'CLEARED') {
        expect(mapping.appliedSpdx).toBeTruthy();
      } else {
        expect(mapping.appliedSpdx).toBeNull();
      }
    }
  });

  it('inventory excludes restricted paths and matches content hashes', () => {
    const inv = readJson('docs/publication/phase-12/publication-package-inventory.json');
    expect(inv.files.length).toBeGreaterThan(100);
    expect(inv.publicReleaseAuthorized).toBe(true);
    for (const f of inv.files) {
      expect(f.path.includes('restricted/')).toBe(false);
    }
  });

  it('passes verify-publication-package script (positive)', () => {
    const result = spawnSync(process.execPath, ['labs/scripts/verify-publication-package.mjs'], {
      cwd: root,
      encoding: 'utf8',
    });
    expect(result.status, result.stderr || result.stdout).toBe(0);
  });

  it('fails when inventory hash is tampered (negative)', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'osa-pub-'));
    try {
      // Minimal copy of required registers + one file
      const rels = [
        'docs/publication/phase-12/publication-rights-register.json',
        'docs/publication/phase-12/licensing-manifest.json',
        'docs/publication/phase-12/publication-candidate-manifest.json',
        'docs/publication/phase-12/owner-decisions.json',
        'docs/publication/phase-12/publication-package-inventory.json',
        'docs/publication/phase-12/licenses/Apache-2.0.txt',
        'docs/publication/phase-12/licenses/CC-BY-4.0.txt',
        'docs/publication/phase-12/licenses/CC0-1.0.txt',
        'LICENSING.md',
        'LICENSE-APACHE-2.0',
        'LICENSE-DOCUMENTATION',
        'LICENSE-DATA',
        'NOTICE',
        'THIRD-PARTY-NOTICES',
      ];
      for (const rel of rels) {
        const dest = join(tmp, rel);
        mkdirSync(resolve(dest, '..'), { recursive: true });
        cpSync(resolve(root, rel), dest);
      }
      // Copy inventoried files referenced (may be many) — instead mutate inventory hash only
      const invPath = join(tmp, 'docs/publication/phase-12/publication-package-inventory.json');
      const inv = JSON.parse(readFileSync(invPath, 'utf8'));
      // Keep only README if present in inventory; create stub file with wrong hash expectation
      const stubRel = 'README.md';
      mkdirSync(tmp, { recursive: true });
      writeFileSync(join(tmp, stubRel), 'tampered-content\n');
      inv.files = [
        {
          path: stubRel,
          artifactId: inv.files.find((f: { artifactId: string }) => f.artifactId === 'ART-DOC-ROOT')?.artifactId || 'ART-DOC-ROOT',
          license: 'CC-BY-4.0',
          sha256: '0'.repeat(64),
        },
      ];
      writeFileSync(invPath, JSON.stringify(inv, null, 2));

      // Shrink candidate eligible to artifacts referenced
      const rights = JSON.parse(
        readFileSync(join(tmp, 'docs/publication/phase-12/publication-rights-register.json'), 'utf8'),
      );
      // Keep registers as-is; validation should fail on hash mismatch
      const result = validatePublicationPackage(tmp);
      expect(result.ok).toBe(false);
      expect(result.errors.some((e) => e.includes('hash mismatch'))).toBe(true);
      expect(result.errors.some((e) => e.includes('git ls-files failed'))).toBe(true);
      void rights;
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('fails when restricted path enters inventory (negative)', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'osa-pub-restr-'));
    try {
      const rels = [
        'docs/publication/phase-12/publication-rights-register.json',
        'docs/publication/phase-12/licensing-manifest.json',
        'docs/publication/phase-12/publication-candidate-manifest.json',
        'docs/publication/phase-12/owner-decisions.json',
        'docs/publication/phase-12/publication-package-inventory.json',
        'docs/publication/phase-12/licenses/Apache-2.0.txt',
        'docs/publication/phase-12/licenses/CC-BY-4.0.txt',
        'docs/publication/phase-12/licenses/CC0-1.0.txt',
        'LICENSING.md',
        'LICENSE-APACHE-2.0',
        'LICENSE-DOCUMENTATION',
        'LICENSE-DATA',
        'NOTICE',
        'THIRD-PARTY-NOTICES',
      ];
      for (const rel of rels) {
        const dest = join(tmp, rel);
        mkdirSync(resolve(dest, '..'), { recursive: true });
        cpSync(resolve(root, rel), dest);
      }
      const bad = 'docs/archive/phase-11/restricted/SENSITIVE-FINDINGS.local.md';
      mkdirSync(join(tmp, 'docs/archive/phase-11/restricted'), { recursive: true });
      writeFileSync(join(tmp, bad), 'secret\n');
      const invPath = join(tmp, 'docs/publication/phase-12/publication-package-inventory.json');
      const inv = JSON.parse(readFileSync(invPath, 'utf8'));
      const clearedId = (JSON.parse(
        readFileSync(join(tmp, 'docs/publication/phase-12/publication-rights-register.json'), 'utf8'),
      ).artifacts as { artifactId: string; status: string; appliedLicense: string }[]).find((a) => a.status === 'CLEARED')!;
      inv.files = [
        {
          path: bad,
          artifactId: clearedId.artifactId,
          license: clearedId.appliedLicense,
          sha256: 'a'.repeat(64),
        },
      ];
      writeFileSync(invPath, JSON.stringify(inv, null, 2));
      const result = validatePublicationPackage(tmp);
      expect(result.ok).toBe(false);
      expect(result.errors.some((e) => e.includes('restricted path'))).toBe(true);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('records hosting as the existing repository and v1.0.0 release authorization', () => {
    const candidate = readJson('docs/publication/phase-12/publication-candidate-manifest.json');
    const decisions = readJson('docs/publication/phase-12/owner-decisions.json');
    expect(candidate.hosting).toBe('EXISTING_GITHUB_REPOSITORY');
    expect(candidate.publicReleaseAuthorized).toBe(true);
    const odr013 = decisions.decisions.find((d: { decisionId: string }) => d.decisionId === 'ODR-013');
    expect(odr013.status).toBe('AUTHORIZED');
    expect(candidate.baseline).toBe('v1.0.0');
    const odr008 = decisions.decisions.find((d: { decisionId: string }) => d.decisionId === 'ODR-008');
    expect(odr008.status).toBe('AUTHORIZED_EXISTING_REPOSITORY');
    const odr010 = decisions.decisions.find((d: { decisionId: string }) => d.decisionId === 'ODR-010');
    expect(odr010.status).toBe('AUTHORIZED');
    const odr006 = decisions.decisions.find((d: { decisionId: string }) => d.decisionId === 'ODR-006');
    expect(odr006.status).toBe('AUTHORIZED_WITH_RESIDUAL_RISK');
    const odr012 = decisions.decisions.find((d: { decisionId: string }) => d.decisionId === 'ODR-012');
    expect(odr012.status).toBe('AUTHORIZED');
  });

  it('reconciles every tracked non-excluded file into the inventory', () => {
    const result = spawnSync(process.execPath, ['labs/scripts/verify-publication-package.mjs'], {
      cwd: root,
      encoding: 'utf8',
    });
    expect(result.status, result.stderr || result.stdout).toBe(0);
    expect(result.stdout).toContain('inventoryFiles=');
  });
});
