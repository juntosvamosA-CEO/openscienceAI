import React, { useMemo, useState } from 'react';
import {
  Activity,
  Boxes,
  Brain,
  ClipboardList,
  Gauge,
  Map,
  Radar,
  Scale,
  Shield,
  Sparkles,
  Warehouse,
  Waypoints,
} from 'lucide-react';
import { setRole, completePick } from '../application/commands';
import type { WarehouseRole, WarehouseState } from '../domain/types';
import { createSeedWarehouseState } from '../fixtures/seedState';
import {
  exportSnapshot,
  importSnapshot,
  loadOrSeed,
  PERSISTENCE_LIMITATION,
  resetLocalStorage,
  saveToLocalStorage,
} from '../storage/localStore';
import { ModulePanel, type ModuleId } from './modules/ModulePanels';
import { hydrateWarehouseIdSequence } from '../domain/ids';

const MODULES: Array<{ id: ModuleId; label: string; icon: typeof ClipboardList }> = [
  { id: 'W01', label: 'Control Room', icon: Radar },
  { id: 'W02', label: 'Facility Model', icon: Warehouse },
  { id: 'W03', label: 'Storage Intel', icon: Boxes },
  { id: 'W04', label: 'Slotting', icon: Waypoints },
  { id: 'W05', label: 'Picking', icon: Map },
  { id: 'W06', label: 'Productivity', icon: Gauge },
  { id: 'W07', label: 'Exceptions', icon: Activity },
  { id: 'W08', label: 'Simulation', icon: Sparkles },
  { id: 'W09', label: 'Forecast', icon: ClipboardList },
  { id: 'W10', label: 'BI / Sensitivity', icon: Scale },
  { id: 'W11', label: 'Knowledge', icon: Brain },
  { id: 'W12', label: 'Governance', icon: Shield },
];

const ROLES: WarehouseRole[] = [
  'operator',
  'team_leader',
  'problem_solver',
  'control_room',
  'ops_manager',
  'platform_admin',
  'viewer',
];

export const WarehouseWorkbench: React.FC = () => {
  const [state, setState] = useState<WarehouseState>(() => loadOrSeed(42));
  const [moduleId, setModuleId] = useState<ModuleId>('W01');
  const [log, setLog] = useState<string[]>([]);
  const [importError, setImportError] = useState<string | null>(null);

  const pushLog = (msg: string) =>
    setLog((prev) => [`${new Date().toISOString()} — ${msg}`, ...prev].slice(0, 40));

  const mutate = (fn: (s: WarehouseState) => void, label: string) => {
    setState((prev) => {
      const next = structuredClone(prev);
      try {
        fn(next);
        pushLog(label);
        return next;
      } catch (e) {
        pushLog(`ERROR: ${e instanceof Error ? e.message : String(e)}`);
        return prev;
      }
    });
  };

  const openExceptions = state.exceptions.filter((e) => !['resolved', 'closed'].includes(e.state));
  const queuedStow = useMemo(
    () => state.tasks.filter((t) => t.kind === 'stow' && t.status === 'queued').length,
    [state.tasks]
  );

  return (
    <div
      className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 md:p-6 space-y-4"
      data-testid="warehouse-workbench"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono text-teal-300 uppercase tracking-wider">
            AI-Augmented Warehouse Operations — Reference Laboratory
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Synthetic Fulfillment Intelligence (W01–W12)
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-3xl">{state.meta.simulationLabel}</p>
          <p className="text-[11px] text-slate-500 font-mono mt-1">{PERSISTENCE_LIMITATION}</p>
          <p className="text-[11px] text-slate-500 mt-1">
            Independent field-based engineering concept from August 2026 operational immersion. Not an official
            corporate project, live WMS integration, or measured production deployment.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Role
            <select
              className="bg-transparent text-teal-300"
              value={state.currentRole}
              data-testid="wh-role-select"
              onChange={(e) =>
                mutate((s) => setRole(s, e.target.value as WarehouseRole), `Role → ${e.target.value}`)
              }
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            data-testid="wh-save-local"
            onClick={() => {
              saveToLocalStorage(state);
              pushLog('Saved local snapshot');
            }}
          >
            Save local
          </button>
          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            data-testid="wh-reset-seed"
            onClick={() => {
              resetLocalStorage();
              const seeded = createSeedWarehouseState(42);
              hydrateWarehouseIdSequence(seeded);
              setState(seeded);
              pushLog('Reset to seed 42');
            }}
          >
            Reset seed
          </button>
          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            data-testid="wh-export"
            onClick={() => {
              const blob = new Blob([exportSnapshot(state)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'warehouse-snapshot.json';
              a.click();
              URL.revokeObjectURL(url);
              pushLog('Exported snapshot');
            }}
          >
            Export
          </button>
          <label className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 cursor-pointer">
            Import
            <input
              type="file"
              accept="application/json"
              className="hidden"
              data-testid="wh-import"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  const text = await file.text();
                  const next = importSnapshot(text);
                  setState(next);
                  setImportError(null);
                  pushLog('Imported snapshot');
                } catch (err) {
                  setImportError(err instanceof Error ? err.message : String(err));
                  pushLog(`Import failed: ${err instanceof Error ? err.message : String(err)}`);
                }
              }}
            />
          </label>
        </div>
      </div>

      {importError && (
        <div className="text-xs text-rose-300 font-mono" data-testid="wh-import-error">
          {importError}
        </div>
      )}

      <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400">
        <span data-testid="wh-stat-stow-backlog">Stow backlog: {queuedStow}</span>
        <span data-testid="wh-stat-exceptions">Open exceptions: {openExceptions.length}</span>
        <span>Autonomy cap: {state.meta.autonomyCap}</span>
        <span>Seed: {state.meta.seed}</span>
        <button
          type="button"
          className="underline text-teal-300"
          data-testid="complete-pick"
          onClick={() => {
            const pick = state.tasks.find((t) => t.kind === 'pick' && t.status === 'queued');
            if (!pick) {
              pushLog('No queued pick');
              return;
            }
            mutate((s) => completePick(s, pick.id), `pick ${pick.id}`);
          }}
        >
          Complete queued pick
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => {
          const Icon = m.icon;
          const active = moduleId === m.id;
          return (
            <button
              key={m.id}
              type="button"
              data-testid={`module-${m.id}`}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs border ${
                active
                  ? 'bg-teal-950/80 border-teal-500 text-teal-100'
                  : 'bg-slate-950 border-slate-800 text-slate-300'
              }`}
              onClick={() => setModuleId(m.id)}
            >
              <Icon className="w-3.5 h-3.5" />
              {m.id} {m.label}
            </button>
          );
        })}
      </div>

      <ModulePanel moduleId={moduleId} state={state} mutate={mutate} />

      <div className="border-t border-slate-800 pt-3">
        <div className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">Audit / action log</div>
        <ul className="text-[11px] font-mono text-slate-400 max-h-28 overflow-auto space-y-0.5" data-testid="wh-log">
          {log.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
