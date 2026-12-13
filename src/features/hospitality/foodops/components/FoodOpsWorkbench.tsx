import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ClipboardList,
  Coffee,
  Package,
  RefreshCw,
  Shield,
  Truck,
  Warehouse,
} from 'lucide-react';
import { setRole } from '../application/commands';
import { SCENARIO_RUNNERS } from '../application/scenarios';
import { projectStockBaseMicro } from '../domain/inventoryMath';
import { fromMicro } from '../domain/quantities';
import type { FoodOpsRole, FoodOpsState } from '../domain/types';
import { createSeedFoodOpsState } from '../fixtures/seedState';
import {
  exportSnapshot,
  hydrateIdSequence,
  importSnapshot,
  loadOrSeed,
  PERSISTENCE_LIMITATION,
  resetLocalStorage,
  saveToLocalStorage,
} from '../storage/localStore';
import { ADAPTER_DISCLAIMER } from '../adapters/syntheticAdapters';
import { ModulePanel, type ModuleId } from './modules/ModulePanels';

const MODULES: Array<{ id: ModuleId; label: string; icon: typeof ClipboardList }> = [
  { id: 'F01', label: 'Ops Center', icon: ClipboardList },
  { id: 'F02', label: 'Master data', icon: Package },
  { id: 'F03', label: 'Procurement', icon: Truck },
  { id: 'F04', label: 'Receiving', icon: Truck },
  { id: 'F05', label: 'Stock', icon: Warehouse },
  { id: 'F06', label: 'Counts', icon: ClipboardList },
  { id: 'F07', label: 'Waste', icon: AlertTriangle },
  { id: 'F08', label: 'POS', icon: Package },
  { id: 'F09', label: 'Invoices', icon: ClipboardList },
  { id: 'F10', label: 'Breakfast', icon: Coffee },
  { id: 'F11', label: 'Exceptions', icon: AlertTriangle },
  { id: 'F12', label: 'Analytics', icon: ClipboardList },
  { id: 'F13', label: 'Integration', icon: RefreshCw },
  { id: 'F14', label: 'Governance', icon: Shield },
];

const ROLES: FoodOpsRole[] = ['crew', 'manager', 'finance', 'procurement', 'platform_admin', 'viewer'];

export const FoodOpsWorkbench: React.FC = () => {
  const [state, setState] = useState<FoodOpsState>(() => loadOrSeed('balanced', 42));
  const [moduleId, setModuleId] = useState<ModuleId>('F01');
  const [log, setLog] = useState<string[]>([]);
  const [importError, setImportError] = useState<string | null>(null);

  const pushLog = (msg: string) =>
    setLog((prev) => [`${new Date().toISOString()} — ${msg}`, ...prev].slice(0, 40));

  const mutate = (fn: (s: FoodOpsState) => void, label: string) => {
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

  const eggStock = useMemo(
    () => projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', { includeTheoretical: false }),
    [state.movements]
  );

  const openExceptions = state.exceptions.filter((e) => !['CLOSED', 'RESOLVED'].includes(e.state));

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 md:p-6 space-y-4" data-testid="foodops-workbench">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
            FoodOps 365 — Reference Workbench
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">F&B Operations Control (Synthetic)</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-3xl">{state.meta.simulationLabel}</p>
          <p className="text-[11px] text-slate-500 mt-1 font-mono">{ADAPTER_DISCLAIMER}</p>
          <p className="text-[11px] text-slate-500 font-mono">{PERSISTENCE_LIMITATION}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Role (simulated)
            <select
              className="bg-transparent text-cyan-300"
              value={state.currentRole}
              data-testid="role-select"
              onChange={(e) => mutate((s) => setRole(s, e.target.value as FoodOpsRole), `Role → ${e.target.value}`)}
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
            data-testid="save-local"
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
            data-testid="reset-seed"
            onClick={() => {
              if (typeof window !== 'undefined' && !window.confirm('Reset FoodOps state to seed 42? Unsaved work will be lost.')) {
                return;
              }
              resetLocalStorage();
              const next = createSeedFoodOpsState('balanced', 42);
              hydrateIdSequence(next);
              setState(next);
              pushLog('Reset to seed 42');
            }}
          >
            Reset seed 42
          </button>
          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-200"
            onClick={() => {
              const blob = new Blob([exportSnapshot(state)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'foodops-snapshot.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            Export JSON
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setModuleId(m.id)}
            data-testid={`module-${m.id}`}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border ${
              moduleId === m.id
                ? 'bg-cyan-500/20 border-cyan-600 text-cyan-200'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            {m.id} {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-500">Business date</div>
          <div className="text-white font-bold">{state.businessDate}</div>
        </div>
        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-500">Eggs on hand (WH)</div>
          <div className="text-emerald-300 font-bold" data-testid="egg-stock">
            {fromMicro(eggStock)}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-500">Open exceptions</div>
          <div className="text-amber-300 font-bold">{openExceptions.length}</div>
        </div>
        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-500">POs / receipts / invoices</div>
          <div className="text-white font-bold">
            {state.purchaseOrders.length} / {state.goodsReceipts.length} / {state.invoices.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-3">
          <ModulePanel moduleId={moduleId} state={state} mutate={mutate} onNavigate={setModuleId} />
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3">Scenario runner (A–F)</h3>
            <p className="text-[11px] text-slate-500 mb-2">
              Educational demos. Ordinary module forms above are the primary interface.
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SCENARIO_RUNNERS) as Array<keyof typeof SCENARIO_RUNNERS>).map((id) => (
                <button
                  key={id}
                  type="button"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-[11px] font-mono"
                  onClick={() => {
                    const result = SCENARIO_RUNNERS[id]();
                    setState(result.state);
                    hydrateIdSequence(result.state);
                    pushLog(`Scenario ${id}: ${result.name}`);
                    result.notes.forEach((n) => pushLog(`  ${n}`));
                  }}
                >
                  Run {id}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3">Activity log</h3>
            <ul className="text-[11px] font-mono text-slate-400 space-y-1 max-h-64 overflow-auto">
              {log.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3">Import snapshot</h3>
            <input
              type="file"
              accept="application/json"
              className="text-xs text-slate-400"
              data-testid="import-snapshot"
              onChange={async (e) => {
                setImportError(null);
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  const text = await file.text();
                  const next = importSnapshot(text);
                  setState(next);
                  pushLog('Imported validated snapshot');
                } catch (err) {
                  setImportError(err instanceof Error ? err.message : String(err));
                }
              }}
            />
            {importError && (
              <p className="text-xs text-rose-400 mt-2" data-testid="import-error">
                {importError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
