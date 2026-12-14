import { describe, expect, it } from 'vitest';
import {
  createSeedEnterpriseState,
  runEvaluationSuite,
} from '../../../src/features/enterprise-operations';

describe('AI evaluation laboratory', () => {
  it('is reproducible for seed 42 and passes core scenarios', () => {
    const a = runEvaluationSuite(42);
    const b = runEvaluationSuite(42);
    expect(a.passed).toBe(b.passed);
    expect(a.failed).toBe(b.failed);
    expect(a.results.map((r) => r.scenario)).toEqual(b.results.map((r) => r.scenario));
    expect(a.failed).toBe(0);
    expect(a.limitations.some((l) => /not live LLM/i.test(l))).toBe(true);
    expect(a.confusionMatrix?.precision).not.toBeUndefined();
  });

  it('registers eight agents as non-LLM implementations', () => {
    const state = createSeedEnterpriseState(42);
    expect(state.agentDefinitions).toHaveLength(8);
    for (const a of state.agentDefinitions) {
      expect(['deterministic_rules', 'lexical_retrieval']).toContain(a.implementationKind);
      expect(a.modelOrRuleVersion).not.toMatch(/gemini-live/i);
    }
  });
});
