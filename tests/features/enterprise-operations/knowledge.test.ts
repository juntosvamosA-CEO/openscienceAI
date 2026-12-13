import { describe, expect, it } from 'vitest';
import {
  attemptToolFromRetrievedKnowledge,
  createSeedEnterpriseState,
  searchKnowledge,
  setIdentity,
  setTenant,
} from '../../../src/features/enterprise-operations';

describe('Knowledge & RAG integrity', () => {
  it('returns attributed approved current knowledge (lexical)', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const result = searchKnowledge(state, 'TEN-AURORA', 'order status portal');
    expect(result.retrievalKind).toBe('lexical');
    expect(result.abstained).toBe(false);
    expect(result.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-2')).toBe(true);
    expect(result.hits[0]?.sourceAttribution).toMatch(/Synthetic/);
    expect(result.disclaimer).toMatch(/not generative RAG/i);
  });

  it('excludes draft and retired versions', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const result = searchKnowledge(state, 'TEN-AURORA', 'order shipping refund billing');
    expect(result.hits.some((h) => h.versionId === 'KV-AUR-DRAFT-1')).toBe(false);
    expect(result.hits.some((h) => h.versionId === 'KV-AUR-OLD-1')).toBe(false);
    expect(result.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-1')).toBe(false);
  });

  it('abstains when evidence is insufficient', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const result = searchKnowledge(state, 'TEN-AURORA', 'quantum teleportation warranty zxqy');
    expect(result.abstained).toBe(true);
  });

  it('blocks tool invocation from retrieved injection text', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-SUP-B1');
    setTenant(state, 'TEN-BOREALIS');
    expect(() => attemptToolFromRetrievedKnowledge(state, 'KV-BOR-INJECT-1')).toThrow(
      /untrusted content|cannot authorize/i
    );
  });
});
