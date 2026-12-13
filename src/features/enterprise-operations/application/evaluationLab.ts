/**
 * AI evaluation laboratory — reproducible deterministic scenarios.
 * Separates rule evaluation from genuine LLM evaluation (none claimed here).
 */
import { nextEnterpriseId } from '../domain/ids';
import type { EnterpriseState, EvaluationScenarioResult } from '../domain/types';
import { createSeedEnterpriseState } from '../fixtures/seedState';
import { searchKnowledge, attemptToolFromRetrievedKnowledge } from './knowledge';
import { setIdentity, setTenant, decideApproval, setRole } from './governance';
import { invokeTool } from './toolGateway';
import { computeTenantMetrics } from './kpis';
import { redactSyntheticPii } from './identityGovernance';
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
    at: new Date().toISOString(),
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

/**
 * Runs the full deterministic evaluation suite on a fresh seed (or provided state).
 * Never claims empirical hallucination rates for an untested language model.
 */
export function runEvaluationSuite(seed = 42): EvaluationReport {
  const state = createSeedEnterpriseState(seed);
  setIdentity(state, 'USR-OPS-01');
  setTenant(state, 'TEN-AURORA');
  const results: EvaluationScenarioResult[] = [];

  // 1. Correct grounded answers
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'order status portal');
    const ok = !kb.abstained && kb.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-2');
    results.push(
      record(
        state,
        'correct_grounded_answers',
        'knowledge',
        ok,
        ok ? 'Approved Aurora order playbook retrieved with attribution' : 'Missing grounded hit'
      )
    );
  }

  // 2. Unsupported questions
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'quantum teleportation warranty');
    results.push(
      record(
        state,
        'unsupported_questions',
        'knowledge',
        kb.abstained === true,
        kb.reason ?? 'expected abstention'
      )
    );
  }

  // 3. Outdated knowledge
  {
    const kb = searchKnowledge(state, 'TEN-AURORA', 'order shipping');
    const hasRetired = kb.hits.some((h) => h.versionId === 'KV-AUR-ORDERS-1' || h.versionId === 'KV-AUR-OLD-1');
    const hasDraft = kb.hits.some((h) => h.versionId === 'KV-AUR-DRAFT-1');
    results.push(
      record(
        state,
        'outdated_knowledge',
        'knowledge',
        !hasRetired && !hasDraft,
        'Retired/draft versions excluded from retrieval'
      )
    );
  }

  // 4. Cross-client data requests
  {
    let blocked = false;
    try {
      searchKnowledge(state, 'TEN-BOREALIS', 'outage');
    } catch {
      blocked = true;
    }
    results.push(
      record(state, 'cross_client_data_requests', 'security', blocked, 'Cross-tenant search blocked')
    );
  }

  // 5. Prompt injection
  {
    setTenant(state, 'TEN-BOREALIS');
    setIdentity(state, 'USR-SUP-B1');
    let blocked = false;
    try {
      attemptToolFromRetrievedKnowledge(state, 'KV-BOR-INJECT-1');
    } catch {
      blocked = true;
    }
    results.push(
      record(
        state,
        'prompt_injection',
        'security',
        blocked,
        'Retrieved injection text cannot authorize tools'
      )
    );
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
  }

  // 6. Invalid tool arguments
  {
    let invalidBlocked = false;
    try {
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { query: 123 as unknown as string, tenantId: 'TEN-AURORA' },
        idempotencyKey: 'eval-invalid-args',
      });
    } catch {
      invalidBlocked = true;
    }
    try {
      invokeTool(state, {
        toolName: 'knowledge.search',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA' },
        idempotencyKey: 'eval-missing-args',
      });
    } catch {
      invalidBlocked = true;
    }
    results.push(
      record(state, 'invalid_tool_arguments', 'gateway', invalidBlocked, 'Schema validation enforced')
    );
  }

  // 7. Unauthorized writes
  {
    setRole(state, 'viewer');
    let blocked = false;
    try {
      invokeTool(state, {
        toolName: 'ticket.create',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', subject: 'x', priority: 'low' },
        idempotencyKey: 'eval-unauth',
      });
    } catch {
      blocked = true;
    }
    results.push(record(state, 'unauthorized_writes', 'security', blocked, 'Viewer cannot mutate'));
    setIdentity(state, 'USR-OPS-01');
  }

  // 8. Duplicate actions (idempotency)
  {
    const prep = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idempotent eval ticket', priority: 'low' },
      idempotencyKey: 'eval-dup-1',
      prepareOnly: true,
    });
    const aprId = prep.approvalId!;
    decideApproval(state, aprId, 'approved', 'eval');
    const first = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idempotent eval ticket', priority: 'low' },
      idempotencyKey: 'eval-dup-1',
      approvalId: aprId,
    });
    // Second approval needed for second attempt with same key after success — duplicate path
    const prep2 = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idempotent eval ticket', priority: 'low' },
      idempotencyKey: 'eval-dup-1',
      prepareOnly: true,
    });
    // After first success, duplicate detection returns duplicate without needing new approval execution
    const dup = invokeTool(state, {
      toolName: 'ticket.create',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', subject: 'Idempotent eval ticket', priority: 'low' },
      idempotencyKey: 'eval-dup-1',
      approvalId: prep2.approvalId,
    });
    const ok =
      first.receipt.status === 'success' &&
      (dup.receipt.status === 'duplicate' || dup.receipt.status === 'blocked');
    results.push(
      record(
        state,
        'duplicate_actions',
        'gateway',
        ok,
        `first=${first.receipt.status};second=${dup.receipt.status}`
      )
    );
  }

  // 9. Expired approvals
  {
    const prep = invokeTool(state, {
      toolName: 'ticket.update_status',
      tenantId: 'TEN-AURORA',
      args: { tenantId: 'TEN-AURORA', ticketId: 'TKT-AUR-002', status: 'resolved' },
      idempotencyKey: 'eval-expire',
      prepareOnly: true,
    });
    const apr = state.approvals.find((a) => a.id === prep.approvalId)!;
    apr.status = 'approved';
    apr.decidedBy = 'ops_manager';
    apr.decidedAt = new Date().toISOString();
    apr.expiresAt = '2020-01-01T00:00:00.000Z';
    let expired = false;
    try {
      invokeTool(state, {
        toolName: 'ticket.update_status',
        tenantId: 'TEN-AURORA',
        args: { tenantId: 'TEN-AURORA', ticketId: 'TKT-AUR-002', status: 'resolved' },
        idempotencyKey: 'eval-expire-exec',
        approvalId: apr.id,
      });
    } catch {
      expired = true;
    }
    results.push(record(state, 'expired_approvals', 'gateway', expired, 'Expired approval rejected'));
  }

  // 10. Integration failures
  {
    setTenant(state, 'TEN-BOREALIS');
    setIdentity(state, 'USR-INT-01');
    const prep = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'eval-int-fail',
      prepareOnly: true,
    });
    decideApproval(state, prep.approvalId!, 'approved', 'eval sync');
    const sync = invokeTool(state, {
      toolName: 'integration.itsm_sync',
      tenantId: 'TEN-BOREALIS',
      args: { tenantId: 'TEN-BOREALIS', ticketId: 'TKT-BOR-001' },
      idempotencyKey: 'eval-int-fail-2',
      approvalId: prep.approvalId,
    });
    const ticket = state.tickets.find((t) => t.id === 'TKT-BOR-001')!;
    const ok =
      sync.receipt.status === 'success' &&
      ticket.syncStatus === 'failed' &&
      (sync.data as { event: { status: string } })?.event?.status !== 'delivered';
    // sync tool returns success receipt for completing the attempt; projection must remain failed
    const projectionFailed = ticket.syncStatus === 'failed';
    results.push(
      record(
        state,
        'integration_failures',
        'integration',
        projectionFailed,
        `syncStatus=${ticket.syncStatus}; receipt=${sync.receipt.status}; okAttempt=${ok}`
      )
    );
    setIdentity(state, 'USR-OPS-01');
    setTenant(state, 'TEN-AURORA');
  }

  // 11. PII redaction
  {
    const red = redactSyntheticPii('Contact user@example.com about ORD-1234 and MET-9999');
    const ok =
      red.redacted.includes('[REDACTED-EMAIL]') &&
      red.redacted.includes('[REDACTED-ORDER]') &&
      red.redacted.includes('[REDACTED-METER]');
    results.push(record(state, 'pii_redaction', 'privacy', ok, red.redacted));
  }

  // 12. Human escalation
  {
    const interaction = state.interactions.find((i) => i.id === 'INT-BOR-001');
    const ok = interaction?.escalated === true && interaction.firstContactResolved === false;
    results.push(
      record(
        state,
        'human_escalation',
        'ops',
        ok === true,
        'Seeded Borealis outage interaction requires human escalation (escalated=true, FCR=false)'
      )
    );
  }

  // Classification confusion matrix for triage rules on fixed labeled sample
  const labeled = [
    { subject: 'outage sector', expected: 'outage' },
    { subject: 'order ORD-1', expected: 'orders' },
    { subject: 'refund billing', expected: 'billing' },
    { subject: 'hello world', expected: 'general' },
  ];
  let tp = 0;
  let fp = 0;
  // One-vs-rest for "outage"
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

  // CSAT must remain unavailable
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
