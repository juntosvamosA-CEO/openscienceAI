import React, { useMemo, useState } from 'react';
import type { EnterpriseState, TicketPriority, TicketStatus } from '../../domain/types';
import { AUTHORITY_LABELS } from '../../domain/types';
import { buildCommandCenterSnapshot } from '../../application/commandCenter';
import { listClientContracts } from '../../application/clients';
import {
  assignInteraction,
  completeInteraction,
  enqueueInteraction,
  abandonInteraction,
  escalateInteraction,
} from '../../application/contactCenter';
import { buildAgentWorkspace } from '../../application/agentWorkspace';
import { createTicket, updateTicketStatus } from '../../application/ticketing';
import { searchKnowledge, addKnowledgeFeedback } from '../../application/knowledge';
import { assessInteraction, qaCoverage } from '../../application/qaIntelligence';
import { assessSlaRisk } from '../../application/slaCapacity';
import { buildRcaReport, validateRca } from '../../application/rca';
import { buildClientPortalReport } from '../../application/clientPortal';
import { invokeTool } from '../../application/toolGateway';
import { decideApproval, revokeApproval, setIdentity } from '../../application/governance';
import { buildBiDashboard } from '../../application/dataBi';
import {
  accessReviewRows,
  productionIsolationNote,
  redactSyntheticPii,
  retentionPolicySummary,
} from '../../application/identityGovernance';
import { buildFinOpsModel } from '../../application/finops';
import { runEvaluationSuite } from '../../application/evaluationLab';
import {
  runComplianceAgent,
  runIntegrationAgent,
  runKnowledgeAgent,
  runQaAgent,
  runRcaAgent,
  runReportingAgent,
  runSlaRiskAgent,
  runTicketTriageAgent,
} from '../../application/agents/catalog';

export type ModuleId =
  | 'E01'
  | 'E02'
  | 'E03'
  | 'E04'
  | 'E05'
  | 'E06'
  | 'E07'
  | 'E08'
  | 'E09'
  | 'E10'
  | 'E11'
  | 'E12'
  | 'E13'
  | 'E14'
  | 'E15'
  | 'E16';

interface Props {
  moduleId: ModuleId;
  state: EnterpriseState;
  mutate: (fn: (s: EnterpriseState) => void, label: string) => void;
}

export const ModulePanel: React.FC<Props> = ({ moduleId, state, mutate }) => {
  switch (moduleId) {
    case 'E01':
      return <E01 state={state} />;
    case 'E02':
      return <E02 state={state} />;
    case 'E03':
      return <E03 state={state} mutate={mutate} />;
    case 'E04':
      return <E04 state={state} />;
    case 'E05':
      return <E05 state={state} mutate={mutate} />;
    case 'E06':
      return <E06 state={state} mutate={mutate} />;
    case 'E07':
      return <E07 state={state} mutate={mutate} />;
    case 'E08':
      return <E08 state={state} />;
    case 'E09':
      return <E09 state={state} mutate={mutate} />;
    case 'E10':
      return <E10 state={state} />;
    case 'E11':
      return <E11 state={state} mutate={mutate} />;
    case 'E12':
      return <E12 state={state} mutate={mutate} />;
    case 'E13':
      return <E13 state={state} mutate={mutate} />;
    case 'E14':
      return <E14 state={state} />;
    case 'E15':
      return <E15 state={state} />;
    case 'E16':
      return <E16 state={state} />;
    default:
      return null;
  }
};

function PanelShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3" data-testid="module-panel">
      <h3 className="text-sm font-semibold text-indigo-200">{title}</h3>
      {children}
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
      <div className="text-[10px] text-slate-500 uppercase">{label}</div>
      <div className="text-sm text-slate-100">{value}</div>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-auto border border-slate-800 rounded-xl">
      <table className="w-full text-xs font-mono">
        <thead className="bg-slate-950 text-slate-400">
          <tr>
            {headers.map((h) => (
              <th key={h} className="text-left px-2 py-1 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-slate-300">
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-800">
              {r.map((c, j) => (
                <td key={j} className="px-2 py-1">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function E01({ state }: { state: EnterpriseState }) {
  const snap = useMemo(() => buildCommandCenterSnapshot(state), [state]);
  return (
    <PanelShell title="E01 — Enterprise Operations Command Center">
      <p className="text-xs text-slate-400">
        Active tenant {snap.tenantId}. Actionable navigation — not a generic dashboard wallpaper.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2" data-testid="eo-command-kpis">
        <Kpi label="Queued" value={String(snap.queuedInteractions)} />
        <Kpi label="Open tickets" value={String(snap.openTickets)} />
        <Kpi label="SLA risk" value={snap.slaRisk.riskLevel} />
        <Kpi label="Open incidents" value={String(snap.openIncidents)} />
        <Kpi label="QA flags" value={String(snap.qaSignals.policyFlags)} />
        <Kpi
          label="Adapters down"
          value={String(snap.integrationHealth.filter((a) => !a.healthy).length)}
        />
      </div>
      <ul className="text-xs text-slate-300 space-y-1" data-testid="eo-nav-hints">
        {snap.navigationHints.map((h) => (
          <li key={h}>→ {h}</li>
        ))}
      </ul>
    </PanelShell>
  );
}

function E02({ state }: { state: EnterpriseState }) {
  const data = listClientContracts(state, state.currentTenantId);
  return (
    <PanelShell title="E02 — Client & Contract Management">
      <p className="text-xs text-slate-400">{data.accessBoundaries.note}</p>
      <Table
        headers={['Contract', 'Scopes', 'Fee (cents)', 'SLA']}
        rows={(data.contracts ?? []).map((c) => {
          const sla = data.slas.find((s) => s.contractId === c.id);
          return [
            c.code,
            c.serviceScopes.join(', '),
            String(c.monthlyFeeCents),
            sla ? `${sla.resolveMinutes}m resolve` : 'n/a',
          ];
        })}
      />
      <div className="text-xs text-slate-400" data-testid="eo-client-name">
        Client: {data.client?.displayName}
      </div>
    </PanelShell>
  );
}

function E03({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const tenantId = state.currentTenantId;
  const rows = state.interactions
    .filter((i) => i.tenantId === tenantId)
    .map((i) => [i.id, i.channel, i.status, i.queueId, i.subject.slice(0, 40)]);
  const queue = state.queues.find((q) => q.tenantId === tenantId);
  const agent = state.agents.find((a) => a.tenantIds.includes(tenantId) && a.role === 'agent');
  return (
    <PanelShell title="E03 — Contact Center Operations">
      <p className="text-xs text-slate-500">Synthetic voice/chat only — no real telephony.</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-indigo-950 border border-indigo-700 text-xs"
          data-testid="eo-enqueue"
          onClick={() =>
            mutate((s) => {
              if (!queue) throw new Error('No queue');
              enqueueInteraction(s, {
                tenantId,
                queueId: queue.id,
                channel: queue.channel,
                subject: 'Synthetic follow-up contact',
                language: queue.language,
              });
            }, 'enqueue interaction')
          }
        >
          Enqueue
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs"
          data-testid="eo-assign"
          onClick={() =>
            mutate((s) => {
              const queued = s.interactions.find(
                (i) => i.tenantId === tenantId && i.status === 'queued'
              );
              if (!queued || !agent) throw new Error('Nothing to assign');
              assignInteraction(s, tenantId, queued.id, agent.id);
            }, 'assign interaction')
          }
        >
          Assign queued
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs"
          data-testid="eo-complete-int"
          onClick={() =>
            mutate((s) => {
              const active = s.interactions.find(
                (i) =>
                  i.tenantId === tenantId &&
                  (i.status === 'assigned' || i.status === 'active')
              );
              if (!active) throw new Error('No assigned interaction');
              if (active.status === 'assigned') {
                active.status = 'active';
              }
              completeInteraction(s, tenantId, active.id, {
                handleTimeSec: 480,
                acwSec: 60,
                firstContactResolved: true,
              });
            }, 'complete interaction')
          }
        >
          Complete assigned
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs"
          data-testid="eo-abandon"
          onClick={() =>
            mutate((s) => {
              const queued = s.interactions.find(
                (i) => i.tenantId === tenantId && i.status === 'queued'
              );
              if (!queued) throw new Error('No queued');
              abandonInteraction(s, tenantId, queued.id);
            }, 'abandon')
          }
        >
          Abandon queued
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs"
          data-testid="eo-escalate-int"
          onClick={() =>
            mutate((s) => {
              const active = s.interactions.find(
                (i) => i.tenantId === tenantId && ['assigned', 'active'].includes(i.status)
              );
              if (!active) throw new Error('No active');
              escalateInteraction(s, tenantId, active.id);
            }, 'escalate interaction')
          }
        >
          Escalate
        </button>
      </div>
      <Table headers={['ID', 'Channel', 'Status', 'Queue', 'Subject']} rows={rows} />
      <div data-testid="eo-interaction-count" className="text-xs font-mono text-slate-400">
        Interactions: {rows.length}
      </div>
    </PanelShell>
  );
}

function E04({ state }: { state: EnterpriseState }) {
  const agent =
    state.agents.find((a) => a.tenantIds.includes(state.currentTenantId) && a.role === 'agent')
      ?.id ?? state.currentIdentity;
  const ws = buildAgentWorkspace(state, state.currentTenantId, agent);
  return (
    <PanelShell title="E04 — Agent Workspace & Copilot">
      <p className="text-xs text-slate-500">
        Deterministic copilot simulation — not live Gemini / Agent Assist.
      </p>
      <Table
        headers={['Interaction', 'Status', 'Subject']}
        rows={ws.assignedInteractions.map((i) => [i.id, i.status, i.subject.slice(0, 48)])}
      />
      <div className="space-y-2" data-testid="eo-copilot">
        {ws.suggestions.map((s, idx) => (
          <div key={idx} className="text-xs border border-slate-800 rounded-xl p-2 bg-slate-950">
            <div className="text-indigo-300 font-mono">{s.kind}</div>
            <div className="text-slate-300">{s.text}</div>
            <div className="text-[10px] text-slate-500 mt-1">{s.disclaimer}</div>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function E05({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const [subject, setSubject] = useState('New synthetic case');
  const [priority, setPriority] = useState<TicketPriority>('medium');
  const tenantId = state.currentTenantId;
  const tickets = state.tickets.filter((t) => t.tenantId === tenantId);
  return (
    <PanelShell title="E05 — Ticketing & Incident Lifecycle">
      <div className="flex flex-wrap gap-2 items-end text-xs">
        <label className="flex flex-col gap-1">
          Subject
          <input
            className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1"
            value={subject}
            data-testid="eo-ticket-subject"
            onChange={(e) => setSubject(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1">
          Priority
          <select
            className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1"
            value={priority}
            data-testid="eo-ticket-priority"
            onChange={(e) => setPriority(e.target.value as TicketPriority)}
          >
            {(['low', 'medium', 'high', 'critical'] as TicketPriority[]).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-indigo-950 border border-indigo-700"
          data-testid="eo-ticket-prepare"
          onClick={() =>
            mutate((s) => {
              invokeTool(s, {
                toolName: 'ticket.create',
                tenantId,
                args: { tenantId, subject, priority },
                idempotencyKey: `ui-create-${subject}-${Date.now()}`,
                prepareOnly: true,
              });
            }, 'prepare ticket.create')
          }
        >
          Prepare create (L4)
        </button>
      </div>
      <Table
        headers={['ID', 'Status', 'Priority', 'Sync', 'Subject']}
        rows={tickets.map((t) => [t.id, t.status, t.priority, t.syncStatus, t.subject.slice(0, 36)])}
      />
      <div className="flex flex-wrap gap-2">
        {tickets
          .filter((t) => t.status === 'in_progress' || t.status === 'assigned' || t.status === 'reopened')
          .slice(0, 3)
          .map((t) => (
            <button
              key={t.id}
              type="button"
              className="px-2 py-1 rounded-lg border border-slate-700 text-xs"
              data-testid={`eo-resolve-${t.id}`}
              onClick={() =>
                mutate((s) => {
                  const requester = s.currentIdentity;
                  const prep = invokeTool(s, {
                    toolName: 'ticket.update_status',
                    tenantId,
                    args: { tenantId, ticketId: t.id, status: 'resolved' satisfies TicketStatus },
                    idempotencyKey: `ui-resolve-prep-${t.id}`,
                    prepareOnly: true,
                  });
                  if (!prep.approvalId) throw new Error('Expected approval');
                  // Separation of duties: supervisor approves, requester executes
                  const approver =
                    s.agents.find(
                      (a) =>
                        a.role === 'supervisor' &&
                        a.tenantIds.includes(tenantId) &&
                        a.id !== requester
                    ) ?? s.agents.find((a) => a.role === 'platform_admin');
                  if (!approver) throw new Error('No approver identity');
                  setIdentity(s, approver.id);
                  decideApproval(s, prep.approvalId, 'approved', 'UI supervisor path');
                  setIdentity(s, requester);
                  invokeTool(s, {
                    toolName: 'ticket.update_status',
                    tenantId,
                    args: { tenantId, ticketId: t.id, status: 'resolved' },
                    idempotencyKey: `ui-resolve-${t.id}`,
                    approvalId: prep.approvalId,
                  });
                }, `resolve ${t.id}`)
              }
            >
              Resolve {t.id}
            </button>
          ))}
        <button
          type="button"
          className="px-2 py-1 rounded-lg border border-slate-700 text-xs"
          data-testid="eo-ticket-direct-create"
          onClick={() =>
            mutate((s) => {
              createTicket(s, { tenantId, subject, priority, category: 'general' });
            }, 'direct createTicket (domain)')
          }
        >
          Direct domain create
        </button>
        <button
          type="button"
          className="px-2 py-1 rounded-lg border border-slate-700 text-xs"
          data-testid="eo-ticket-reopen"
          onClick={() =>
            mutate((s) => {
              const t = s.tickets.find((x) => x.tenantId === tenantId && x.status === 'resolved');
              if (!t) throw new Error('No resolved ticket');
              updateTicketStatus(s, tenantId, t.id, 'reopened');
            }, 'reopen ticket')
          }
        >
          Reopen resolved
        </button>
      </div>
      <div data-testid="eo-ticket-count" className="text-xs font-mono text-slate-400">
        Tickets: {tickets.length}
      </div>
    </PanelShell>
  );
}

function E06({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const [q, setQ] = useState('order status');
  const [result, setResult] = useState(() => searchKnowledge(state, state.currentTenantId, 'order'));
  return (
    <PanelShell title="E06 — Knowledge Management">
      <p className="text-xs text-slate-500">
        Lexical retrieval over approved effective versions — not generative RAG / not vector search.
      </p>
      <div className="flex gap-2">
        <input
          className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs"
          value={q}
          data-testid="eo-knowledge-query"
          onChange={(e) => setQ(e.target.value)}
        />
        <button
          type="button"
          className="px-3 py-1 rounded-lg border border-indigo-700 text-xs"
          data-testid="eo-knowledge-search"
          onClick={() => setResult(searchKnowledge(state, state.currentTenantId, q))}
        >
          Search
        </button>
      </div>
      <div data-testid="eo-knowledge-hits" className="text-xs space-y-2">
        {result.abstained ? (
          <div className="text-amber-300">Abstained: {result.reason}</div>
        ) : (
          result.hits.map((h) => (
            <div key={h.versionId} className="border border-slate-800 rounded-xl p-2">
              <div className="text-indigo-300">
                {h.title} · v{h.version}
              </div>
              <div className="text-slate-400">{h.excerpt}</div>
              <div className="text-[10px] text-slate-500">Source: {h.sourceAttribution}</div>
            </div>
          ))
        )}
        <div className="text-[10px] text-slate-500">{result.disclaimer}</div>
      </div>
      <button
        type="button"
        className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
        data-testid="eo-knowledge-feedback"
        onClick={() =>
          mutate((s) => {
            const hit = searchKnowledge(s, s.currentTenantId, q).hits[0];
            if (!hit) throw new Error('No hit');
            addKnowledgeFeedback(s, {
              tenantId: s.currentTenantId,
              articleId: hit.articleId,
              versionId: hit.versionId,
              rating: 4,
              comment: 'Useful',
            });
          }, 'knowledge feedback')
        }
      >
        Feedback on top hit
      </button>
    </PanelShell>
  );
}

function E07({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const cov = qaCoverage(state, state.currentTenantId);
  const rubric = state.qaRubrics.find((r) => r.tenantId === state.currentTenantId);
  const assessments = state.qaAssessments.filter((a) => a.tenantId === state.currentTenantId);
  return (
    <PanelShell title="E07 — QA Intelligence">
      <div data-testid="eo-qa-coverage" className="text-xs font-mono text-slate-300">
        Coverage: {cov.coverage == null ? 'n/a' : (cov.coverage * 100).toFixed(1) + '%'} (
        {cov.assessed}/{cov.completed})
      </div>
      <Table
        headers={['ID', 'Interaction', 'Score', 'Flags']}
        rows={assessments.map((a) => [
          a.id,
          a.interactionId,
          String(a.overallScore),
          a.policyFlags.join('|') || '—',
        ])}
      />
      <button
        type="button"
        className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
        data-testid="eo-qa-assess"
        onClick={() =>
          mutate((s) => {
            const completed = s.interactions.find(
              (i) => i.tenantId === s.currentTenantId && i.status === 'completed'
            );
            if (!completed || !rubric) throw new Error('Need completed interaction + rubric');
            const scores: Record<string, number> = {};
            for (const c of rubric.criteria) scores[c.code] = 85;
            assessInteraction(s, s.currentTenantId, completed.id, scores);
          }, 'qa assess')
        }
      >
        Assess completed interaction
      </button>
      <p className="text-[10px] text-slate-500">
        Limitations: synthetic rubric; not a certified QA program; not for automated discipline.
      </p>
    </PanelShell>
  );
}

function E08({ state }: { state: EnterpriseState }) {
  const risk = assessSlaRisk(state, state.currentTenantId);
  return (
    <PanelShell title="E08 — SLA Risk & Capacity Planning">
      <div data-testid="eo-sla-risk" className="text-xs font-mono">
        Risk: {risk.riskLevel} · backlog={risk.backlogOpen} · mean age=
        {risk.meanBacklogAgeHours == null ? 'n/a' : risk.meanBacklogAgeHours.toFixed(1)}h
      </div>
      <Table
        headers={['Queue', 'Queued', 'Staff target', 'Proj wait (min)']}
        rows={risk.queueProjections.map((q) => [
          q.queueId,
          String(q.queued),
          String(q.staffingTarget),
          String(q.projectedWaitMin),
        ])}
      />
      <p className="text-xs text-slate-300">{risk.staffingRecommendation}</p>
      <ul className="text-[10px] text-slate-500 list-disc pl-4">
        {risk.assumptions.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </PanelShell>
  );
}

function E09({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const incidents = state.incidents.filter((i) => i.tenantId === state.currentTenantId);
  const reports = state.rcaReports.filter((r) => r.tenantId === state.currentTenantId);
  return (
    <PanelShell title="E09 — Root Cause Analysis">
      <Table
        headers={['Incident', 'Severity', 'Status', 'Title']}
        rows={incidents.map((i) => [i.id, i.severity, i.status, i.title])}
      />
      <button
        type="button"
        className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
        data-testid="eo-rca-build"
        disabled={!incidents[0]}
        onClick={() =>
          mutate((s) => {
            buildRcaReport(s, s.currentTenantId, incidents[0]!.id);
          }, 'build RCA')
        }
      >
        Build RCA for first incident
      </button>
      <div data-testid="eo-rca-reports" className="text-xs space-y-2">
        {reports.map((r) => (
          <div key={r.id} className="border border-slate-800 rounded-xl p-2">
            <div>
              {r.id} · validated={String(r.humanValidated)}
            </div>
            <div className="text-amber-300 text-[10px]">{r.causationDisclaimer}</div>
            <button
              type="button"
              className="mt-1 px-2 py-0.5 border border-slate-700 rounded"
              data-testid={`eo-rca-validate-${r.id}`}
              onClick={() =>
                mutate((s) => validateRca(s, s.currentTenantId, r.id), `validate ${r.id}`)
              }
            >
              Human validate
            </button>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function E10({ state }: { state: EnterpriseState }) {
  let report: ReturnType<typeof buildClientPortalReport> | null = null;
  let error: string | null = null;
  try {
    report = buildClientPortalReport(state, state.currentTenantId);
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  return (
    <PanelShell title="E10 — Client Portal">
      {error && <div className="text-xs text-rose-300">{error}</div>}
      {report && (
        <div data-testid="eo-client-portal" className="text-xs space-y-2">
          <div>
            {report.clientName} · {report.contractCode}
          </div>
          <div>Scopes: {report.serviceScopes.join(', ')}</div>
          <Table
            headers={['Metric', 'Value']}
            rows={report.metrics.map((m) => [
              m.code,
              m.status === 'ok' ? String(m.value) : `unavailable: ${m.reason}`,
            ])}
          />
          <div className="text-[10px] text-slate-500">{report.evidenceNote}</div>
        </div>
      )}
    </PanelShell>
  );
}

function E11({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const [agentOut, setAgentOut] = useState<string>('');
  return (
    <PanelShell title="E11 — AI Agent Registry & Evaluation">
      <Table
        headers={['Code', 'Autonomy', 'Kind', 'Version']}
        rows={state.agentDefinitions.map((a) => [
          a.code,
          `L${a.autonomyLevel}`,
          a.implementationKind,
          a.modelOrRuleVersion,
        ])}
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-knowledge"
          onClick={() => {
            const r = runKnowledgeAgent(state, state.currentTenantId, 'order');
            setAgentOut(JSON.stringify(r, null, 2));
          }}
        >
          Run Knowledge Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-triage"
          onClick={() =>
            mutate((s) => {
              const t = s.tickets.find(
                (x) => x.tenantId === s.currentTenantId && x.status === 'new'
              );
              if (!t) {
                createTicket(s, {
                  tenantId: s.currentTenantId,
                  subject: 'order ORD-5555 status',
                  priority: 'medium',
                  category: 'general',
                });
              }
              const ticket =
                s.tickets.find((x) => x.tenantId === s.currentTenantId && x.status === 'new') ??
                s.tickets.find((x) => x.tenantId === s.currentTenantId)!;
              const r = runTicketTriageAgent(s, s.currentTenantId, ticket.id);
              setAgentOut(JSON.stringify(r, null, 2));
            }, 'triage agent')
          }
        >
          Run Triage Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-sla"
          onClick={() => setAgentOut(JSON.stringify(runSlaRiskAgent(state, state.currentTenantId), null, 2))}
        >
          SLA Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-report"
          onClick={() =>
            setAgentOut(JSON.stringify(runReportingAgent(state, state.currentTenantId), null, 2))
          }
        >
          Reporting Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-compliance"
          onClick={() =>
            setAgentOut(
              JSON.stringify(runComplianceAgent(state, 'email test@x.com ORD-1111'), null, 2)
            )
          }
        >
          Compliance Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-integration"
          onClick={() => {
            const t = state.tickets.find((x) => x.tenantId === state.currentTenantId);
            setAgentOut(
              JSON.stringify(
                runIntegrationAgent(state, state.currentTenantId, t?.id ?? 'none'),
                null,
                2
              )
            );
          }}
        >
          Integration Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-rca"
          onClick={() =>
            mutate((s) => {
              const inc = s.incidents.find((i) => i.tenantId === s.currentTenantId);
              if (!inc) throw new Error('No incident');
              const r = runRcaAgent(s, s.currentTenantId, inc.id);
              setAgentOut(JSON.stringify(r, null, 2));
            }, 'rca agent')
          }
        >
          RCA Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-agent-qa"
          onClick={() =>
            mutate((s) => {
              const rubric = s.qaRubrics.find((r) => r.tenantId === s.currentTenantId);
              const completed = s.interactions.find(
                (i) => i.tenantId === s.currentTenantId && i.status === 'completed'
              );
              if (!rubric || !completed) throw new Error('Need rubric+completed');
              const scores: Record<string, number> = {};
              for (const c of rubric.criteria) scores[c.code] = 80;
              const r = runQaAgent(s, s.currentTenantId, completed.id, scores);
              setAgentOut(JSON.stringify(r, null, 2));
            }, 'qa agent')
          }
        >
          QA Agent
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-indigo-700 rounded-lg"
          data-testid="eo-run-eval"
          onClick={() => {
            const report = runEvaluationSuite(42);
            setAgentOut(
              `passed=${report.passed} failed=${report.failed}\n` +
                JSON.stringify(report.confusionMatrix, null, 2) +
                '\n' +
                report.limitations.join('\n')
            );
          }}
        >
          Run evaluation lab
        </button>
      </div>
      <pre
        className="text-[10px] font-mono text-slate-400 max-h-48 overflow-auto bg-slate-950 border border-slate-800 rounded-xl p-2"
        data-testid="eo-agent-out"
      >
        {agentOut || 'Agent output…'}
      </pre>
      <p className="text-[10px] text-slate-500">
        All agents are deterministic_rules or lexical_retrieval — not live LLM agents.
      </p>
    </PanelShell>
  );
}

function E12({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const approvals = state.approvals.filter((a) => a.tenantId === state.currentTenantId);
  const receipts = state.actionReceipts.filter((r) => r.tenantId === state.currentTenantId);
  return (
    <PanelShell title="E12 — Governed Tool Gateway (MCP-inspired simulation)">
      <p className="text-xs text-slate-500">
        MCP is an interoperability protocol, not a security boundary. No live MCP transport in this
        reference.
      </p>
      <div className="text-[10px] text-slate-400 font-mono">
        Authority: {([1, 2, 3, 4] as const).map((l) => `L${l}=${AUTHORITY_LABELS[l]}`).join(' · ')}
      </div>
      <Table
        headers={['Tool', 'Sensitive', 'Auth', 'Rate/min']}
        rows={state.tools.map((t) => [
          t.name,
          String(t.sensitiveWrite),
          `L${t.requiredAuthority}`,
          String(t.rateLimitPerMinute),
        ])}
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-gw-prepare"
          onClick={() =>
            mutate((s) => {
              invokeTool(s, {
                toolName: 'ticket.create',
                tenantId: s.currentTenantId,
                args: {
                  tenantId: s.currentTenantId,
                  subject: 'Gateway governed create',
                  priority: 'low',
                },
                idempotencyKey: `gw-${Date.now()}`,
                prepareOnly: true,
              });
            }, 'gateway prepare')
          }
        >
          Prepare sensitive write
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-gw-approve"
          onClick={() =>
            mutate((s) => {
              const pending = s.approvals.find(
                (a) => a.tenantId === s.currentTenantId && a.status === 'pending'
              );
              if (!pending) throw new Error('No pending approval');
              const approver =
                s.agents.find(
                  (a) =>
                    a.role === 'supervisor' &&
                    a.tenantIds.includes(s.currentTenantId) &&
                    a.id !== pending.requestingIdentity
                ) ?? s.agents.find((a) => a.role === 'platform_admin');
              if (!approver) throw new Error('No approver');
              setIdentity(s, approver.id);
              decideApproval(s, pending.id, 'approved', 'Supervisor approved');
            }, 'approve pending')
          }
        >
          Approve pending
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-gw-execute"
          onClick={() =>
            mutate((s) => {
              const approved = s.approvals.find(
                (a) => a.tenantId === s.currentTenantId && a.status === 'approved' && a.operation
              );
              if (!approved?.operation) throw new Error('No approved bound op');
              setIdentity(s, approved.requestingIdentity);
              invokeTool(s, {
                toolName: approved.operation.toolName,
                tenantId: approved.tenantId,
                args: {
                  tenantId: approved.tenantId,
                  subject: 'Gateway governed create',
                  priority: 'low',
                },
                idempotencyKey: `gw-exec-${approved.id}`,
                approvalId: approved.id,
              });
            }, 'execute approved')
          }
        >
          Execute approved
        </button>
        <button
          type="button"
          className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
          data-testid="eo-gw-revoke"
          onClick={() =>
            mutate((s) => {
              const pending = s.approvals.find(
                (a) => a.tenantId === s.currentTenantId && (a.status === 'pending' || a.status === 'approved')
              );
              if (!pending) throw new Error('Nothing to revoke');
              revokeApproval(s, pending.id, 'Revoked from UI');
            }, 'revoke')
          }
        >
          Revoke
        </button>
      </div>
      <div data-testid="eo-approval-list" className="text-xs font-mono text-slate-400">
        Approvals: {approvals.map((a) => `${a.id}:${a.status}`).join(', ') || 'none'}
      </div>
      <div data-testid="eo-receipt-list" className="text-xs font-mono text-slate-400">
        Receipts: {receipts.map((r) => `${r.id}:${r.status}`).join(', ') || 'none'}
      </div>
    </PanelShell>
  );
}

function E13({
  state,
  mutate,
}: {
  state: EnterpriseState;
  mutate: Props['mutate'];
}) {
  const adapters = state.integrationAdapters.filter((a) => a.tenantId === state.currentTenantId);
  const events = state.integrationEvents.filter((e) => e.tenantId === state.currentTenantId);
  const projections = state.externalProjections.filter((p) => p.tenantId === state.currentTenantId);
  return (
    <PanelShell title="E13 — Integration Center">
      <Table
        headers={['Adapter', 'Kind', 'Healthy', 'Last sync']}
        rows={adapters.map((a) => [
          a.name,
          a.systemKind,
          String(a.healthy),
          a.lastSyncAt ?? 'never',
        ])}
      />
      <Table
        headers={['Event', 'Status', 'Attempts', 'Ticket']}
        rows={events.map((e) => [
          e.id,
          e.status,
          String(e.attempts),
          e.relatedTicketId ?? '—',
        ])}
      />
      <Table
        headers={['Projection', 'Local ticket', 'External', 'Status']}
        rows={projections.map((p) => [
          p.id,
          p.localTicketId,
          p.externalId ?? '—',
          p.status,
        ])}
      />
      <button
        type="button"
        className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
        data-testid="eo-int-prepare-sync"
        onClick={() =>
          mutate((s) => {
            const ticket = s.tickets.find(
              (t) =>
                t.tenantId === s.currentTenantId &&
                (t.syncStatus === 'failed' || t.syncStatus === 'pending')
            );
            if (!ticket) throw new Error('No failed/pending ticket');
            invokeTool(s, {
              toolName: 'integration.itsm_sync',
              tenantId: s.currentTenantId,
              args: { tenantId: s.currentTenantId, ticketId: ticket.id },
              idempotencyKey: `ui-sync-prep-${ticket.id}-${Date.now()}`,
              prepareOnly: true,
            });
          }, 'prepare ITSM sync')
        }
      >
        Prepare ITSM sync (L4)
      </button>
      <button
        type="button"
        className="px-2 py-1 text-xs border border-slate-700 rounded-lg"
        data-testid="eo-int-approve-exec"
        onClick={() =>
          mutate((s) => {
            const pending = s.approvals.find(
              (a) =>
                a.tenantId === s.currentTenantId &&
                a.status === 'pending' &&
                a.actionType === 'integration.itsm_sync'
            );
            if (!pending?.operation) throw new Error('No pending ITSM sync approval');
            const requester = pending.requestingIdentity;
            const approver =
              s.agents.find(
                (a) =>
                  a.id !== requester &&
                  (a.role === 'ops_manager' || a.role === 'platform_admin') &&
                  (a.role === 'platform_admin' || a.tenantIds.includes(s.currentTenantId))
              ) ?? s.agents.find((a) => a.role === 'platform_admin');
            if (!approver) throw new Error('No approver');
            setIdentity(s, approver.id);
            decideApproval(s, pending.id, 'approved', 'Integration SoD approve');
            setIdentity(s, requester);
            const args = {
              tenantId: pending.tenantId,
              ticketId: pending.operation.targetId,
            };
            invokeTool(s, {
              toolName: 'integration.itsm_sync',
              tenantId: pending.tenantId,
              args,
              idempotencyKey: `ui-sync-exec-${pending.id}`,
              approvalId: pending.id,
            });
          }, 'approve+execute ITSM sync')
        }
      >
        Approve + execute sync
      </button>
      <p className="text-[10px] text-slate-500" data-testid="eo-int-note">
        Replay/sync requires L4 gateway approval. delivery_failed ≠ external SoR success. localStorage is
        not a trusted security boundary.
      </p>
    </PanelShell>
  );
}

function E14({ state }: { state: EnterpriseState }) {
  const dash = buildBiDashboard(state, state.currentTenantId);
  return (
    <PanelShell title="E14 — Data & Business Intelligence">
      <Table
        headers={['KPI', 'Status/Value', 'Unit']}
        rows={dash.metrics.map((m) => [
          m.code,
          m.status === 'ok' ? String(Math.round(m.value * 1000) / 1000) : `n/a — ${m.reason}`,
          m.status === 'ok' ? m.unit : '—',
        ])}
      />
      <div data-testid="eo-bi-quality" className="text-xs font-mono text-slate-400">
        DQ: missing handle={dash.dataQuality.interactionsMissingHandleTime} pending sync=
        {dash.dataQuality.ticketsPendingSync} failed sync={dash.dataQuality.ticketsFailedSync}
      </div>
      <p className="text-[10px] text-slate-500">{dash.limitations}</p>
    </PanelShell>
  );
}

function E15({ state }: { state: EnterpriseState }) {
  const red = redactSyntheticPii('Call +34123456789 about ORD-4242 / user@example.com');
  return (
    <PanelShell title="E15 — Identity, Security & Governance">
      <p className="text-xs text-amber-200/80" data-testid="eo-prod-isolation">
        {productionIsolationNote()}
      </p>
      <Table
        headers={['Identity', 'Role', 'Tenants', 'Active']}
        rows={accessReviewRows(state).map((r) => [
          r.identity,
          r.role,
          r.tenants.join('|'),
          String(r.active),
        ])}
      />
      <div data-testid="eo-redaction" className="text-xs font-mono text-slate-300">
        Redaction preview: {red.redacted}
      </div>
      <Table
        headers={['Record', 'Retain days', 'Rationale']}
        rows={retentionPolicySummary().map((r) => [r.recordType, String(r.retainDays), r.rationale])}
      />
    </PanelShell>
  );
}

function E16({ state }: { state: EnterpriseState }) {
  const model = buildFinOpsModel(state, state.currentTenantId);
  return (
    <PanelShell title="E16 — FinOps & Commercial Intelligence">
      <div data-testid="eo-finops" className="text-xs font-mono space-y-1">
        <div>
          Period {model.period}: total={model.totalCostCents}¢ · CPC=
          {model.costPerContactCents == null ? 'n/a' : model.costPerContactCents.toFixed(2)}¢
        </div>
        <div>
          FTE monthly={model.fteBasedMonthlyCents}¢ · Outcome monthly=
          {model.outcomeOrientedMonthlyCents}¢
        </div>
      </div>
      <Table
        headers={['Scenario', 'Annual ¢', 'Assumption']}
        rows={model.tcoSensitivity.map((s) => [s.label, String(s.annualCents), s.assumption])}
      />
      <p className="text-[10px] text-slate-500">{model.limitations}</p>
      <p className="text-[10px] text-slate-500">{model.comparisonNote}</p>
    </PanelShell>
  );
}
