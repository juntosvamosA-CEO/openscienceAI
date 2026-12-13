/**
 * E07 — QA Intelligence
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, QaAssessment } from '../domain/types';
import { assertRoleCanMutate, audit, bumpVersion } from './governance';

export function assessInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  scores: Record<string, number>
): QaAssessment {
  assertRoleCanMutate(state);
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const interaction = state.interactions.find((i) => i.id === interactionId);
  if (!interaction || interaction.tenantId !== tenantId) {
    throw new Error('Interaction not in tenant');
  }
  const rubric = state.qaRubrics.find((r) => r.tenantId === tenantId);
  if (!rubric) throw new Error('No QA rubric for tenant');

  let overall = 0;
  const policyFlags: string[] = [];
  for (const c of rubric.criteria) {
    const s = scores[c.code];
    if (s == null || s < 0 || s > 100) throw new Error(`Invalid score for ${c.code}`);
    overall += s * c.weight;
    if (c.code === 'compliance' && s < 70) policyFlags.push('compliance_below_threshold');
    if (c.code === 'safety' && s < 80) policyFlags.push('safety_below_threshold');
  }

  const assessment: QaAssessment = {
    id: nextEnterpriseId('QA'),
    tenantId,
    interactionId,
    rubricId: rubric.id,
    scores,
    overallScore: Math.round(overall * 10) / 10,
    policyFlags,
    coachingSuggestion:
      policyFlags.length > 0
        ? 'Schedule coaching on flagged criteria; do not use score for automated discipline.'
        : 'Maintain current practice; sample is single-reviewer.',
    reviewerId: state.currentIdentity,
    at: new Date().toISOString(),
    limitations:
      'Synthetic rubric scoring. Not a certified QA program. Single reviewer; not statistically powered.',
  };
  state.qaAssessments.push(assessment);
  bumpVersion(state);
  audit(state, 'qa_assessed', assessment.id, tenantId);
  return assessment;
}

export function qaCoverage(state: EnterpriseState, tenantId: string): {
  completed: number;
  assessed: number;
  coverage: number | null;
} {
  assertActiveTenant(state, tenantId);
  const completed = state.interactions.filter(
    (i) => i.tenantId === tenantId && i.status === 'completed'
  ).length;
  const assessed = state.qaAssessments.filter((a) => a.tenantId === tenantId).length;
  return {
    completed,
    assessed,
    coverage: completed === 0 ? null : assessed / completed,
  };
}
