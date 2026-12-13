/**
 * E13 — Integration Center
 * Synthetic CRM/ITSM adapters with outbox, retries, DLQ, reconciliation.
 * Failed external sync must NOT silently mark local action as completed in the SoR projection.
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, ExternalSystemProjection, IntegrationEvent } from '../domain/types';
import { assertRoleCanMutate, audit, bumpVersion } from './governance';
import { requireTicket } from './ticketing';

export function attemptItsmSync(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string
): { event: IntegrationEvent; projection: ExternalSystemProjection } {
  assertRoleCanMutate(state);
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const ticket = requireTicket(state, tenantId, ticketId);
  const adapter = state.integrationAdapters.find(
    (a) => a.tenantId === tenantId && a.systemKind === 'itsm'
  );
  if (!adapter) throw new Error('No ITSM adapter for tenant');

  const now = new Date().toISOString();
  let projection = state.externalProjections.find(
    (p) => p.tenantId === tenantId && p.localTicketId === ticketId && p.systemKind === 'itsm'
  );
  if (!projection) {
    projection = {
      id: nextEnterpriseId('EXT'),
      tenantId,
      systemKind: 'itsm',
      localTicketId: ticketId,
      status: 'pending',
      updatedAt: now,
    };
    state.externalProjections.push(projection);
  }

  const event: IntegrationEvent = {
    id: nextEnterpriseId('IEV'),
    tenantId,
    adapterId: adapter.id,
    direction: 'outbound',
    kind: 'ticket.upsert',
    payloadSummary: `${ticketId} upsert`,
    status: 'pending',
    attempts: 1,
    createdAt: now,
    lastAttemptAt: now,
    relatedTicketId: ticketId,
  };

  if (!adapter.healthy) {
    event.status = 'failed';
    event.deadLetterReason = 'Adapter unhealthy';
    projection.status = 'failed';
    projection.lastError = 'Adapter unhealthy — local ticket NOT marked externally synced';
    projection.updatedAt = now;
    ticket.syncStatus = 'failed';
    // Escalate to DLQ after 3 attempts on existing failed chain
    const priorFails = state.integrationEvents.filter(
      (e) => e.relatedTicketId === ticketId && (e.status === 'failed' || e.status === 'dead_letter')
    ).length;
    if (priorFails >= 2) {
      event.status = 'dead_letter';
      event.attempts = priorFails + 1;
      event.deadLetterReason = 'Max retries exceeded';
    }
    state.integrationEvents.push(event);
    bumpVersion(state);
    audit(state, 'itsm_sync_failed', `${ticketId}:${event.status}`, tenantId);
    return { event, projection };
  }

  event.status = 'delivered';
  projection.status = 'synced';
  projection.externalId = projection.externalId ?? `ITSM-${ticketId}`;
  projection.lastError = undefined;
  projection.updatedAt = now;
  ticket.syncStatus = 'synced';
  ticket.externalSystemRef = projection.externalId;
  adapter.lastSyncAt = now;
  state.integrationEvents.push(event);
  bumpVersion(state);
  audit(state, 'itsm_sync_ok', ticketId, tenantId);
  return { event, projection };
}

export function retryDeadLetter(state: EnterpriseState, tenantId: string, eventId: string): IntegrationEvent {
  assertRoleCanMutate(state);
  assertActiveTenant(state, tenantId);
  const event = state.integrationEvents.find((e) => e.id === eventId);
  if (!event || event.tenantId !== tenantId) throw new Error('Event not in tenant');
  if (event.status !== 'dead_letter' && event.status !== 'failed') {
    throw new Error('Only failed/dead_letter events can retry');
  }
  if (!event.relatedTicketId) throw new Error('No related ticket');
  const { event: next } = attemptItsmSync(state, tenantId, event.relatedTicketId);
  event.status = 'replayed';
  return next;
}

export function controlledReplay(
  state: EnterpriseState,
  tenantId: string,
  eventId: string
): IntegrationEvent {
  return retryDeadLetter(state, tenantId, eventId);
}
