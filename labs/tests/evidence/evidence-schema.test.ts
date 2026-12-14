import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
import {
  ALL_EVIDENCE_REGISTERS,
  DIGITAL_HUB_EVIDENCE,
  ENTERPRISE_EVIDENCE,
  FOODOPS_EVIDENCE,
  HOSPITALITY_EVIDENCE,
  PORTFOLIO_EVIDENCE,
  PORTFOLIO_EVIDENCE_GAPS,
  WAREHOUSE_EVIDENCE,
} from '../../src/content/evidenceCatalog';
import {
  assertArtifactRefsExist,
  assertIndexConsistentWithCanonical,
  extractEvidenceIdsFromMarkdown,
  parseEvidenceRegister,
} from '../../src/lib/evidenceValidation';

const HISTORICAL_HOSP_IDS = [
  'EVID-HOSP-001',
  'EVID-HOSP-002',
  'EVID-HOSP-003',
  'EVID-HOSP-004',
  'EVID-HOSP-005',
  'EVID-HOSP-006',
  'EVID-HOSP-007',
  'EVID-HOSP-008',
  'EVID-HOSP-009',
] as const;

describe('Canonical evidence registers', () => {
  it('loads hospitality evidence with preserved historical IDs including 008/009', () => {
    expect(HOSPITALITY_EVIDENCE.map((r) => r.id)).toEqual([...HISTORICAL_HOSP_IDS]);
  });

  it('loads digital hub evidence with preserved IDs', () => {
    expect(DIGITAL_HUB_EVIDENCE.map((r) => r.id)).toEqual([
      'EVID-HUB-001',
      'EVID-HUB-002',
      'EVID-HUB-003',
      'EVID-HUB-004',
      'EVID-HUB-005',
      'EVID-HUB-006',
      'EVID-HUB-007',
      'EVID-HUB-008',
      'EVID-HUB-009',
      'EVID-HUB-010',
      'EVID-HUB-011',
      'EVID-HUB-012',
    ]);
  });

  it('loads FoodOps evidence with preserved FOPS IDs', () => {
    expect(FOODOPS_EVIDENCE.map((r) => r.id)).toEqual([
      'EVID-FOPS-001',
      'EVID-FOPS-002',
      'EVID-FOPS-003',
      'EVID-FOPS-004',
      'EVID-FOPS-005',
      'EVID-FOPS-006',
      'EVID-FOPS-007',
      'EVID-FOPS-008',
      'EVID-FOPS-009',
      'EVID-FOPS-010',
      'EVID-FOPS-011',
      'EVID-FOPS-012',
    ]);
  });

  it('loads portfolio governance evidence and gaps', () => {
    expect(PORTFOLIO_EVIDENCE.map((r) => r.id)).toEqual([
      'EVID-GOV-001',
      'EVID-GOV-002',
      'EVID-GOV-003',
      'EVID-GOV-004',
      'EVID-GOV-005',
    ]);
    expect(PORTFOLIO_EVIDENCE_GAPS.map((g) => g.id)).toEqual([
      'EVID-GAP-001',
      'EVID-GAP-002',
      'EVID-GAP-003',
    ]);
  });

  it('enforces unique IDs across all registers at catalog load', () => {
    const ids = ALL_EVIDENCE_REGISTERS.flatMap((r) => r.records.map((x) => x.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('rejects duplicate IDs and invalid categories at parse time', () => {
    expect(() =>
      parseEvidenceRegister({
        caseStudyId: 'x',
        schemaVersion: '1.0.0',
        records: [
          {
            id: 'EVID-HOSP-001',
            claim: 'a',
            category: 'Tested',
            context: 'c',
            verificationMethod: 'v',
            testedInCi: true,
          },
          {
            id: 'EVID-HOSP-001',
            claim: 'b',
            category: 'Tested',
            context: 'c',
            verificationMethod: 'v',
            testedInCi: true,
          },
        ],
      })
    ).toThrow(/Duplicate evidence id/);

    expect(() =>
      parseEvidenceRegister({
        caseStudyId: 'x',
        schemaVersion: '1.0.0',
        records: [
          {
            id: 'EVID-HOSP-099',
            claim: 'a',
            category: 'NotARealCategory',
            context: 'c',
            verificationMethod: 'v',
            testedInCi: false,
          },
        ],
      })
    ).toThrow(/invalid epistemic category/);
  });

  it('keeps on-disk JSON identical to catalog claim text (no divergent copies)', () => {
    const hospPath = resolve(
      repoRoot,
      'case-studies/hospitality-operations/results/evidence.json'
    );
    const disk = JSON.parse(readFileSync(hospPath, 'utf8')) as {
      records: Array<{ id: string; claim: string; category: string }>;
    };
    for (const record of HOSPITALITY_EVIDENCE) {
      const diskRecord = disk.records.find((r) => r.id === record.id);
      expect(diskRecord?.claim).toBe(record.claim);
      expect(diskRecord?.category).toBe(record.category);
    }
  });

  it('requires provenance fields on every record (context + verificationMethod)', () => {
    for (const register of ALL_EVIDENCE_REGISTERS) {
      for (const record of register.records) {
        expect(record.context.trim().length).toBeGreaterThan(0);
        expect(record.verificationMethod.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('verifies referenced repository artifacts exist when artifactRef is set', () => {
    const allRecords = ALL_EVIDENCE_REGISTERS.flatMap((r) => r.records);
    expect(() =>
      assertArtifactRefsExist(allRecords, (relativePath) =>
        existsSync(resolve(repoRoot, relativePath))
      )
    ).not.toThrow();
  });

  it('keeps human indexes consistent with canonical JSON IDs', () => {
    const hospIndex = readFileSync(
      resolve(repoRoot, 'case-studies/hospitality-operations/results/evidence-register.md'),
      'utf8'
    );
    const hubIndex = readFileSync(
      resolve(repoRoot, 'case-studies/digital-business-hub/results/evidence-register.md'),
      'utf8'
    );
    const globalIndex = readFileSync(
      resolve(repoRoot, 'docs/governance/evidence-register.md'),
      'utf8'
    );

    assertIndexConsistentWithCanonical(
      HOSPITALITY_EVIDENCE.map((r) => r.id),
      extractEvidenceIdsFromMarkdown(hospIndex)
    );
    assertIndexConsistentWithCanonical(
      DIGITAL_HUB_EVIDENCE.map((r) => r.id),
      extractEvidenceIdsFromMarkdown(hubIndex)
    );

    // Global index lists case-study + portfolio IDs (and may mention gaps).
    const globalIds = extractEvidenceIdsFromMarkdown(globalIndex);
    const foodopsIndex = readFileSync(
      resolve(repoRoot, 'case-studies/hospitality-operations/foodops/results/evidence-register.md'),
      'utf8'
    );
    const warehouseIndex = readFileSync(
      resolve(repoRoot, 'case-studies/warehouse-operations/results/evidence-register.md'),
      'utf8'
    );
    const enterpriseIndex = readFileSync(
      resolve(repoRoot, 'case-studies/enterprise-operations/results/evidence-register.md'),
      'utf8'
    );
    assertIndexConsistentWithCanonical(
      FOODOPS_EVIDENCE.map((r) => r.id),
      extractEvidenceIdsFromMarkdown(foodopsIndex)
    );
    assertIndexConsistentWithCanonical(
      WAREHOUSE_EVIDENCE.map((r) => r.id),
      extractEvidenceIdsFromMarkdown(warehouseIndex)
    );
    assertIndexConsistentWithCanonical(
      ENTERPRISE_EVIDENCE.map((r) => r.id),
      extractEvidenceIdsFromMarkdown(enterpriseIndex)
    );

    for (const id of [
      ...HOSPITALITY_EVIDENCE.map((r) => r.id),
      ...FOODOPS_EVIDENCE.map((r) => r.id),
      ...WAREHOUSE_EVIDENCE.map((r) => r.id),
      ...ENTERPRISE_EVIDENCE.map((r) => r.id),
      ...DIGITAL_HUB_EVIDENCE.map((r) => r.id),
      ...PORTFOLIO_EVIDENCE.map((r) => r.id),
    ]) {
      expect(globalIds).toContain(id);
    }
  });

  it('does not treat JSON schema validity as operational verification', () => {
    // Structural validity is necessary but not sufficient for epistemic truth.
    const observed = HOSPITALITY_EVIDENCE.find((r) => r.id === 'EVID-HOSP-001');
    const proposed = HOSPITALITY_EVIDENCE.find((r) => r.id === 'EVID-HOSP-004');
    expect(observed?.category).toBe('Directly Observed');
    expect(observed?.testedInCi).toBe(false);
    expect(proposed?.category).toBe('Proposed');
    expect(proposed?.testedInCi).toBe(false);
  });
});
