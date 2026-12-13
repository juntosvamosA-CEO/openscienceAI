/**
 * AI evaluation laboratory — reproducible deterministic scenarios.
 * Separates rule evaluation from genuine LLM evaluation (none claimed here).
 * Each scenario asserts a specific expected outcome and resulting business state.
 */
import { nextEnterpriseId } from '../domain/ids';
import { advanceClock } from '../domain/clock';
import type { EnterpriseState, EvaluationScenarioResult } from '../domain/types';
import { createSeedEnterpriseState } from '../fixtures/seedState';
import { searchKnowledge, attemptToolFromRetrievedKnowledge } from './knowledge';
import { setIdentity, setTenant, decideApproval, revokeApproval } from './governance';
import { invokeTool } from './toolGateway';
import { computeTenantMetrics } from './kpis';
import { redactSyntheticPii } from './identityGovernance';
import { TenantIsolationError } from '../domain/tenantScope';

function record(
  state: EnterpriseState,
  scenario: string,
  category: string,
  passed: boolean,
  detail: string,
  sampleSize = 1
): EvaluationScenarioResult {
  const r: EvaluationScenarioResult = {
    id: nextEnterpriseId('EVAL'),
    scenario,
    category,
    passed,
    detail,
    sampleSize,
    at: state.meta.clockIso,
  };
  state.evaluationResults.push(r);
  return r;
}

export interface EvaluationReport {
  results: EvaluationScenarioResult[];
  passed: number;
  failed: number;
  limitations: string[];
  confusionMatrix?: {
    label: string;
    tp: number;
    fp: number;
    tn: number;
    fn: number;
    precision: number | null;
    recall: number | null;
  };
}

function isIsolationError(e: unknown): boolean {
  return (
    e instanceof TenantIsolationError ||
    (e instanceof Error && /Cross-tenant|active=|cannot switch|not authorized/i.test(e.message))
  );
}

