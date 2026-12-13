import { describe, expect, it } from 'vitest';
import {
  createSeedEnterpriseState,
  decideApproval,
  invokeTool,
  setIdentity,
  setTenant,
} from '../../../src/features/enterprise-operations';
import { attemptItsmSync } from '../../../src/features/enterprise-operations/application/integrationCenter';

describe('Integration failure semantics', () => {
  it('unhealthy adapter fails projection without marking ticket synced', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-INT-01');
    setTenant(state, 'TEN-BOREALIS');
    const ticket = state.tickets.find((t) => t.id === 'TKT-BOR-001')!;
    expect(ticket.syncStatus).toBe('failed');
    const { event, projection, externalDelivery } = attemptItsmSync(
      state,
      'TEN-BOREALIS',
      'TKT-BOR-001'
    );
    expect(['failed', 'dead_letter']).toContain(event.status);
    expect(externalDelivery).toMatch(/failed|dead_letter/);
    expect(projection.status).toBe('failed');
    expect(ticket.syncStatus).toBe('failed');
    expect(projection.externalId).toBeUndefined();
  });

  it('gateway L4 sync on unhealthy adapter reports delivery_failed (not SoR success)', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-INT-01');
    setTenant(state, 'TEN-BOREALIS');
    const prep = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'sync-1',
      prepareOnly: true,
    });
    setIdentity(state, 'USR-OPS-01');
    decideApproval(state, prep.approvalId!, 'approved', 'sync');
    setIdentity(state, 'USR-INT-01');
    const result = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'sync-1-exec',
      approvalId: prep.approvalId,
    });
    expect(result.receipt.status).toBe('delivery_failed');
    const ticket = state.tickets.find((t) => t.id === 'TKT-BOR-001')!;
    expect(ticket.syncStatus).toBe('failed');
  });

  it('replay still requires L4 approval via gateway', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-INT-01');
    setTenant(state, 'TEN-BOREALIS');
    const prep = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'sync-replay',
      prepareOnly: true,
    });
    expect(prep.receipt.status).toBe('blocked');
    expect(prep.approvalId).toBeTruthy();
  });
});
