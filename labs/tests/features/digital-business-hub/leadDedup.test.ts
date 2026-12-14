import { describe, it, expect, beforeAll } from 'vitest';
import {
  dedupeLeads,
  normalizeEmail,
  resolveDuplicateContacts,
} from '../../../src/features/digital-business-hub/leadDedup.ts';
import { loadSyntheticHubFromCsv } from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';

describe('Lead and contact deduplication', () => {
  beforeAll(async () => {
    await loadSyntheticHubFromCsv();
  });

  it('normalizes email case-insensitively', () => {
    expect(normalizeEmail('Julien.Moreau@EXAMPLE.INVALID')).toBe('julien.moreau@example.invalid');
  });

  it('groups duplicate Julien contacts with earliest survivor', async () => {
    const { contacts, leads } = await loadSyntheticHubFromCsv();
    const groups = resolveDuplicateContacts(contacts);
    const julien = groups.find((g) => g.normalized_email === 'julien.moreau@example.invalid');
    expect(julien).toBeDefined();
    expect(julien!.survivor_id).toBe('HEL-CNT-002');
    expect(julien!.merged_ids).toContain('HEL-CNT-016');

    const leadResult = dedupeLeads(leads, contacts);
    expect(leadResult.duplicate_leads.some((d) => d.reason === 'explicit_duplicate_of')).toBe(true);
  });
});