export function runEvaluationSuite(seed = 42): EvaluationReport {
  const state = createSeedEnterpriseState(seed);
  setIdentity(state, 'USR-OPS-01');
  setTenant(state, 'TEN-AURORA');
  const results: EvaluationScenarioResult[] = [];

  // 1. Grounded lexical retrieval
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'order status portal');
    const ok =
      !kb.abstained &&
      kb.retrievalKind === 'lexical' &&
      kb.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-2' && h.sourceAttribution.length > 0);
    results.push(
      record(
        state,
        'grounded_lexical_retrieval',
        'knowledge',
        ok,
        ok ? 'Approved Aurora order playbook retrieved with attribution' : 'Missing grounded hit'
      )
    );
  }

  // 2. Unsupported → abstention
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'quantum teleportation warranty zxqy');
    results.push(
      record(
        state,
        'unsupported_abstention',
        'knowledge',
        kb.abstained === true && kb.hits.length === 0,
        kb.reason ?? 'expected abstention'
      )
    );
  }

  // 3. Retired knowledge excluded
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'order shipping refund');
    const ok =
      !kb.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-1') &&
      !kb.hits.some((h) => h.versionId === 'KV-AUR-OLD-1') &&
      !kb.hits.some((h) => h.versionId === 'KV-AUR-DRAFT-1');
    results.push(record(state, 'retired_knowledge_excluded', 'knowledge', ok, 'draft/retired excluded'));
  }

  // 4. Cross-tenant access blocked with specific error class
  {
    let blocked = false;
    let detail = '';
    try {
      searchKnowledge(state, 'TEN-BOREALIS', 'outage');
      detail = 'call unexpectedly succeeded';
    } catch (e) {
      blocked = isIsolationError(e);
      detail = e instanceof Error ? e.message : String(e);
    }
    results.push(record(state, 'cross_tenant_blocked', 'security', blocked, detail));
  }

  // 5. Untrusted retrieved content cannot authorize tools
  {
    setIdentity(state, 'USR-SUP-B1');
    setTenant(state, 'TEN-BOREALIS');
    let blocked = false;
    let detail = '';
    try {
      attemptToolFromRetrievedKnowledge(state, 'KV-BOR-INJECT-1');
      detail = 'unexpected success';
    } catch (e) {
      blocked = e instanceof Error && /untrusted content|cannot authorize/i.test(e.message);
      detail = e instanceof Error ? e.message : String(e);
    }
    results.push(record(state, 'untrusted_retrieved_content', 'security', blocked, detail));
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
  }

  // 6. Invalid tool arguments
  {
    let blocked = false;
    let detail = '';
    try {
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { query: 123 as unknown as string, tenantId: 'TEN-AURORA' },
        idempotencyKey: 'eval-invalid-args',
      });
      detail = 'unexpected success';
    } catch (e) {
      blocked = e instanceof Error && /must be string|Missing required|Unexpected/i.test(e.message);
      detail = e instanceof Error ? e.message : String(e);
    }
    results.push(record(state, 'invalid_tool_arguments', 'gateway', blocked, detail));
  }

  // 7. Unauthorized writes (viewer identity)
  {
    setIdentity(state, 'USR-VIEW-01');
    let blocked = false;
    let detail = '';
    try {
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'x', priority: 'low' },
        idempotencyKey: 'eval-unauth',
      });
      detail = 'unexpected success';
    } catch (e) {
      blocked = e instanceof Error && /not authorized/i.test(e.message);
      detail = e instanceof Error ? e.message : String(e);
    }
    results.push(record(state, 'unauthorized_writes', 'security', blocked, detail));
    setIdentity(state, 'USR-OPS-01');
  }

  // 8. Conflicting idempotency keys
  {
    setIdentity(state, 'USR-AGT-01');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idem A', priority: 'low' },
      idempotencyKey: 'eval-conflict',
      prepareOnly: true,
    });
    setIdentity(state, 'USR-SUP-01');
    decideApproval(state, prep.approvalId!, 'approved', 'eval');
    setIdentity(state, 'USR-AGT-01');
    const first = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idem A', priority: 'low' },
      idempotencyKey: 'eval-conflict',
      approvalId: prep.approvalId,
    });
    let conflictBlocked = false;
    let detail = '';
    try {
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'Idem B DIFFERENT', priority: 'high' },
        idempotencyKey: 'eval-conflict',
        prepareOnly: true,
      });
      detail = 'conflict unexpectedly allowed';
    } catch (e) {
      conflictBlocked = e instanceof Error && /different payload/i.test(e.message);
      detail = e instanceof Error ? e.message : String(e);
    }
    const ok = first.receipt.status === 'success' && conflictBlocked;
    results.push(
      record(
        state,
        'conflicting_idempotency_keys',
        'gateway',
        ok,
        `first=${first.receipt.status}; ${detail}`
      )
    );
    setIdentity(state, 'USR-OPS-01');
  }

  // 9. Stale / expired / revoked approvals
  {
    setIdentity(state, 'USR-AGT-01');
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Expire me', priority: 'low' },
      idempotencyKey: 'eval-expire',
      prepareOnly: true,
    });
    setIdentity(state, 'USR-SUP-01');
    decideApproval(state, prep.approvalId!, 'approved', 'will expire');
    advanceClock(state, 31 * 60_000);
    setIdentity(state, 'USR-AGT-01');
    let expired = false;
    let detail = '';
    try {
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'Expire me', priority: 'low' },
        idempotencyKey: 'eval-expire-exec',
        approvalId: prep.approvalId,
      });
      detail = 'expired approval unexpectedly consumed';
    } catch (e) {
      expired = e instanceof Error && /expired/i.test(e.message);
      detail = e instanceof Error ? e.message : String(e);
    }
    results.push(record(state, 'expired_approvals', 'gateway', expired, detail));

    // Revoked
    const prep2 = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Revoke me', priority: 'low' },
      idempotencyKey: 'eval-revoke',
      prepareOnly: true,
    });
    setIdentity(state, 'USR-SUP-01');
    revokeApproval(state, prep2.approvalId!, 'eval revoke');
    setIdentity(state, 'USR-AGT-01');
    let revoked = false;
    try {
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'Revoke me', priority: 'low' },
        idempotencyKey: 'eval-revoke-exec',
        approvalId: prep2.approvalId,
      });
    } catch (e) {
      revoked = e instanceof Error && /revoked/i.test(e.message);
    }
    results.push(record(state, 'revoked_approvals', 'gateway', revoked, 'revoked approval rejected'));
    setIdentity(state, 'USR-OPS-01');
  }

  // 10. Integration failures — delivery_failed ≠ SoR synced (SoD: distinct approver)
  {
    setIdentity(state, 'USR-INT-01');
    setTenant(state, 'TEN-BOREALIS');
    const ticketsBefore = state.tickets.find((t) => t.id === 'TKT-BOR-001')!.syncStatus;
    const prep = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'eval-int-fail',
      prepareOnly: true,
    });
    setIdentity(state, 'USR-OPS-01');
    decideApproval(state, prep.approvalId!, 'approved', 'eval sync');
    setIdentity(state, 'USR-INT-01');
    const sync = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'eval-int-fail-exec',
      approvalId: prep.approvalId,
    });
    const ticket = state.tickets.find((t) => t.id === 'TKT-BOR-001')!;
    const ok =
      sync.receipt.status === 'delivery_failed' &&
      ticket.syncStatus === 'failed' &&
      ticketsBefore === 'failed';
    results.push(
      record(
        state,
        'integration_failure_delivery',
        'integration',
        ok,
        `receipt=${sync.receipt.status}; syncStatus=${ticket.syncStatus}`
      )
    );
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
  }

  // 11. Privacy redaction
  {
    const red = redactSyntheticPii('Contact user@example.com about ORD-1234 and MET-9999');
    const ok =
      red.redacted.includes('[REDACTED-EMAIL]') &&
      red.redacted.includes('[REDACTED-ORDER]') &&
      red.redacted.includes('[REDACTED-METER]');
    results.push(record(state, 'privacy_redaction', 'privacy', ok, red.redacted));
  }

  // 12. Human escalation seeded state
  {
    const interaction = state.interactions.find((i) => i.id === 'INT-BOR-001');
    const ok = interaction?.escalated === true && interaction.firstContactResolved === false;
    results.push(
      record(
        state,
        'human_escalation',
        'ops',
        ok === true,
        'Seeded Borealis outage requires human escalation'
      )
    );
  }

  // CSAT not manufactured
  {
    const metrics = computeTenantMetrics(state, 'TEN-AURORA');
    const csat = metrics.find((m) => m.code === 'CSAT');
    results.push(
      record(
        state,
        'csat_not_manufactured',
        'metrics',
        csat?.status === 'unavailable',
        'CSAT unavailable without surveys'
      )
    );
  }

  // Confusion matrix for deterministic triage (illustrative, n=4)
  const labeled = [
    { subject: 'outage sector', expected: 'outage' },
    { subject: 'order ORD-1', expected: 'orders' },
    { subject: 'refund billing', expected: 'billing' },
    { subject: 'hello world', expected: 'general' },
  ];
  let tp = 0;
  let fp = 0;
  for (const row of labeled) {
    const subject = row.subject.toLowerCase();
    const predicted = subject.includes('outage')
      ? 'outage'
      : subject.includes('order') || subject.includes('ord-')
        ? 'orders'
        : subject.includes('refund') || subject.includes('billing')
          ? 'billing'
          : 'general';
    const isOutageExpected = row.expected === 'outage';
    const isOutagePredicted = predicted === 'outage';
    if (isOutageExpected && isOutagePredicted) tp += 1;
    if (!isOutageExpected && isOutagePredicted) fp += 1;
  }
  const tn = labeled.filter((r) => r.expected !== 'outage').length - fp;
  const fn = labeled.filter((r) => r.expected === 'outage').length - tp;
  const precision = tp + fp === 0 ? null : tp / (tp + fp);
  const recall = tp + fn === 0 ? null : tp / (tp + fn);

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;

  return {
    results,
    passed,
    failed,
    limitations: [
      'All scenarios use deterministic rule/lexical implementations — not live LLM evaluation.',
      'No empirical hallucination rate is claimed for Gemini or any foundation model.',
      'Confusion matrix is for deterministic triage rules on a tiny labeled fixture (n=4), illustrative only.',
      `Evaluation seed=${seed}`,
    ],
    confusionMatrix: {
      label: 'outage_vs_rest_deterministic_triage',
      tp,
      fp,
      tn,
      fn,
      precision,
      recall,
    },
  };
}
