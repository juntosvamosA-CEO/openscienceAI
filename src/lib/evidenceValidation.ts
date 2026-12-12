import type { EvidenceCategory, EvidenceRecord } from '../types/evidence';

export const EVIDENCE_CATEGORIES: readonly EvidenceCategory[] = [
  'Publicly Documented',
  'Directly Observed',
  'User-Reported',
  'Inferred',
  'Proposed',
  'Implemented in Prototype',
  'Tested',
  'Measured',
  'Not Verified',
] as const;

export interface EvidenceRegisterFile {
  caseStudyId?: string;
  scope?: string;
  schemaVersion: string;
  records: EvidenceRecord[];
  gaps?: Array<{
    id: string;
    description: string;
    priority: string;
    owner: string;
  }>;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isEvidenceCategory(value: unknown): value is EvidenceCategory {
  return typeof value === 'string' && (EVIDENCE_CATEGORIES as readonly string[]).includes(value);
}

function validateRecord(raw: unknown, index: number, seenIds: Set<string>): EvidenceRecord {
  if (!isObject(raw)) {
    throw new Error(`Evidence record at index ${index} must be an object`);
  }

  const id = raw.id;
  if (typeof id !== 'string' || !/^EVID-[A-Z]+-\d{3}$/.test(id)) {
    throw new Error(`Evidence record at index ${index} has invalid id: ${String(id)}`);
  }
  if (seenIds.has(id)) {
    throw new Error(`Duplicate evidence id: ${id}`);
  }
  seenIds.add(id);

  if (typeof raw.claim !== 'string' || raw.claim.trim().length === 0) {
    throw new Error(`${id}: claim must be a non-empty string`);
  }
  if (!isEvidenceCategory(raw.category)) {
    throw new Error(`${id}: invalid epistemic category: ${String(raw.category)}`);
  }
  if (typeof raw.context !== 'string' || raw.context.trim().length === 0) {
    throw new Error(`${id}: context (provenance) must be a non-empty string`);
  }
  if (typeof raw.verificationMethod !== 'string' || raw.verificationMethod.trim().length === 0) {
    throw new Error(`${id}: verificationMethod must be a non-empty string`);
  }
  if (typeof raw.testedInCi !== 'boolean') {
    throw new Error(`${id}: testedInCi must be a boolean`);
  }
  if (raw.artifactRef !== undefined && typeof raw.artifactRef !== 'string') {
    throw new Error(`${id}: artifactRef must be a string when present`);
  }
  if (raw.notes !== undefined && typeof raw.notes !== 'string') {
    throw new Error(`${id}: notes must be a string when present`);
  }

  const record: EvidenceRecord = {
    id,
    claim: raw.claim,
    category: raw.category,
    context: raw.context,
    verificationMethod: raw.verificationMethod,
    testedInCi: raw.testedInCi,
  };
  if (typeof raw.artifactRef === 'string') {
    record.artifactRef = raw.artifactRef;
  }
  if (typeof raw.notes === 'string') {
    record.notes = raw.notes;
  }
  return record;
}

/**
 * Runtime validation for canonical evidence.json payloads.
 * Ensures unique IDs, epistemic classifications, and provenance fields.
 */
export function parseEvidenceRegister(raw: unknown, expectedCaseStudyId?: string): EvidenceRegisterFile {
  if (!isObject(raw)) {
    throw new Error('Evidence register must be a JSON object');
  }
  if (typeof raw.schemaVersion !== 'string' || raw.schemaVersion.trim().length === 0) {
    throw new Error('Evidence register requires schemaVersion');
  }
  if (!Array.isArray(raw.records) || raw.records.length === 0) {
    throw new Error('Evidence register requires a non-empty records array');
  }

  if (expectedCaseStudyId !== undefined) {
    if (raw.caseStudyId !== expectedCaseStudyId) {
      throw new Error(
        `Expected caseStudyId "${expectedCaseStudyId}", received "${String(raw.caseStudyId)}"`
      );
    }
  }

  const seenIds = new Set<string>();
  const records = raw.records.map((item, index) => validateRecord(item, index, seenIds));

  const result: EvidenceRegisterFile = {
    schemaVersion: raw.schemaVersion,
    records,
  };
  if (typeof raw.caseStudyId === 'string') {
    result.caseStudyId = raw.caseStudyId;
  }
  if (typeof raw.scope === 'string') {
    result.scope = raw.scope;
  }
  if (Array.isArray(raw.gaps)) {
    result.gaps = raw.gaps.map((gap, index) => {
      if (!isObject(gap)) {
        throw new Error(`Gap at index ${index} must be an object`);
      }
      if (typeof gap.id !== 'string' || typeof gap.description !== 'string') {
        throw new Error(`Gap at index ${index} is missing id/description`);
      }
      return {
        id: gap.id,
        description: gap.description,
        priority: String(gap.priority ?? 'Unspecified'),
        owner: String(gap.owner ?? 'Unspecified'),
      };
    });
  }

  return result;
}

export function assertUniqueAcrossRegisters(registers: EvidenceRegisterFile[]): void {
  const seen = new Set<string>();
  for (const register of registers) {
    for (const record of register.records) {
      if (seen.has(record.id)) {
        throw new Error(`Duplicate evidence id across registers: ${record.id}`);
      }
      seen.add(record.id);
    }
  }
}

/**
 * Resolve a repository-relative artifact reference.
 * Fragments after `#` (e.g. package.json#scripts.test) are ignored for existence checks.
 */
export function resolveArtifactPath(artifactRef: string): string {
  return artifactRef.split('#')[0] ?? artifactRef;
}

/**
 * Structural check only: referenced paths exist on disk.
 * Does NOT elevate an operational claim to "verified" — epistemic category remains authoritative.
 */
export function assertArtifactRefsExist(
  records: EvidenceRecord[],
  exists: (relativePath: string) => boolean
): void {
  for (const record of records) {
    if (!record.artifactRef) continue;
    const path = resolveArtifactPath(record.artifactRef);
    if (!path) {
      throw new Error(`${record.id}: artifactRef is empty after normalization`);
    }
    if (!exists(path)) {
      throw new Error(`${record.id}: artifactRef does not exist in repository: ${path}`);
    }
  }
}

/**
 * Extract EVID-* identifiers from a human index markdown file.
 */
export function extractEvidenceIdsFromMarkdown(markdown: string): string[] {
  const matches = markdown.match(/EVID-[A-Z]+-\d{3}/g) ?? [];
  return [...new Set(matches)];
}

/**
 * Ensure every canonical record ID appears in the human index, and the index
 * does not introduce unknown claim IDs for the same register scope.
 */
export function assertIndexConsistentWithCanonical(
  canonicalIds: string[],
  indexIds: string[],
  options?: { allowExtraIndexIds?: RegExp }
): void {
  const canonical = new Set(canonicalIds);
  const index = new Set(indexIds);

  for (const id of canonical) {
    if (!index.has(id)) {
      throw new Error(`Human evidence index missing canonical id: ${id}`);
    }
  }

  for (const id of index) {
    if (canonical.has(id)) continue;
    if (options?.allowExtraIndexIds?.test(id)) continue;
    throw new Error(`Human evidence index references unknown id: ${id}`);
  }
}
