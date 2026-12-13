import React, { useMemo, useState } from 'react';
import type { WarehouseState } from '../../domain/types';
import { buildControlRoomSnapshot } from '../../application/controlRoom';
import { projectFacilityModel } from '../../application/warehouseModel';
import { analyzeStorageAvailability } from '../../application/storageIntel';
import { topFeasibleRecommendations } from '../../application/dynamicSlotting';
import { comparePickRoutingStrategies, defaultPickSample } from '../../application/pickingAnalysis';
import {
  analyzeProductivity,
  DEFAULT_PRODUCTIVITY_PARAMS,
  FIELD_REPORTED_BENCHMARK_NOTE,
} from '../../application/productivity';
import { assignException, resolveException } from '../../application/exceptions';
import { persistExperimentResults, runStowExperiment } from '../../application/simulation';
import { forecastCapacity } from '../../application/capacityForecast';
import {
  computeOperationalIndicators,
  defaultSensitivityScenarios,
} from '../../application/businessIntel';
import { searchKnowledge } from '../../application/knowledge';
import {
  AUTONOMY_LABELS,
  decideApproval,
  requestApproval,
  responsibleAiLimitations,
} from '../../application/governance';
import {
  attemptStow,
  requestBoundStowApproval,
  updateSlottingWeights,
} from '../../application/commands';

export type ModuleId =
  | 'W01'
  | 'W02'
  | 'W03'
  | 'W04'
  | 'W05'
  | 'W06'
  | 'W07'
  | 'W08'
  | 'W09'
  | 'W10'
  | 'W11'
  | 'W12';

interface Props {
  moduleId: ModuleId;
  state: WarehouseState;
  mutate: (fn: (s: WarehouseState) => void, label: string) => void;
}

export const ModulePanel: React.FC<Props> = ({ moduleId, state, mutate }) => {
  switch (moduleId) {
    case 'W01':
      return <ControlRoomPanel state={state} />;
    case 'W02':
      return <ModelPanel state={state} />;
    case 'W03':
      return <StorageIntelPanel state={state} />;
    case 'W04':
      return <SlottingPanel state={state} mutate={mutate} />;
    case 'W05':
      return <PickingPanel state={state} />;
    case 'W06':
      return <ProductivityPanel state={state} />;
    case 'W07':
      return <ExceptionPanel state={state} mutate={mutate} />;
    case 'W08':
      return <SimulationPanel state={state} mutate={mutate} />;
    case 'W09':
      return <ForecastPanel state={state} />;
    case 'W10':
      return <BiPanel state={state} />;
    case 'W11':
      return <KnowledgePanel state={state} />;
    case 'W12':
      return <GovernancePanel state={state} mutate={mutate} />;
    default:
      return null;
  }
};

function PanelShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3" data-testid="module-panel">
      <h3 className="text-sm font-semibold text-cyan-200">{title}</h3>
      {children}
    </div>
  );
}

function ControlRoomPanel({ state }: { state: WarehouseState }) {
  const snap = useMemo(() => buildControlRoomSnapshot(state), [state]);
  return (
    <PanelShell title="W01 — Control Room">
      <p className="text-xs text-slate-400">{snap.disclaimer}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono" data-testid="control-room-kpis">
        <Kpi label="Stow backlog" value={String(snap.backlog.stowQueued)} />
        <Kpi label="Pick backlog" value={String(snap.backlog.pickQueued)} />
        <Kpi label="Occupancy %" value={snap.occupancyPct === null ? 'n/a' : String(snap.occupancyPct)} />
        <Kpi label="Open exceptions" value={String(snap.exceptionsOpen)} />
        <Kpi
          label="Sim stow/h"
          value={snap.throughput.simulatedStowPerHour === null ? 'n/a' : String(snap.throughput.simulatedStowPerHour)}
        />
        <Kpi label="Congestion events" value={String(snap.congestionActive)} />
      </div>
      <ul className="text-xs text-slate-300 space-y-1">
        {snap.actionableNavigation.map((a) => (
          <li key={a.module}>
            → {a.module}: {a.reason}
          </li>
        ))}
      </ul>
    </PanelShell>
  );
}

