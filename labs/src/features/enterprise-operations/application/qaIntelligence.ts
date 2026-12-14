/**
 * E07 — QA Intelligence
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, QaAssessment } from '../domain/types';
import { assertPermission, audit, bumpVersion } from './governance';

export function assessInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  scores: Record<string, number>
): QaAssessment {
  assertPermission(state, 'qa.assess');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const interaction = state.interactions.find((i) => i.id === interactionId);
  if (!interaction || interaction.tenantId !== tenantId) {
    throw new Error('Interaction not in tenant');
  }
  if (interaction.status !== 'completed') {
    throw new Error('QA assessment requires a completed interaction');
  }
  const rubric = state.qaRubrics.find((r) => r.tenantId === tenantId);
  if (!rubric) throw new Error('No QA rubric for tenant');

  const weightSum = rubric.criteria.reduce((s, c) => s + c.weight, 0);
  if (!Number.isFinite(weightSum) || Math.abs(weightSum - 1) > 0.001) {
    throw new Error(`Rubric weights must sum to 1 (±0.001); got ${weightSum}`);
  }

  let overall = 0;
  const policyFlags: string[] = [];
  for (const c of rubric.criteria) {
    const s = scores[c.code];
    if (s == null || !Number.isFinite(s) || s < 0 || s > 100) {
      throw new Error(`Invalid score for ${c.code}`);
    }
    overall += s * c.weight;
    if (c.code === 'compliance' && s < 70) policyFlags.push('compliance_below_threshold');
    if (c.code === 'safety' && s < 80) policyFlags.push('safety_below_threshold');
  }
  for (const k of Object.keys(scores)) {
    if (!rubric.criteria.some((c) => c.code === k)) {
      throw new Error(`Unexpected score key ${k} not in rubric`);
    }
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
    at: nowIso(state),
    limitations:
      'Synthetic rubric scoring. Not a certified QA program. Single reviewer; not statistically powered.',
  };
  state.qaAssessments.push(assessment);
  bumpVersion(state);
  audit(state, 'qa_assessed', assessment.id, tenantId);
  return assessment;
}

export function qaCoverage(
  state: EnterpriseState,
  tenantId: string
): {
  completed: number;
  assessed: number;
  coverage: number | null;
} {
  assertPermission(state, 'qa.read');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const completed = state.interactions.filter(
    (i) => i.tenantId === tenantId && i.status === 'completed'
  );
  const assessedIds = new Set(
    state.qaAssessments
      .filter((a) => a.tenantId === tenantId && completed.some((i) => i.id === a.interactionId))
      .map((a) => a.interactionId)
  );
  return {
    completed: completed.length,
    assessed: assessedIds.size,
    coverage: completed.length === 0 ? null : assessedIds.size / completed.length,
  };
}
