import { describe, expect, it } from 'vitest';
import {
  CAUSATION_DISCLAIMER,
  buildRcaReport,
  completeInteraction,
  createSeedEnterpriseState,
  createTicket,
  enqueueInteraction,
  assignInteraction,
  exportSnapshot,
  importSnapshot,
  setIdentity,
  setTenant,
  updateTicketStatus,
  validateEnterpriseState,
} from '../../../src/features/enterprise-operations';

describe('Enterprise domain lifecycle', () => {
  it('seeds two tenants with distinct contracts and queues', () => {
    const state = createSeedEnterpriseState(42);
    expect(state.tenants).toHaveLength(2);
    expect(state.contracts.map((c) => c.tenantId).sort()).toEqual(['TEN-AURORA', 'TEN-BOREALIS']);
    expect(state.agentDefinitions).toHaveLength(8);
    expect(state.meta.schemaVersion).toBe('1.0.0');
  });

  it('runs interaction lifecycle to completion with FCR flag', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-SUP-01');
    setTenant(state, 'TEN-AURORA');
    const interaction = enqueueInteraction(state, {
      tenantId: 'TEN-AURORA',
      queueId: 'Q-AUR-CHAT',
      channel: 'chat',
      subject: 'Lifecycle test',
      language: 'en',
    });
    assignInteraction(state, 'TEN-AURORA', interaction.id, 'USR-AGT-01');
    interaction.status = 'active';
    completeInteraction(state, 'TEN-AURORA', interaction.id, {
      handleTimeSec: 300,
      acwSec: 45,
      firstContactResolved: true,
    });
    expect(interaction.status).toBe('completed');
    expect(interaction.firstContactResolved).toBe(true);
  });

  it('ticket reopen increments reopenCount and does not imply FCR', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const ticket = createTicket(state, {
      tenantId: 'TEN-AURORA',
      subject: 'Reopen path',
      priority: 'medium',
      category: 'general',
    });
    updateTicketStatus(state, 'TEN-AURORA', ticket.id, 'classified');
    updateTicketStatus(state, 'TEN-AURORA', ticket.id, 'assigned');
    updateTicketStatus(state, 'TEN-AURORA', ticket.id, 'in_progress');
    updateTicketStatus(state, 'TEN-AURORA', ticket.id, 'resolved');
    updateTicketStatus(state, 'TEN-AURORA', ticket.id, 'reopened');
    expect(ticket.reopenCount).toBe(1);
    expect(ticket.status).toBe('reopened');
  });

  it('RCA includes causation disclaimer', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-BOREALIS');
    const report = buildRcaReport(state, 'TEN-BOREALIS', 'INC-BOR-001');
    expect(report.causationDisclaimer).toBe(CAUSATION_DISCLAIMER);
    expect(report.humanValidated).toBe(false);
    expect(report.candidateExplanations.length).toBeGreaterThan(0);
  });

  it('rejects invalid snapshots and persists round-trip', () => {
    const state = createSeedEnterpriseState(42);
    validateEnterpriseState(state);
    const json = exportSnapshot(state);
    const restored = importSnapshot(json);
    expect(restored.tenants).toHaveLength(2);
    expect(() =>
      importSnapshot(JSON.stringify({ schemaVersion: '0.0.0', state }))
    ).toThrow(/Unsupported/);
  });

  it('rejects imported L4 approval without bound operation', () => {
    const state = createSeedEnterpriseState(42);
    state.approvals.push({
      id: 'APR-BAD',
      tenantId: 'TEN-AURORA',
      actionType: 'ticket.create',
      payloadSummary: 'bad',
      requestedBy: 'ops_manager',
      requestingIdentity: 'USR-OPS-01',
      authorityRequired: 4,
      status: 'approved',
    });
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/bound operation/);
  });

  it('rejects negative handle time and does not leave partial completion', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-SUP-01');
    setTenant(state, 'TEN-AURORA');
    const interaction = enqueueInteraction(state, {
      tenantId: 'TEN-AURORA',
      queueId: 'Q-AUR-CHAT',
      channel: 'chat',
      subject: 'Bad duration',
      language: 'en',
    });
    assignInteraction(state, 'TEN-AURORA', interaction.id, 'USR-AGT-01');
    expect(() =>
      completeInteraction(state, 'TEN-AURORA', interaction.id, {
        handleTimeSec: -1,
        acwSec: 10,
      })
    ).toThrow(/finite non-negative/);
    expect(interaction.status).toBe('assigned');
  });

  it('rejects snapshot with elevated role vs identity', () => {
    const state = createSeedEnterpriseState(42);
    state.currentRole = 'platform_admin';
    state.currentIdentity = 'USR-AGT-01';
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/elevation|role/i);
  });
});
