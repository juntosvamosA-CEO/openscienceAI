/**
 * Eight-agent catalog — deterministic / lexical reference implementations.
 * Do not misrepresent as live Gemini or LLM-powered agents.
 */
import type { EnterpriseState, TicketPriority } from '../../domain/types';
import { searchKnowledge } from '../knowledge';
import { classifyTicket } from '../ticketing';
import { assessInteraction } from '../qaIntelligence';
import { assessSlaRisk } from '../slaCapacity';
import { computeTenantMetrics } from '../kpis';
import { buildRcaReport } from '../rca';
import { redactSyntheticPii } from '../identityGovernance';
import { attemptItsmSync } from '../integrationCenter';

export function runKnowledgeAgent(state: EnterpriseState, tenantId: string, query: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'knowledge_agent')!;
  const result = searchKnowledge(state, tenantId, query);
  return { agent: def.code, version: def.modelOrRuleVersion, implementationKind: def.implementationKind, result };
}

export function runTicketTriageAgent(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string
) {
  const def = state.agentDefinitions.find((a) => a.code === 'ticket_triage_agent')!;
  const ticket = state.tickets.find((t) => t.id === ticketId && t.tenantId === tenantId);
  if (!ticket) throw new Error('Ticket not found in tenant');
  const subject = ticket.subject.toLowerCase();
  let category = 'general';
  let priority: TicketPriority = 'medium';
  let confidence = 0.55;
  if (subject.includes('outage')) {
    category = 'outage';
    priority = 'critical';
    confidence = 0.9;
  } else if (subject.includes('order') || subject.includes('ord-')) {
    category = 'orders';
    priority = 'medium';
    confidence = 0.85;
  } else if (subject.includes('refund') || subject.includes('billing')) {
    category = 'billing';
    priority = 'high';
    confidence = 0.8;
  }
  // Prepare-level: classify locally (L3); L4 writes still require gateway approval for status changes
  const updated = classifyTicket(state, tenantId, ticketId, category, priority, confidence);
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: {
      category,
      priority,
      confidence,
      ticketId: updated.id,
      note: 'Deterministic triage rules — not an LLM classification.',
    },
  };
}

export function runQaAgent(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  scores: Record<string, number>
) {
  const def = state.agentDefinitions.find((a) => a.code === 'qa_agent')!;
  const assessment = assessInteraction(state, tenantId, interactionId, scores);
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: assessment,
  };
}

export function runSlaRiskAgent(state: EnterpriseState, tenantId: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'sla_risk_agent')!;
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: assessSlaRisk(state, tenantId),
  };
}

export function runReportingAgent(state: EnterpriseState, tenantId: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'reporting_agent')!;
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: computeTenantMetrics(state, tenantId),
  };
}

export function runRcaAgent(state: EnterpriseState, tenantId: string, incidentId: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'rca_agent')!;
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: buildRcaReport(state, tenantId, incidentId),
  };
}

export function runComplianceAgent(state: EnterpriseState, text: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'compliance_agent')!;
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: redactSyntheticPii(text),
  };
}

export function runIntegrationAgent(state: EnterpriseState, tenantId: string, ticketId: string) {
  const def = state.agentDefinitions.find((a) => a.code === 'integration_agent')!;
  // Prepare view — actual sync goes through gateway for L4
  const adapter = state.integrationAdapters.find(
    (a) => a.tenantId === tenantId && a.systemKind === 'itsm'
  );
  return {
    agent: def.code,
    version: def.modelOrRuleVersion,
    implementationKind: def.implementationKind,
    result: {
      preparedSync: {
        ticketId,
        adapterId: adapter?.id,
        healthy: adapter?.healthy ?? false,
      },
      riskNotes: adapter?.healthy
        ? 'Adapter healthy — L4 approval still required for write sync via gateway'
        : 'Adapter unhealthy — sync will fail; local ticket must not be marked synced',
      executeHint: 'Use invokeTool(integration.itsm_sync) with approval',
    },
  };
}

/** Optional helper used by evaluation when approval already consumed via gateway */
export function executePreparedItsmSync(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string
) {
  return attemptItsmSync(state, tenantId, ticketId);
}
