import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ClipboardList,
  Gauge,
  GitBranch,
  Headphones,
  LayoutDashboard,
  Shield,
  Sparkles,
  Ticket,
  Wallet,
  Waypoints,
} from 'lucide-react';
import type { EnterpriseRole, EnterpriseState } from '../domain/types';
import { createSeedEnterpriseState } from '../fixtures/seedState';
import { hydrateEnterpriseIdSequence } from '../domain/ids';
import { setIdentity, setRole, setTenant } from '../application/governance';
import {
  exportSnapshot,
  importSnapshot,
  loadOrSeed,
  PERSISTENCE_LIMITATION,
  resetLocalStorage,
  saveToLocalStorage,
} from '../storage/localStore';
import { ModulePanel, type ModuleId } from './modules/ModulePanels';

const MODULES: Array<{ id: ModuleId; label: string; icon: typeof ClipboardList }> = [
  { id: 'E01', label: 'Command Center', icon: LayoutDashboard },
  { id: 'E02', label: 'Clients', icon: Building2 },
  { id: 'E03', label: 'Contact Center', icon: Headphones },
  { id: 'E04', label: 'Agent Workspace', icon: Briefcase },
  { id: 'E05', label: 'Ticketing', icon: Ticket },
  { id: 'E06', label: 'Knowledge', icon: BookOpen },
  { id: 'E07', label: 'QA', icon: ClipboardList },
  { id: 'E08', label: 'SLA / Capacity', icon: Gauge },
  { id: 'E09', label: 'RCA', icon: GitBranch },
  { id: 'E10', label: 'Client Portal', icon: Waypoints },
  { id: 'E11', label: 'Agent Registry', icon: Bot },
  { id: 'E12', label: 'Tool Gateway', icon: Shield },
  { id: 'E13', label: 'Integrations', icon: Activity },
  { id: 'E14', label: 'Data / BI', icon: Sparkles },
  { id: 'E15', label: 'Security', icon: Shield },
  { id: 'E16', label: 'FinOps', icon: Wallet },
];

const ROLES: EnterpriseRole[] = [
  'agent',
  'supervisor',
  'qa_analyst',
  'ops_manager',
  'client_viewer',
  'integration_admin',
  'platform_admin',
  'viewer',
];

export const EnterpriseWorkbench: React.FC = () => {
  const [state, setState] = useState<EnterpriseState>(() => loadOrSeed(42));
  const [moduleId, setModuleId] = useState<ModuleId>('E01');
  const [log, setLog] = useState<string[]>([]);
  const [importError, setImportError] = useState<string | null>(null);

  const pushLog = (msg: string) =>
    setLog((prev) => [`${new Date().toISOString()} — ${msg}`, ...prev].slice(0, 50));

  const mutate = (fn: (s: EnterpriseState) => void, label: string) => {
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

  const openTickets = useMemo(
    () =>
      state.tickets.filter(
        (t) => t.tenantId === state.currentTenantId && !['resolved', 'closed'].includes(t.status)
      ).length,
    [state.tickets, state.currentTenantId]
  );
  const queued = useMemo(
    () =>
      state.interactions.filter(
        (i) => i.tenantId === state.currentTenantId && i.status === 'queued'
      ).length,
    [state.interactions, state.currentTenantId]
  );

  return (
    <div
      className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 md:p-6 space-y-4"
      data-testid="enterprise-workbench"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono text-indigo-300 uppercase tracking-wider">
            AI-Native Enterprise Operations — Reference Laboratory
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Synthetic Multi-Tenant ICT Operations (E01–E16)
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-3xl">{state.meta.simulationLabel}</p>
          <p className="text-[11px] text-slate-500 font-mono mt-1">{PERSISTENCE_LIMITATION}</p>
          <p className="text-[11px] text-slate-500 mt-1">
            Independent July 2026 strategic blueprint reconstruction. Not an approved corporate
            strategy, live CCAI deployment, or measured production outcome. Client systems of record
            remain authoritative.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Tenant
            <select
              className="bg-transparent text-indigo-300"
              value={state.currentTenantId}
              data-testid="eo-tenant-select"
              onChange={(e) =>
                mutate((s) => setTenant(s, e.target.value), `Tenant → ${e.target.value}`)
              }
            >
              {state.tenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Identity
            <select
              className="bg-transparent text-indigo-300"
              value={state.currentIdentity}
              data-testid="eo-identity-select"
              onChange={(e) =>
                mutate((s) => setIdentity(s, e.target.value), `Identity → ${e.target.value}`)
              }
            >
              {state.agents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.displayCode}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Role
            <select
              className="bg-transparent text-indigo-300"
              value={state.currentRole}
              data-testid="eo-role-select"
              onChange={(e) =>
                mutate((s) => setRole(s, e.target.value as EnterpriseRole), `Role → ${e.target.value}`)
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
            data-testid="eo-save-local"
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
            data-testid="eo-reset-seed"
            onClick={() => {
              resetLocalStorage();
              const seeded = createSeedEnterpriseState(42);
              hydrateEnterpriseIdSequence(seeded);
              setState(seeded);
              pushLog('Reset to seed 42');
            }}
          >
            Reset seed
          </button>
          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            data-testid="eo-export"
            onClick={() => {
              const blob = new Blob([exportSnapshot(state)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'enterprise-snapshot.json';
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
              data-testid="eo-import"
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
        <div className="text-xs text-rose-300 font-mono" data-testid="eo-import-error">
          {importError}
        </div>
      )}

      <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400">
        <span data-testid="eo-stat-queued">Queued: {queued}</span>
        <span data-testid="eo-stat-open-tickets">Open tickets: {openTickets}</span>
        <span>Authority cap: L{state.meta.authorityCap}</span>
        <span>Seed: {state.meta.seed}</span>
        <span>State v{state.meta.stateVersion}</span>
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
                  ? 'bg-indigo-950/80 border-indigo-500 text-indigo-100'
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
        <ul
          className="text-[11px] font-mono text-slate-400 max-h-28 overflow-auto space-y-0.5"
          data-testid="eo-log"
        >
          {log.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
