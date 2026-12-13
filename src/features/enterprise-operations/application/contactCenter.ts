/**
 * E03 — Contact Center Operations (synthetic voice/chat; no real telephony)
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  EnterpriseState,
  Interaction,
  InteractionChannel,
  InteractionStatus,
} from '../domain/types';
import { assertRoleCanMutate, audit, bumpVersion } from './governance';

export function enqueueInteraction(
  state: EnterpriseState,
  input: {
    tenantId: string;
    queueId: string;
    channel: InteractionChannel;
    subject: string;
    language: string;
  }
): Interaction {
  assertRoleCanMutate(state);
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);
  const queue = state.queues.find((q) => q.id === input.queueId);
  if (!queue || queue.tenantId !== input.tenantId) throw new Error('Queue not in tenant');

  const interaction: Interaction = {
    id: nextEnterpriseId('INT'),
    tenantId: input.tenantId,
    queueId: input.queueId,
    channel: input.channel,
    status: 'queued',
    startedAt: new Date().toISOString(),
    abandoned: false,
    transferred: false,
    escalated: false,
    subject: input.subject,
    language: input.language,
  };
  state.interactions.push(interaction);
  bumpVersion(state);
  audit(state, 'interaction_enqueued', interaction.id, input.tenantId);
  return interaction;
}

export function assignInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  agentId: string
): Interaction {
  assertRoleCanMutate(state);
  const interaction = requireInteraction(state, tenantId, interactionId);
  const agent = state.agents.find((a) => a.id === agentId);
  if (!agent || !agent.tenantIds.includes(tenantId)) {
    throw new Error('Agent not authorized for tenant');
  }
  if (!['queued', 'held'].includes(interaction.status)) {
    throw new Error(`Cannot assign from status ${interaction.status}`);
  }
  interaction.status = 'assigned';
  interaction.assignedAgentId = agentId;
  interaction.assignedAt = new Date().toISOString();
  bumpVersion(state);
  audit(state, 'interaction_assigned', `${interactionId}→${agentId}`, tenantId);
  return interaction;
}

export function startInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (interaction.status !== 'assigned') throw new Error('Must be assigned before active');
  interaction.status = 'active';
  bumpVersion(state);
  return interaction;
}

export function completeInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  opts: { handleTimeSec: number; acwSec: number; firstContactResolved?: boolean }
): Interaction {
  assertRoleCanMutate(state);
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (!['active', 'assigned', 'transferred'].includes(interaction.status)) {
    throw new Error(`Cannot complete from ${interaction.status}`);
  }
  interaction.status = 'completed';
  interaction.endedAt = new Date().toISOString();
  interaction.handleTimeSec = opts.handleTimeSec;
  interaction.acwSec = opts.acwSec;
  interaction.firstContactResolved = opts.firstContactResolved;
  interaction.abandoned = false;
  bumpVersion(state);
  audit(state, 'interaction_completed', interactionId, tenantId);
  return interaction;
}

export function abandonInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (!['queued', 'assigned'].includes(interaction.status)) {
    throw new Error('Only queued/assigned can abandon');
  }
  interaction.status = 'abandoned';
  interaction.abandoned = true;
  interaction.endedAt = new Date().toISOString();
  bumpVersion(state);
  audit(state, 'interaction_abandoned', interactionId, tenantId);
  return interaction;
}

export function transferInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string,
  toAgentId: string
): Interaction {
  const interaction = requireInteraction(state, tenantId, interactionId);
  const agent = state.agents.find((a) => a.id === toAgentId);
  if (!agent || !agent.tenantIds.includes(tenantId)) throw new Error('Target agent not in tenant');
  interaction.transferred = true;
  interaction.status = 'transferred';
  interaction.assignedAgentId = toAgentId;
  bumpVersion(state);
  audit(state, 'interaction_transferred', `${interactionId}→${toAgentId}`, tenantId);
  return interaction;
}

export function escalateInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  const interaction = requireInteraction(state, tenantId, interactionId);
  interaction.escalated = true;
  interaction.status = 'escalated';
  bumpVersion(state);
  audit(state, 'interaction_escalated', interactionId, tenantId);
  return interaction;
}

function requireInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const interaction = state.interactions.find((i) => i.id === interactionId);
  if (!interaction) throw new Error(`Unknown interaction ${interactionId}`);
  if (interaction.tenantId !== tenantId) throw new Error('Cross-tenant interaction access blocked');
  return interaction;
}

export function queueDepth(state: EnterpriseState, tenantId: string, queueId: string): number {
  return state.interactions.filter(
    (i) => i.tenantId === tenantId && i.queueId === queueId && i.status === 'queued'
  ).length;
}

export type { InteractionStatus };
