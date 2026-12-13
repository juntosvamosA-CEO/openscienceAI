/**
 * E05 — Ticketing & Incident Lifecycle
 */
import { nextEnterpriseId } from '../domain/ids';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type {
  EnterpriseState,
  Ticket,
  TicketPriority,
  TicketStatus,
} from '../domain/types';
import { assertRoleCanMutate, audit, bumpVersion } from './governance';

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
  assertRoleCanMutate(state);
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);
  const client = state.clients.find((c) => c.tenantId === input.tenantId);
  if (!client) throw new Error('No client for tenant');

  const now = new Date().toISOString();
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
  assertRoleCanMutate(state);
  const ticket = requireTicket(state, tenantId, ticketId);
  ticket.category = category;
  ticket.priority = priority;
  ticket.classificationConfidence = confidence;
  transition(ticket, 'classified', state);
  bumpVersion(state);
  audit(state, 'ticket_classified', `${ticketId}:${category}:${priority}`, tenantId);
  return ticket;
}

export function updateTicketStatus(
  state: EnterpriseState,
  tenantId: string,
  ticketId: string,
  status: TicketStatus
): Ticket {
  assertRoleCanMutate(state);
  const ticket = requireTicket(state, tenantId, ticketId);
  transition(ticket, status, state);
  if (status === 'resolved') {
    ticket.resolvedAt = new Date().toISOString();
  }
  if (status === 'reopened') {
    ticket.reopenCount += 1;
    ticket.resolvedAt = undefined;
  }
  // Local status change does NOT imply external sync success
  if (ticket.syncStatus === 'synced') {
    ticket.syncStatus = 'stale';
  }
  bumpVersion(state);
  audit(state, 'ticket_status', `${ticketId}→${status}`, tenantId);
  return ticket;
}

function requireTicket(state: EnterpriseState, tenantId: string, ticketId: string): Ticket {
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const ticket = state.tickets.find((t) => t.id === ticketId);
  if (!ticket) throw new Error(`Unknown ticket ${ticketId}`);
  if (ticket.tenantId !== tenantId) {
    throw new Error('Cross-tenant ticket access blocked');
  }
  return ticket;
}

function transition(ticket: Ticket, next: TicketStatus, state: EnterpriseState): void {
  const allowed = TRANSITIONS[ticket.status];
  if (!allowed.includes(next)) {
    throw new Error(`Invalid ticket transition ${ticket.status} → ${next}`);
  }
  ticket.status = next;
  ticket.updatedAt = new Date().toISOString();
  ticket.audit.push({
    at: ticket.updatedAt,
    actorRole: state.currentRole,
    action: next,
    detail: `status→${next}`,
  });
}

export { requireTicket };
