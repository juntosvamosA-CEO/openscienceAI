import { describe, expect, it } from 'vitest';
import {
  createSeedEnterpriseState,
  searchKnowledge,
  setIdentity,
  setTenant,
  invokeTool,
  decideApproval,
  buildClientPortalReport,
} from '../../../src/features/enterprise-operations';

describe('Enterprise tenant isolation', () => {
  it('blocks cross-tenant knowledge search while Aurora is active', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() => searchKnowledge(state, 'TEN-BOREALIS', 'outage')).toThrow(/Cross-tenant|active=/);
  });

  it('Aurora search never returns Borealis knowledge versions', () => {
    const state = createSeedEnterpriseState(42);
    setTenant(state, 'TEN-AURORA');
    const hits = searchKnowledge(state, 'TEN-AURORA', 'order outage meter');
    for (const h of hits.hits) {
      expect(h.versionId.startsWith('KV-BOR')).toBe(false);
    }
  });

  it('blocks ticket tool targeting another tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.update_status',
        tenantId: 'TEN-BOREALIS',
        args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001', status: 'resolved' },
        idempotencyKey: 'x-tenant',
        prepareOnly: true,
      })
    ).toThrow(/Cross-tenant|active=/);
  });

  it('rejects cross-tenant approval reuse', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'iso', priority: 'low' },
      idempotencyKey: 'iso-1',
      prepareOnly: true,
    });
    decideApproval(state, prep.approvalId!, 'approved', 'ok');
    // Switch tenant then try to consume Aurora approval against Borealis invoke
    setIdentity(state, 'USR-ADM-01');
    setTenant(state, 'TEN-BOREALIS');
    expect(() =>
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-BOREALIS',
        args: { tenantId: 'TEN-BOREALIS', subject: 'iso', priority: 'low' },
        idempotencyKey: 'iso-2',
        approvalId: prep.approvalId,
      })
    ).toThrow();
  });

  it('client portal report stays tenant-scoped', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-CLI-A');
    setTenant(state, 'TEN-AURORA');
    const report = buildClientPortalReport(state, 'TEN-AURORA');
    expect(report.tenantId).toBe('TEN-AURORA');
    expect(report.incidents.every((i) => i.id.startsWith('INC-AUR') || i.id.startsWith('INC-'))).toBe(
      true
    );
    for (const inc of report.incidents) {
      expect(inc.id).not.toContain('BOR');
    }
    // Borealis incident id should not appear
    expect(report.incidents.some((i) => i.id === 'INC-BOR-001')).toBe(false);
  });

  it('agent without Borealis membership cannot switch tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-AGT-01');
    expect(() => setTenant(state, 'TEN-BOREALIS')).toThrow(/cannot switch/);
  });
});
