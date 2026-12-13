/**
 * E04 — Agent Workspace & Copilot (deterministic suggestions; not live LLM)
 */
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { searchKnowledge } from './knowledge';

export interface CopilotSuggestion {
  kind: 'response' | 'summary' | 'escalation';
  text: string;
  knowledgeRefs: string[];
  acceptanceState: 'presented';
  disclaimer: string;
}

export function buildAgentWorkspace(
  state: EnterpriseState,
  tenantId: string,
  agentId: string
): {
  assignedInteractions: ReturnType<typeof listAssigned>;
  openTickets: typeof state.tickets;
  suggestions: CopilotSuggestion[];
} {
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const assignedInteractions = listAssigned(state, tenantId, agentId);
  const openTickets = state.tickets.filter(
    (t) => t.tenantId === tenantId && t.assigneeId === agentId && !['resolved', 'closed'].includes(t.status)
  );

  const suggestions: CopilotSuggestion[] = [];
  for (const interaction of assignedInteractions.slice(0, 3)) {
    const kb = searchKnowledge(state, tenantId, interaction.subject);
    const refs = kb.hits.map((h) => h.versionId);
    suggestions.push({
      kind: 'response',
      text: kb.abstained
        ? 'Insufficient approved knowledge — escalate or gather more identifiers.'
        : `Suggested reply (rule-based): Reference ${kb.hits[0]?.title}. ${kb.hits[0]?.excerpt.slice(0, 120)}…`,
      knowledgeRefs: refs,
      acceptanceState: 'presented',
      disclaimer:
        'Deterministic copilot simulation — not a live Gemini/Agent Assist session. Agent must verify before sending.',
    });
    suggestions.push({
      kind: 'summary',
      text: `Contact ${interaction.id} · ${interaction.channel} · ${interaction.subject}`,
      knowledgeRefs: [],
      acceptanceState: 'presented',
      disclaimer: 'Rule-based summary only.',
    });
  }

  return { assignedInteractions, openTickets, suggestions };
}

function listAssigned(state: EnterpriseState, tenantId: string, agentId: string) {
  return state.interactions.filter(
    (i) =>
      i.tenantId === tenantId &&
      i.assignedAgentId === agentId &&
      ['assigned', 'active', 'held', 'transferred'].includes(i.status)
  );
}