function ModelPanel({ state }: { state: WarehouseState }) {
  const model = useMemo(() => projectFacilityModel(state), [state]);
  return (
    <PanelShell title="W02 — Warehouse Model">
      <p className="text-xs text-slate-400">{model.disclaimer}</p>
      <p className="text-xs font-mono text-slate-400">
        Graph nodes={model.graph.nodeCount} edges={model.graph.edgeCount}
      </p>
      <div className="space-y-3" data-testid="facility-model">
        {model.floors.map((f) => (
          <div key={f.id} className="border border-slate-800 rounded-xl p-3">
            <div className="text-sm text-white font-medium">{f.name}</div>
            <div className="mt-2 grid gap-2 md:grid-cols-2">
              {f.zones.map((z) => (
                <div key={z.id} className="bg-slate-950/60 rounded-lg p-2 text-xs">
                  <div className="text-cyan-300 font-mono">
                    {z.code} — {z.name}
                  </div>
                  <div className="text-slate-400">
                    locs={z.locationCount} meanOcc={z.meanOccupancyPct}% blocked={z.blockedCount}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {z.locations.slice(0, 12).map((l) => (
                      <span
                        key={l.id}
                        title={`${l.code} ${l.occupancyPct}%`}
                        className={`inline-block w-3 h-3 rounded-sm ${
                          l.status !== 'available'
                            ? 'bg-rose-700'
                            : l.occupancyPct > 80
                              ? 'bg-amber-500'
                              : l.occupancyPct > 40
                                ? 'bg-cyan-700'
                                : 'bg-emerald-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function StorageIntelPanel({ state }: { state: WarehouseState }) {
  const [productId, setProductId] = useState('PRD-LONG');
  const rows = useMemo(() => analyzeStorageAvailability(state, productId, 1), [state, productId]);
  const feasible = rows.filter((r) => r.feasibleForProduct);
  const infeasible = rows.filter((r) => r.feasibleForProduct === false);
  return (
    <PanelShell title="W03 — Storage Intelligence">
      <label className="text-xs flex gap-2 items-center">
        Product
        <select
          className="bg-slate-950 border border-slate-700 rounded px-2 py-1"
          data-testid="storage-product"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          {state.products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.sku}
            </option>
          ))}
        </select>
      </label>
      <p className="text-xs text-slate-400" data-testid="storage-summary">
        Feasible {feasible.length} / Infeasible {infeasible.length} (volume alone ≠ fit)
      </p>
      <div className="max-h-56 overflow-auto text-xs font-mono">
        <table className="w-full">
          <thead>
            <tr className="text-slate-500 text-left">
              <th>Loc</th>
              <th>Occ%</th>
              <th>Friction</th>
              <th>Fit</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 40).map((r) => (
              <tr key={r.locationId} className="border-t border-slate-800">
                <td>{r.code}</td>
                <td>{r.occupancyPct}</td>
                <td>{r.searchFrictionRisk}</td>
                <td>{r.feasibleForProduct ? 'yes' : (r.infeasibleReasons ?? []).join(',')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelShell>
  );
}

function SlottingPanel({
  state,
  mutate,
}: {
  state: WarehouseState;
  mutate: Props['mutate'];
}) {
  const queuedStows = state.tasks.filter((t) => t.kind === 'stow' && t.status === 'queued');
  const [taskId, setTaskId] = useState(queuedStows[0]?.id ?? '');
  const task = state.tasks.find((t) => t.id === taskId && t.status === 'queued') ?? queuedStows[0];
  const recs = useMemo(
    () =>
      task
        ? topFeasibleRecommendations(state, task.productId, task.units, 5)
        : [],
    [state, task]
  );
  const pendingForTask = state.approvals.find(
    (a) =>
      a.status === 'pending' &&
      a.operation?.taskId === task?.id &&
      a.operation?.destinationLocationId === recs[0]?.locationId
  );
  const approvedForTask = state.approvals.find(
    (a) =>
      a.status === 'approved' &&
      a.operation?.taskId === task?.id &&
      a.operation?.destinationLocationId === recs[0]?.locationId
  );
  return (
    <PanelShell title="W04 — Dynamic Slotting">
      <p className="text-xs text-slate-400">
        Recommendations are bound to the selected task&apos;s product, quantity and current state.
        Manual execution ≠ recommendation-driven L3 assignment.
      </p>
      <div className="flex flex-wrap gap-2 text-xs" data-testid="slot-task-bind">
        <label className="flex items-center gap-2">
          Task
          <select
            className="bg-slate-950 border border-slate-700 rounded px-2 py-1"
            data-testid="slot-task"
            value={task?.id ?? ''}
            onChange={(e) => setTaskId(e.target.value)}
          >
            {queuedStows.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} · {t.productId} ×{t.units}
              </option>
            ))}
          </select>
        </label>
        {task && (
          <span className="font-mono text-teal-300" data-testid="slot-task-meta">
            product={task.productId} qty={task.units} stateVersion={state.meta.stateVersion}
          </span>
        )}
        <button
          type="button"
          className="px-2 py-1 rounded bg-slate-800 border border-slate-600"
          data-testid="weight-travel"
          onClick={() => mutate((s) => updateSlottingWeights(s, { travel: s.slottingWeights.travel + 0.2 }), 'weights+travel')}
        >
          +travel weight
        </button>
        {task && recs[0] && (
          <>
            <button
              type="button"
              className="px-2 py-1 rounded bg-slate-800 border border-slate-600"
              data-testid="manual-stow-top"
              onClick={() =>
                mutate((s) => {
                  const r = attemptStow(s, task.id, recs[0]!.locationId, { executionMode: 'manual' });
                  if (!r.ok) throw new Error(r.reasons?.join(',') ?? 'stow failed');
                }, `manual stow ${task.id} → ${recs[0]!.locationId}`)
              }
            >
              Manual stow at top location
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded bg-cyan-900 border border-cyan-600"
              data-testid="request-l3-top"
              onClick={() =>
                mutate((s) => {
                  requestBoundStowApproval(s, task.id, recs[0]!.locationId);
                }, `L3 request ${task.id} → ${recs[0]!.locationId}`)
              }
            >
              Request L3 for top recommendation
            </button>
            {pendingForTask && (
              <button
                type="button"
                className="px-2 py-1 rounded bg-emerald-900 border border-emerald-700"
                data-testid="approve-slot-l3"
                onClick={() =>
                  mutate((s) => {
                    s.currentRole = 'ops_manager';
                    decideApproval(s, pendingForTask.id, 'approved', 'Approve top recommendation');
                  }, 'approved top recommendation')
                }
              >
                Approve L3 (ops_manager)
              </button>
            )}
            {approvedForTask && (
              <button
                type="button"
                className="px-2 py-1 rounded bg-teal-900 border border-teal-600"
                data-testid="apply-top-slot"
                onClick={() =>
                  mutate((s) => {
                    const r = attemptStow(s, task.id, recs[0]!.locationId, {
                      executionMode: 'recommendation',
                      approvalId: approvedForTask.id,
                    });
                    if (!r.ok) throw new Error(r.reasons?.join(',') ?? 'stow failed');
                  }, `recommendation stow ${task.id} → ${recs[0]!.locationId}`)
                }
              >
                Execute approved recommendation
              </button>
            )}
          </>
        )}
      </div>
      <ul className="text-xs space-y-2" data-testid="slot-recommendations">
        {recs.map((r) => (
          <li key={r.locationId} className="border border-slate-800 rounded-lg p-2">
            <div className="font-mono text-cyan-300">
              #{r.rank} {r.locationId} score={r.score.toFixed(2)}
            </div>
            <div className="text-slate-400">{r.explanation}</div>
          </li>
        ))}
        {!task && <li className="text-slate-500">No queued stow task — recommendations unavailable</li>}
      </ul>
    </PanelShell>
  );
}

function PickingPanel({ state }: { state: WarehouseState }) {
  const sample = defaultPickSample(state, 6);
  const cmp = useMemo(() => comparePickRoutingStrategies(state, sample), [state, sample]);
  const pickTask = state.tasks.find((t) => t.kind === 'pick' && t.status === 'queued');
  return (
    <PanelShell title="W05 — Picking Analysis">
      <p className="text-xs text-slate-400">{cmp.interpretation}</p>
      <ul className="text-xs font-mono space-y-1" data-testid="pick-strategies">
        {cmp.strategies.map((s) => (
          <li key={s.id}>
            {s.id}: {s.tourDistanceM}m — {s.note}
          </li>
        ))}
      </ul>
      <p className="text-xs">Δ sequential−NN = {cmp.deltaM}m</p>
      {pickTask && (
        <p className="text-xs text-slate-500">Queued pick {pickTask.id} @ {pickTask.assignedLocationId}</p>
      )}
    </PanelShell>
  );
}

function ProductivityPanel({ state }: { state: WarehouseState }) {
  const [observed, setObserved] = useState(180);
  const analysis = useMemo(() => analyzeProductivity(state, 'OP-ANON-01', observed), [state, observed]);
  return (
    <PanelShell title="W06 — Productivity Intelligence">
      <p className="text-xs text-amber-200/80">{analysis.disclaimer}</p>
      <p className="text-xs text-slate-400">{FIELD_REPORTED_BENCHMARK_NOTE.note}</p>
      <p className="text-xs text-slate-500 font-mono">
        Synthetic bases (configurable): stow {DEFAULT_PRODUCTIVITY_PARAMS.syntheticStowBasePerHour}/h · pick{' '}
        {DEFAULT_PRODUCTIVITY_PARAMS.syntheticPickBasePerHour}/h — not field-calibrated
      </p>
      <label className="text-xs flex gap-2 items-center">
        Observed rate/h
        <input
          type="number"
          className="bg-slate-950 border border-slate-700 rounded px-2 py-1 w-24"
          data-testid="observed-rate"
          value={observed}
          onChange={(e) => setObserved(Number(e.target.value))}
        />
      </label>
      <div className="text-xs font-mono space-y-1" data-testid="productivity-result">
        <div>Workload: {analysis.workloadKind}</div>
        <div>
          Expected (illustrative):{' '}
          {analysis.expectedRatePerHour === null ? 'n/a' : analysis.expectedRatePerHour}
        </div>
        <div>
          Residual (diagnostic only):{' '}
          {analysis.residualDiagnostic === null ? 'n/a' : analysis.residualDiagnostic}
        </div>
        {analysis.unavailableReason && <div className="text-amber-300">{analysis.unavailableReason}</div>}
        {analysis.drivers.map((d) => (
          <div key={d.factor}>
            {d.factor}: {d.contribution} ({d.note})
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function ExceptionPanel({
  state,
  mutate,
}: {
  state: WarehouseState;
  mutate: Props['mutate'];
}) {
  const open = state.exceptions.filter((e) => !['resolved', 'closed'].includes(e.state));
  return (
    <PanelShell title="W07 — Exception Management">
      <ul className="text-xs space-y-2" data-testid="exception-list">
        {open.map((e) => (
          <li key={e.id} className="border border-slate-800 rounded-lg p-2">
            <div className="font-mono text-rose-300">
              {e.id} [{e.severity}] {e.title} — {e.state}
            </div>
            <div className="text-slate-500">Owner: {e.ownerRole} · Audit events: {e.audit.length}</div>
            <div className="flex gap-2 mt-1">
              <button
                type="button"
                className="px-2 py-1 rounded bg-slate-800 border border-slate-600"
                data-testid={`assign-${e.id}`}
                onClick={() => mutate((s) => assignException(s, e.id, 'OP-ANON-PS-01'), `assign ${e.id}`)}
              >
                Assign
              </button>
              <button
                type="button"
                className="px-2 py-1 rounded bg-emerald-900 border border-emerald-700"
                data-testid={`resolve-${e.id}`}
                onClick={() =>
                  mutate((s) => resolveException(s, e.id, 'Synthetic resolution — location guidance applied'), `resolve ${e.id}`)
                }
              >
                Resolve
              </button>
            </div>
          </li>
        ))}
      </ul>
    </PanelShell>
  );
}

function SimulationPanel({
  state,
  mutate,
}: {
  state: WarehouseState;
  mutate: Props['mutate'];
}) {
  const [tasksPerSeed, setTasksPerSeed] = useState(8);
  const [result, setResult] = useState<ReturnType<typeof runStowExperiment> | null>(null);
  return (
    <PanelShell title="W08 — Simulation Laboratory">
      <p className="text-xs text-amber-200/80">
        Paired CRN design · sample size = replications · synthetic only — not measured warehouse improvements.
      </p>
      <div className="flex flex-wrap gap-2 text-xs items-center">
        <label>
          Tasks/seed
          <input
            type="number"
            min={1}
            className="ml-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 w-16"
            data-testid="sim-tasks"
            value={tasksPerSeed}
            onChange={(e) => setTasksPerSeed(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className="px-2 py-1 rounded bg-cyan-900 border border-cyan-600"
          data-testid="run-experiment"
          onClick={() => {
            const exp = runStowExperiment({ seeds: [42, 43, 44], tasksPerSeed, productId: 'PRD-S', units: 1 });
            setResult(exp);
            mutate((s) => persistExperimentResults(s, exp.results), 'experiment persisted');
          }}
        >
          Run A–D experiment
        </button>
      </div>
      {result && (
        <div className="overflow-auto text-xs font-mono" data-testid="experiment-results">
          <table className="w-full">
            <thead>
              <tr className="text-slate-500 text-left">
                <th>Arm</th>
                <th>n_rep</th>
                <th>Mean search</th>
                <th>CI½</th>
                <th>Fail</th>
                <th>Done</th>
                <th>Incomp</th>
                <th>Rate</th>
                <th>Thru/h</th>
              </tr>
            </thead>
            <tbody>
              {result.results.map((r) => (
                <tr key={r.arm} className="border-t border-slate-800">
                  <td>{r.arm}</td>
                  <td>{r.sampleSize}</td>
                  <td>{r.searchDurationSecMean}</td>
                  <td>{r.searchMeanCi95HalfWidth === null ? 'n/a' : r.searchMeanCi95HalfWidth}</td>
                  <td>{r.failedAttemptsMean}</td>
                  <td>{r.completedTasks}</td>
                  <td>{r.incompleteTasks}</td>
                  <td>{r.completionRate}</td>
                  <td data-testid={`thru-${r.arm}`}>
                    {r.simulatedThroughputPerHour === null ? 'n/a' : r.simulatedThroughputPerHour}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-2 space-y-1" data-testid="paired-differences">
            {result.pairedDifferences.map((p) => (
              <div key={p.hypothesisId}>
                {p.hypothesisId} {p.baselineArm}→{p.treatmentArm}: Δsearch {p.meanSearchDeltaSec}s · Δfail{' '}
                {p.meanFailedAttemptsDelta} · Δcompletion {p.completionRateDelta}
              </div>
            ))}
          </div>
          <p className="text-slate-500 mt-2">{result.disclaimer}</p>
        </div>
      )}
      {!result && state.experimentResults.length > 0 && (
        <p className="text-xs text-slate-500">Cached arm rows: {state.experimentResults.length} (re-run for paired Δ)</p>
      )}
    </PanelShell>
  );
}

function ForecastPanel({ state }: { state: WarehouseState }) {
  const [inbound, setInbound] = useState(40);
  const [outbound, setOutbound] = useState(35);
  const forecast = useMemo(
    () => forecastCapacity(state, { inboundUnitsPerHour: inbound, outboundUnitsPerHour: outbound }),
    [state, inbound, outbound]
  );
  return (
    <PanelShell title="W09 — Capacity Forecasting">
      <div className="flex gap-3 text-xs">
        <label>
          Inbound/h
          <input
            type="number"
            className="ml-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 w-16"
            data-testid="forecast-inbound"
            value={inbound}
            onChange={(e) => setInbound(Number(e.target.value))}
          />
        </label>
        <label>
          Outbound/h
          <input
            type="number"
            className="ml-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 w-16"
            data-testid="forecast-outbound"
            value={outbound}
            onChange={(e) => setOutbound(Number(e.target.value))}
          />
        </label>
      </div>
      <ul className="text-xs font-mono space-y-1" data-testid="forecast-points">
        {forecast.points.map((p) => (
          <li key={p.horizonHours}>
            +{p.horizonHours}h → occ {p.projectedOccupancyPct}% · backlog {p.projectedBacklogTasks}
          </li>
        ))}
      </ul>
    </PanelShell>
  );
}

function BiPanel({ state }: { state: WarehouseState }) {
  const indicators = useMemo(() => computeOperationalIndicators(state), [state]);
  const sensitivity = useMemo(() => defaultSensitivityScenarios(), []);
  return (
    <PanelShell title="W10 — Business Intelligence">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs font-mono" data-testid="bi-indicators">
        <Kpi label="Completed" value={String(indicators.completedTasks)} />
        <Kpi label="Failed attempts" value={String(indicators.failedStorageAttempts)} />
        <Kpi label="Open exc" value={String(indicators.openExceptions)} />
        <Kpi label="Occupancy" value={indicators.occupancyPct === null ? 'n/a' : String(indicators.occupancyPct)} />
        <Kpi
          label="Mean search s"
          value={indicators.meanSearchDurationSec === null ? 'n/a' : String(indicators.meanSearchDurationSec)}
        />
        <Kpi
          label="Tasks/exc"
          value={indicators.tasksPerActiveException === null ? 'n/a' : String(indicators.tasksPerActiveException)}
        />
      </div>
      <div className="text-xs space-y-1" data-testid="sensitivity-table">
        {sensitivity.map((s) => (
          <div key={s.id} className="border border-slate-800 rounded p-2">
            {s.label}: net {s.estimatedNetBenefitMinor}¢ — {s.notes}
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function KnowledgePanel({ state }: { state: WarehouseState }) {
  const [q, setQ] = useState('stow exception');
  const hits = useMemo(() => searchKnowledge(state, q), [state, q]);
  return (
    <PanelShell title="W11 — Knowledge Assistant">
      <input
        className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs"
        data-testid="knowledge-query"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search approved SOPs"
      />
      <ul className="text-xs space-y-2" data-testid="knowledge-hits">
        {hits.map((h) => (
          <li key={h.doc.id} className="border border-slate-800 rounded p-2">
            <div className="text-cyan-300 font-mono">
              {h.doc.id} · score {h.score}
            </div>
            <div className="font-medium">{h.doc.title}</div>
            <div className="text-slate-400">{h.doc.body}</div>
            <div className="text-slate-500 mt-1">Source: {h.sourceAttribution}</div>
          </li>
        ))}
      </ul>
    </PanelShell>
  );
}

function GovernancePanel({
  state,
  mutate,
}: {
  state: WarehouseState;
  mutate: Props['mutate'];
}) {
  const limits = responsibleAiLimitations();
  const pending = state.approvals.filter((a) => a.status === 'pending');
  const queuedStow = state.tasks.find((t) => t.kind === 'stow' && t.status === 'queued');
  const topLoc = state.locations.find((l) => l.status === 'available')?.id;
  return (
    <PanelShell title="W12 — Governance">
      <p className="text-xs text-slate-400">
        Cap {state.meta.autonomyCap} ({AUTONOMY_LABELS[state.meta.autonomyCap]}) · L4/L5 conceptual only ·
        stateVersion {state.meta.stateVersion}
      </p>
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          className="px-2 py-1 rounded bg-slate-800 border border-slate-600"
          data-testid="request-l3"
          disabled={!queuedStow || !topLoc}
          onClick={() =>
            mutate((s) => {
              const task = s.tasks.find((t) => t.kind === 'stow' && t.status === 'queued');
              const loc = s.locations.find((l) => l.status === 'available');
              if (!task || !loc) throw new Error('No stow task/location for L3 bind');
              requestBoundStowApproval(s, task.id, loc.id);
            }, 'L3 bound approval requested')
          }
        >
          Request L3 bound stow
        </button>
        <button
          type="button"
          className="px-2 py-1 rounded bg-rose-900 border border-rose-700"
          data-testid="request-l4-blocked"
          onClick={() =>
            mutate((s) => {
              requestApproval(s, 'closed_loop_assign', 'Should fail', 'L4');
            }, 'L4 blocked')
          }
        >
          Attempt L4 (expect block)
        </button>
        {pending[0] && (
          <button
            type="button"
            className="px-2 py-1 rounded bg-emerald-900 border border-emerald-700"
            data-testid="approve-l3"
            onClick={() =>
              mutate(
                (s) => decideApproval(s, pending[0]!.id, 'approved', 'Leader approved synthetic action'),
                'approved'
              )
            }
          >
            Approve pending
          </button>
        )}
        {pending.length === 0 &&
          state.approvals.some((a) => a.status === 'approved' && a.operation) && (
            <button
              type="button"
              className="px-2 py-1 rounded bg-teal-900 border border-teal-600"
              data-testid="execute-l3-stow"
              onClick={() =>
                mutate((s) => {
                  const apr = s.approvals.find((a) => a.status === 'approved' && a.operation);
                  if (!apr?.operation) throw new Error('No approved bound operation');
                  const r = attemptStow(s, apr.operation.taskId, apr.operation.destinationLocationId, {
                    approvalId: apr.id,
                    executionMode: 'recommendation',
                  });
                  if (!r.ok) throw new Error(r.reasons?.join(',') ?? 'stow failed');
                }, 'L3 stow executed')
              }
            >
              Execute approved L3 stow
            </button>
          )}
      </div>
      <ul className="text-xs text-slate-400 list-disc pl-4" data-testid="rai-limits">
        {limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <div className="text-xs font-mono text-slate-500" data-testid="approval-list">
        Approvals: {state.approvals.map((a) => `${a.id}:${a.status}`).join(' | ') || 'none'}
      </div>
    </PanelShell>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
      <div className="text-slate-500">{label}</div>
      <div className="text-white text-sm">{value}</div>
    </div>
  );
}
