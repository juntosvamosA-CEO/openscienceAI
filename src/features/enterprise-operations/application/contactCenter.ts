/**
 * E03 — Contact Center Operations (synthetic voice/chat; no real telephony)
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertNonNegativeFinite, nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  EnterpriseState,
  Interaction,
  InteractionChannel,
  InteractionStatus,
} from '../domain/types';
import { assertPermission, audit, bumpVersion, restoreState, snapshotState } from './governance';

const COMPLETE_FROM: InteractionStatus[] = ['active', 'assigned', 'transferred'];
const TRANSFER_FROM: InteractionStatus[] = ['active', 'assigned'];
const ESCALATE_FROM: InteractionStatus[] = ['active', 'assigned', 'transferred'];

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
  assertPermission(state, 'interaction.enqueue');
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);
  const queue = state.queues.find((q) => q.id === input.queueId);
  if (!queue || queue.tenantId !== input.tenantId) throw new Error('Queue not in tenant');
  if (queue.channel !== input.channel) {
    throw new Error(`Channel ${input.channel} does not match queue ${queue.id}`);
  }

  const interaction: Interaction = {
    id: nextEnterpriseId('INT'),
    tenantId: input.tenantId,
    queueId: input.queueId,
    channel: input.channel,
    status: 'queued',
    startedAt: nowIso(state),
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
  assertPermission(state, 'interaction.assign');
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
  interaction.assignedAt = nowIso(state);
  bumpVersion(state);
  audit(state, 'interaction_assigned', `${interactionId}→${agentId}`, tenantId);
  return interaction;
}

export function startInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  assertPermission(state, 'interaction.mutate');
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
  assertPermission(state, 'interaction.mutate');
  assertNonNegativeFinite(opts.handleTimeSec, 'handleTimeSec');
  assertNonNegativeFinite(opts.acwSec, 'acwSec');
  const prior = snapshotState(state);
  try {
    const interaction = requireInteraction(state, tenantId, interactionId);
    if (!COMPLETE_FROM.includes(interaction.status)) {
      throw new Error(`Cannot complete from ${interaction.status}`);
    }
    interaction.status = 'completed';
    interaction.endedAt = nowIso(state);
    interaction.handleTimeSec = opts.handleTimeSec;
    interaction.acwSec = opts.acwSec;
    interaction.firstContactResolved = opts.firstContactResolved;
    interaction.abandoned = false;
    bumpVersion(state);
    audit(state, 'interaction_completed', interactionId, tenantId);
    return interaction;
  } catch (e) {
    restoreState(state, prior);
    throw e;
  }
}

export function abandonInteraction(
  state: EnterpriseState,
  tenantId: string,
  interactionId: string
): Interaction {
  assertPermission(state, 'interaction.mutate');
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (!['queued', 'assigned'].includes(interaction.status)) {
    throw new Error('Only queued/assigned can abandon');
  }
  interaction.status = 'abandoned';
  interaction.abandoned = true;
  interaction.endedAt = nowIso(state);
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
  assertPermission(state, 'interaction.mutate');
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (!TRANSFER_FROM.includes(interaction.status)) {
    throw new Error(`Cannot transfer from ${interaction.status}`);
  }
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
  assertPermission(state, 'interaction.mutate');
  const interaction = requireInteraction(state, tenantId, interactionId);
  if (!ESCALATE_FROM.includes(interaction.status)) {
    throw new Error(`Cannot escalate from ${interaction.status}`);
  }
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
  assertPermission(state, 'metrics.read');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const queue = state.queues.find((q) => q.id === queueId);
  if (!queue || queue.tenantId !== tenantId) throw new Error('Queue not in tenant');
  return state.interactions.filter(
    (i) => i.tenantId === tenantId && i.queueId === queueId && i.status === 'queued'
  ).length;
}

export type { InteractionStatus };
