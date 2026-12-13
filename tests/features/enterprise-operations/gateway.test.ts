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
import { payloadHash as hashFn } from '../../../src/features/enterprise-operations/domain/hash';
import { createHash } from 'node:crypto';

function approveAsOther(state: ReturnType<typeof createSeedEnterpriseState>, approvalId: string) {
  const apr = state.approvals.find((a) => a.id === approvalId)!;
  const requester = apr.requestingIdentity;
  const approver =
    state.agents.find(
      (a) =>
        a.id !== requester &&
        (a.role === 'supervisor' || a.role === 'ops_manager' || a.role === 'platform_admin') &&
        (a.role === 'platform_admin' || a.tenantIds.includes(apr.tenantId))
    ) ?? state.agents.find((a) => a.role === 'platform_admin')!;
  setIdentity(state, approver.id);
  decideApproval(state, approvalId, 'approved', 'ok');
  setIdentity(state, requester);
}

describe('Governed tool gateway', () => {
  it('blocks unknown tools on allowlist', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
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
    approveAsOther(state, prep.approvalId!);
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
    approveAsOther(state, prep.approvalId!);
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

  it('rejects idempotency key reuse with a different payload', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'A', priority: 'low' },
      idempotencyKey: 'idem-conflict',
      prepareOnly: true,
    });
    approveAsOther(state, prep.approvalId!);
    invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'A', priority: 'low' },
      idempotencyKey: 'idem-conflict',
      approvalId: prep.approvalId,
    });
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'B', priority: 'high' },
        idempotencyKey: 'idem-conflict',
        prepareOnly: true,
      })
    ).toThrow(/different payload/i);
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
    approveAsOther(state, prep.approvalId!);
    const apr = state.approvals.find((a) => a.id === prep.approvalId)!;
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
    setIdentity(state, 'USR-SUP-01');
    revokeApproval(state, prep.approvalId!, 'no longer needed');
    setIdentity(state, 'USR-OPS-01');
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

  it('blocks requester self-approval (separation of duties)', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'SoD', priority: 'low' },
      idempotencyKey: 'sod',
      prepareOnly: true,
    });
    expect(() => decideApproval(state, prep.approvalId!, 'approved', 'self')).toThrow(
      /separation of duties/i
    );
  });

  it('viewer cannot invoke tools via gateway', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    setIdentity(state, 'USR-VIEW-01');
    expect(() =>
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', query: 'order' },
        idempotencyKey: 'view',
      })
    ).toThrow(/not authorized/);
  });

  it('blocks arbitrary role elevation via setRole', () => {
    const state = createSeedEnterpriseState(42);
    expect(() => setRole(state, 'platform_admin')).toThrow(/role elevation/i);
  });

  it('validates tool arguments and rejects unexpected keys', () => {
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
    expect(() =>
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', query: 'x', extra: 'nope' },
        idempotencyKey: 'extra-args',
      })
    ).toThrow(/Unexpected argument/);
  });

  it('uses SHA-256 digests compatible with Node crypto', () => {
    const payload = { tool: 'ticket.create', args: { tenantId: 'TEN-AURORA', subject: 'x', priority: 'low' } };
    const ours = hashFn(payload);
    const node = `sha256:${createHash('sha256').update(JSON.stringify({
      args: { priority: 'low', subject: 'x', tenantId: 'TEN-AURORA' },
      tool: 'ticket.create',
    })).digest('hex')}`;
    expect(ours).toBe(node);
    expect(ours.startsWith('sha256:')).toBe(true);
  });
});
