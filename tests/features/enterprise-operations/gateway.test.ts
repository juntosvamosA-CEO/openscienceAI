import { describe, expect, it } from 'vitest';
import {
  createSeedEnterpriseState,
  invokeTool,
  decideApproval,
  setIdentity,
  setRole,
  setTenant,
  revokeApproval,
} from '../../../src/features/enterprise-operations';

describe('Governed tool gateway', () => {
  it('blocks unknown tools on allowlist', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const r = invokeTool(state, {
      toolName: 'evil.shell',
      tenantId: 'TEN-AURORA',
      args: {},
      idempotencyKey: 'evil',
    });
    expect(r.receipt.status).toBe('blocked');
  });

  it('requires L4 approval for sensitive writes and consumes once', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'GW ticket', priority: 'low' },
      idempotencyKey: 'gw-a',
      prepareOnly: true,
    });
    expect(prep.receipt.status).toBe('blocked');
    expect(prep.approvalId).toBeTruthy();
    decideApproval(state, prep.approvalId!, 'approved', 'ok');
    const before = state.tickets.length;
    const exec = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'GW ticket', priority: 'low' },
      idempotencyKey: 'gw-a-exec',
      approvalId: prep.approvalId,
    });
    expect(exec.receipt.status).toBe('success');
    expect(state.tickets.length).toBe(before + 1);
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'GW ticket', priority: 'low' },
        idempotencyKey: 'gw-a-reuse',
        approvalId: prep.approvalId,
      })
    ).toThrow(/consumed|Approval/);
  });

  it('enforces idempotency on successful writes', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const key = 'idem-1';
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idem', priority: 'low' },
      idempotencyKey: key,
      prepareOnly: true,
    });
    decideApproval(state, prep.approvalId!, 'approved', 'ok');
    const first = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idem', priority: 'low' },
      idempotencyKey: key,
      approvalId: prep.approvalId,
    });
    expect(first.receipt.status).toBe('success');
    const second = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idem', priority: 'low' },
      idempotencyKey: key,
      approvalId: prep.approvalId,
    });
    expect(second.receipt.status).toBe('duplicate');
  });

  it('rejects expired approvals', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Exp', priority: 'low' },
      idempotencyKey: 'exp',
      prepareOnly: true,
    });
    const apr = state.approvals.find((a) => a.id === prep.approvalId)!;
    apr.status = 'approved';
    apr.expiresAt = '2020-01-01T00:00:00.000Z';
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'Exp', priority: 'low' },
        idempotencyKey: 'exp-exec',
        approvalId: apr.id,
      })
    ).toThrow(/expired/i);
  });

  it('supports revocation before consume', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Rev', priority: 'low' },
      idempotencyKey: 'rev',
      prepareOnly: true,
    });
    revokeApproval(state, prep.approvalId!, 'no longer needed');
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'Rev', priority: 'low' },
        idempotencyKey: 'rev-exec',
        approvalId: prep.approvalId,
      })
    ).toThrow(/revoked/i);
  });

  it('viewer cannot mutate via gateway', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    setRole(state, 'viewer');
    expect(() =>
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', query: 'order' },
        idempotencyKey: 'view',
      })
    ).toThrow(/not authorized/);
  });

  it('validates tool arguments', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA' },
        idempotencyKey: 'bad-args',
      })
    ).toThrow(/Missing required argument/);
  });
});
