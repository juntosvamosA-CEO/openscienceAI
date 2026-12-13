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
    const { event, projection } = attemptItsmSync(state, 'TEN-BOREALIS', 'TKT-BOR-001');
    expect(['failed', 'dead_letter']).toContain(event.status);
    expect(projection.status).toBe('failed');
    expect(ticket.syncStatus).toBe('failed');
    expect(projection.externalId).toBeUndefined();
  });

  it('gateway L4 sync on unhealthy adapter keeps failure visible', () => {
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
    decideApproval(state, prep.approvalId!, 'approved', 'sync');
    const result = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'sync-1-exec',
      approvalId: prep.approvalId,
    });
    expect(result.receipt.status).toBe('success');
    const ticket = state.tickets.find((t) => t.id === 'TKT-BOR-001')!;
    expect(ticket.syncStatus).toBe('failed');
  });
});
