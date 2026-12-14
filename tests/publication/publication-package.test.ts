import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '../..');

function readJson(rel: string) {
  return JSON.parse(readFileSync(resolve(root, rel), 'utf8'));
}

describe('Phase 12 publication package (fail-closed)', () => {
  it('keeps approved publicationEligible empty of uncleared artifacts', () => {
    const candidate = readJson('docs/publication/phase-12/publication-candidate-manifest.json');
    const rights = readJson('docs/publication/phase-12/publication-rights-register.json');
    const byId = new Map(rights.artifacts.map((a: { artifactId: string; status: string }) => [a.artifactId, a]));

    expect(candidate.policy).toBe('fail-closed');
    expect(candidate.hosting).toBe('UNDECIDED');
    for (const id of candidate.publicationEligible) {
      expect(byId.get(id)?.status).toBe('CLEARED');
    }
    // Phase 12 intake: zero CLEARED → approved set must be empty
    const cleared = rights.artifacts.filter((a: { status: string }) => a.status === 'CLEARED');
    expect(cleared).toHaveLength(0);
    expect(candidate.publicationEligible).toEqual([]);
  });

  it('never auto-clears EMP or CON materials', () => {
    const rights = readJson('docs/publication/phase-12/publication-rights-register.json');
    for (const art of rights.artifacts) {
      if (art.materialClassification === 'EMP' || art.materialClassification === 'CON') {
        expect(art.status).not.toBe('CLEARED');
      }
    }
  });

  it('does not apply a blanket root LICENSE', () => {
    expect(existsSync(resolve(root, 'LICENSE'))).toBe(false);
    expect(existsSync(resolve(root, 'LICENSE.md'))).toBe(false);
    const licensing = readJson('docs/publication/phase-12/licensing-manifest.json');
    expect(licensing.rootLicense.present).toBe(false);
    for (const mapping of licensing.pathMappings) {
      expect(mapping.appliedSpdx).toBeNull();
    }
  });

  it('stages authentic official license texts', () => {
    for (const rel of [
      'docs/publication/phase-12/licenses/Apache-2.0.txt',
      'docs/publication/phase-12/licenses/CC-BY-4.0.txt',
      'docs/publication/phase-12/licenses/CC0-1.0.txt',
    ]) {
      const text = readFileSync(resolve(root, rel), 'utf8');
      expect(text.length).toBeGreaterThan(500);
    }
    const apache = readFileSync(resolve(root, 'docs/publication/phase-12/licenses/Apache-2.0.txt'), 'utf8');
    expect(apache).toContain('Apache License');
    expect(apache).toContain('Version 2.0');
  });

  it('passes verify-publication-package script', () => {
    const result = spawnSync(process.execPath, ['scripts/verify-publication-package.mjs'], {
      cwd: root,
      encoding: 'utf8',
    });
    expect(result.status, result.stderr || result.stdout).toBe(0);
  });
});
