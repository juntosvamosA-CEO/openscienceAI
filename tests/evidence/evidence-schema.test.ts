import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  ALL_EVIDENCE_REGISTERS,
  DIGITAL_HUB_EVIDENCE,
  HOSPITALITY_EVIDENCE,
  PORTFOLIO_EVIDENCE,
  PORTFOLIO_EVIDENCE_GAPS,
} from '../../src/content/evidenceCatalog';
import { parseEvidenceRegister } from '../../src/lib/evidenceValidation';

describe('Canonical evidence registers', () => {
  it('loads hospitality evidence with preserved historical IDs including 008/009', () => {
    const ids = HOSPITALITY_EVIDENCE.map((r) => r.id);
    expect(ids).toEqual([
      'EVID-HOSP-001',
      'EVID-HOSP-002',
      'EVID-HOSP-003',
      'EVID-HOSP-004',
      'EVID-HOSP-005',
      'EVID-HOSP-006',
      'EVID-HOSP-007',
      'EVID-HOSP-008',
      'EVID-HOSP-009',
    ]);
  });

  it('loads digital hub evidence with preserved IDs', () => {
    expect(DIGITAL_HUB_EVIDENCE.map((r) => r.id)).toEqual([
      'EVID-HUB-001',
      'EVID-HUB-002',
      'EVID-HUB-003',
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
      process.cwd(),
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
});
