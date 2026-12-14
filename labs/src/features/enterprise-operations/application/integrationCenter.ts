/**
 * E13 — Integration Center
 * Distinguishes: accepted request → execution attempt → external delivery / retryable failure /
 * permanent failure / dead-letter. Local gateway success ≠ external SoR success.
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, ExternalSystemProjection, IntegrationEvent } from '../domain/types';
import { assertPermission, audit, bumpVersion } from './governance';
import { requireTicket } from './ticketing';

export const MAX_SYNC_ATTEMPTS = 3;

export interface SyncAttemptResult {
  /** Request was accepted into the outbox path */
  accepted: true;
  event: IntegrationEvent;
  projection: ExternalSystemProjection;
  /** External delivery outcome — independent of gateway acceptance */
  externalDelivery: 'delivered' | 'failed' | 'dead_letter' | 'retrying';
}

export function attemptItsmSync(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string
): SyncAttemptResult {
  assertPermission(state, 'integration.sync');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const ticket = requireTicket(state, tenantId, ticketId);
  const adapter = state.integrationAdapters.find(
    (a) => a.tenantId === tenantId && a.systemKind === 'itsm'
  );
  if (!adapter) throw new Error('No ITSM adapter for tenant');

  const now = nowIso(state);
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

  const priorAttempts = state.integrationEvents.filter(
    (e) =>
      e.relatedTicketId === ticketId &&
      e.tenantId === tenantId &&
      e.direction === 'outbound' &&
      e.kind === 'ticket.upsert'
  ).length;

  const event: IntegrationEvent = {
    id: nextEnterpriseId('IEV'),
    tenantId,
    adapterId: adapter.id,
    direction: 'outbound',
    kind: 'ticket.upsert',
    payloadSummary: `${ticketId} upsert attempt`,
    status: 'pending',
    attempts: priorAttempts + 1,
    createdAt: now,
    lastAttemptAt: now,
    relatedTicketId: ticketId,
  };

  if (!adapter.healthy) {
    if (event.attempts >= MAX_SYNC_ATTEMPTS) {
      event.status = 'dead_letter';
      event.deadLetterReason = `Max retries (${MAX_SYNC_ATTEMPTS}) exceeded — adapter unhealthy`;
      projection.status = 'failed';
      projection.lastError = event.deadLetterReason;
      ticket.syncStatus = 'failed';
      state.integrationEvents.push(event);
      bumpVersion(state);
      audit(state, 'itsm_sync_dead_letter', `${ticketId}:${event.id}`, tenantId);
      return { accepted: true, event, projection, externalDelivery: 'dead_letter' };
    }
    event.status = 'failed';
    event.deadLetterReason = 'Adapter unhealthy — retryable';
    projection.status = 'failed';
    projection.lastError = 'Adapter unhealthy — local ticket NOT marked externally synced';
    projection.updatedAt = now;
    ticket.syncStatus = 'failed';
    state.integrationEvents.push(event);
    bumpVersion(state);
    audit(state, 'itsm_sync_failed', `${ticketId}:${event.status}`, tenantId);
    return { accepted: true, event, projection, externalDelivery: 'failed' };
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
  return { accepted: true, event, projection, externalDelivery: 'delivered' };
}

/**
 * Controlled replay of failed/DLQ events. Does NOT bypass L4 approval —
 * callers must go through the tool gateway for integration.itsm_sync.
 * This helper only validates eligibility and delegates to attemptItsmSync.
 */
export function retryDeadLetter(
  state: EnterpriseState,
  tenantId: string,
  eventId: string
): SyncAttemptResult {
  assertPermission(state, 'integration.retry');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const event = state.integrationEvents.find((e) => e.id === eventId);
  if (!event || event.tenantId !== tenantId) throw new Error('Event not in tenant');
  if (event.status !== 'dead_letter' && event.status !== 'failed') {
    throw new Error('Only failed/dead_letter events can retry');
  }
  if (!event.relatedTicketId) throw new Error('No related ticket');
  // Mark original as replayed after a new attempt is created
  const result = attemptItsmSync(state, tenantId, event.relatedTicketId);
  event.status = 'replayed';
  return result;
}

export function controlledReplay(
  state: EnterpriseState,
  tenantId: string,
  eventId: string
): SyncAttemptResult {
  return retryDeadLetter(state, tenantId, eventId);
}
