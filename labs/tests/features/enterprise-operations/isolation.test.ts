import { describe, expect, it } from 'vitest';
import {
  createSeedEnterpriseState,
  searchKnowledge,
  setIdentity,
  setTenant,
  invokeTool,
  decideApproval,
  buildClientPortalReport,
  computeTenantMetrics,
  createTicket,
  updateTicketStatus,
  enqueueInteraction,
  addKnowledgeFeedback,
  assessInteraction,
} from '../../../src/features/enterprise-operations';
import { attemptItsmSync } from '../../../src/features/enterprise-operations/application/integrationCenter';
import { queueDepth } from '../../../src/features/enterprise-operations/application/contactCenter';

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
    setIdentity(state, 'USR-SUP-01');
    decideApproval(state, prep.approvalId!, 'approved', 'ok');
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
    expect(report.incidents.some((i) => i.id === 'INC-BOR-001')).toBe(false);
  });

  it('agent without Borealis membership cannot switch tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-AGT-01');
    expect(() => setTenant(state, 'TEN-BOREALIS')).toThrow(/cannot switch/);
  });

  it('blocks direct domain ticket create against inactive tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      createTicket(state, {
        tenantId: 'TEN-BOREALIS',
        subject: 'cross',
        priority: 'low',
        category: 'general',
      })
    ).toThrow(/Cross-tenant|active=/);
  });

  it('blocks KPI computation for inactive tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() => computeTenantMetrics(state, 'TEN-BOREALIS')).toThrow(/Cross-tenant|active=/);
  });

  it('blocks queue depth for foreign queue/tenant', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() => queueDepth(state, 'TEN-BOREALIS', 'Q-BOR-VOICE')).toThrow(/Cross-tenant|active=/);
  });

  it('blocks cross-tenant interaction enqueue', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      enqueueInteraction(state, {
        tenantId: 'TEN-BOREALIS',
        queueId: 'Q-BOR-VOICE',
        channel: 'voice',
        subject: 'x',
        language: 'en',
      })
    ).toThrow(/Cross-tenant|active=/);
  });

  it('blocks viewer from mutating tickets', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-VIEW-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      createTicket(state, {
        tenantId: 'TEN-AURORA',
        subject: 'nope',
        priority: 'low',
        category: 'general',
      })
    ).toThrow(/not authorized/);
  });

  it('blocks client_viewer from ITSM sync', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-CLI-A');
    setTenant(state, 'TEN-AURORA');
    expect(() => attemptItsmSync(state, 'TEN-AURORA', 'TKT-AUR-001')).toThrow(/not authorized/);
  });

  it('blocks qa_analyst from ticket status updates', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-QA-01');
    setTenant(state, 'TEN-AURORA');
    expect(() => updateTicketStatus(state, 'TEN-AURORA', 'TKT-AUR-001', 'in_progress')).toThrow(
      /not authorized/
    );
  });

  it('blocks knowledge feedback against foreign article version', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      addKnowledgeFeedback(state, {
        tenantId: 'TEN-AURORA',
        articleId: 'KA-AUR-ORDERS',
        versionId: 'KV-BOR-INJECT-1',
        rating: 1,
        comment: 'wrong tenant version',
      })
    ).toThrow(/does not belong|not in/i);
  });

  it('blocks QA assess on cross-tenant interaction id', () => {
    const state = createSeedEnterpriseState(42);
    setIdentity(state, 'USR-QA-01');
    setTenant(state, 'TEN-AURORA');
    expect(() =>
      assessInteraction(state, 'TEN-AURORA', 'INT-BOR-001', {
        empathy: 80,
        accuracy: 80,
        compliance: 80,
      })
    ).toThrow(/not in tenant|Interaction/);
  });
});
