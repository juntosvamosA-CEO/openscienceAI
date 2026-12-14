/**
 * E05 — Ticketing & Incident Lifecycle
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  EnterpriseState,
  Ticket,
  TicketPriority,
  TicketStatus,
} from '../domain/types';
import { assertPermission, audit, bumpVersion, restoreState, snapshotState } from './governance';

const PRIORITIES: TicketPriority[] = ['low', 'medium', 'high', 'critical'];

const TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  new: ['classified', 'assigned', 'escalated'],
  classified: ['assigned', 'escalated'],
  assigned: ['in_progress', 'escalated'],
  in_progress: ['resolved', 'escalated'],
  resolved: ['reopened', 'closed'],
  reopened: ['assigned', 'in_progress', 'escalated'],
  escalated: ['in_progress', 'resolved', 'closed'],
  closed: ['reopened'],
};

export function createTicket(
  state: EnterpriseState,
  input: {
    tenantId: string;
    subject: string;
    priority: TicketPriority;
    category: string;
    interactionId?: string;
  }
): Ticket {
  assertPermission(state, 'ticket.create');
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);
  if (!PRIORITIES.includes(input.priority)) {
    throw new Error(`Invalid ticket priority: ${input.priority}`);
  }
  if (!input.subject.trim()) throw new Error('subject required');
  const client = state.clients.find((c) => c.tenantId === input.tenantId);
  if (!client) throw new Error('No client for tenant');

  if (input.interactionId) {
    const interaction = state.interactions.find((i) => i.id === input.interactionId);
    if (!interaction || interaction.tenantId !== input.tenantId) {
      throw new Error('Cross-tenant or unknown interaction reference blocked');
    }
  }

  const now = nowIso(state);
  const ticket: Ticket = {
    id: nextEnterpriseId('TKT'),
    tenantId: input.tenantId,
    clientId: client.id,
    interactionId: input.interactionId,
    subject: input.subject,
    category: input.category,
    priority: input.priority,
    status: 'new',
    assigneeId: state.currentIdentity,
    createdAt: now,
    updatedAt: now,
    reopenCount: 0,
    contactCount: input.interactionId ? 1 : 0,
    syncStatus: 'pending',
    audit: [
      {
        at: now,
        actorRole: state.currentRole,
        action: 'created',
        detail: input.subject,
      },
    ],
  };
  state.tickets.push(ticket);
  bumpVersion(state);
  audit(state, 'ticket_created', ticket.id, input.tenantId);
  return ticket;
}

export function classifyTicket(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string,
  category: string,
  priority: TicketPriority,
  confidence: number
): Ticket {
  assertPermission(state, 'ticket.classify');
  if (!PRIORITIES.includes(priority)) throw new Error(`Invalid ticket priority: ${priority}`);
  if (!Number.isFinite(confidence) || confidence < 0 || confidence > 1) {
    throw new Error('confidence must be finite in [0,1]');
  }
  const prior = snapshotState(state);
  try {
    const ticket = requireTicket(state, tenantId, ticketId);
    ticket.category = category;
    ticket.priority = priority;
    ticket.classificationConfidence = confidence;
    transition(ticket, 'classified', state);
    bumpVersion(state);
    audit(state, 'ticket_classified', `${ticketId}:${category}:${priority}`, tenantId);
    return ticket;
  } catch (e) {
    restoreState(state, prior);
    throw e;
  }
}

export function updateTicketStatus(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string,
  status: TicketStatus
): Ticket {
  assertPermission(state, 'ticket.update_status');
  const prior = snapshotState(state);
  try {
    const ticket = requireTicket(state, tenantId, ticketId);
    transition(ticket, status, state);
    if (status === 'resolved') {
      ticket.resolvedAt = nowIso(state);
    }
    if (status === 'reopened') {
      ticket.reopenCount += 1;
      ticket.resolvedAt = undefined;
    }
    if (ticket.syncStatus === 'synced') {
      ticket.syncStatus = 'stale';
    }
    bumpVersion(state);
    audit(state, 'ticket_status', `${ticketId}→${status}`, tenantId);
    return ticket;
  } catch (e) {
    restoreState(state, prior);
    throw e;
  }
}

function requireTicket(state: EnterpriseState, tenantId: string, ticketId: string): Ticket {
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const ticket = state.tickets.find((t) => t.id === ticketId);
  if (!ticket) throw new Error(`Unknown ticket ${ticketId}`);
  if (ticket.tenantId !== tenantId) {
    throw new Error('Cross-tenant ticket access blocked');
  }
  const client = state.clients.find((c) => c.id === ticket.clientId);
  if (!client || client.tenantId !== tenantId) {
    throw new Error('Ticket client relationship violates tenant boundary');
  }
  return ticket;
}

function transition(ticket: Ticket, next: TicketStatus, state: EnterpriseState): void {
  const allowed = TRANSITIONS[ticket.status];
  if (!allowed.includes(next)) {
    throw new Error(`Invalid ticket transition ${ticket.status} → ${next}`);
  }
  ticket.status = next;
  ticket.updatedAt = nowIso(state);
  ticket.audit.push({
    at: ticket.updatedAt,
    actorRole: state.currentRole,
    action: next,
    detail: `status→${next}`,
  });
}

export { requireTicket };
