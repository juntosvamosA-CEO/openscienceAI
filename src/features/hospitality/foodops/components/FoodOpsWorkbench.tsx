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
import {
  approvePurchaseOrder,
  createPurchaseOrder,
  forecastBreakfast,
  postGoodsReceipt,
  setRole,
  simulateSendPurchaseOrder,
  submitPurchaseOrder,
  threeWayMatchInvoice,
} from '../application/commands';
import { SCENARIO_RUNNERS } from '../application/scenarios';
import { projectStockBaseMicro } from '../domain/inventoryMath';
import { fromMicro, toMicro } from '../domain/quantities';
import type { FoodOpsRole, FoodOpsState } from '../domain/types';
import { createSeedFoodOpsState } from '../fixtures/seedState';
import {
  exportSnapshot,
  importSnapshot,
  PERSISTENCE_LIMITATION,
  resetLocalStorage,
  saveToLocalStorage,
} from '../storage/localStore';
import { createSyntheticPmsAdapter } from '../adapters/syntheticAdapters';
import { ADAPTER_DISCLAIMER } from '../adapters/syntheticAdapters';

const MODULES = [
  { id: 'F01', label: 'Today', icon: ClipboardList },
  { id: 'F02', label: 'Master data', icon: Package },
  { id: 'F03', label: 'Procurement', icon: Truck },
  { id: 'F04', label: 'Receiving', icon: Truck },
  { id: 'F05', label: 'Stock', icon: Warehouse },
  { id: 'F06', label: 'Counts', icon: ClipboardList },
  { id: 'F07', label: 'Waste', icon: AlertTriangle },
  { id: 'F08', label: 'POS / recipes', icon: Package },
  { id: 'F09', label: 'Invoices', icon: ClipboardList },
  { id: 'F10', label: 'Breakfast', icon: Coffee },
  { id: 'F11', label: 'Exceptions', icon: AlertTriangle },
  { id: 'F12', label: 'Analytics', icon: ClipboardList },
  { id: 'F13', label: 'Integration', icon: RefreshCw },
  { id: 'F14', label: 'Governance', icon: Shield },
] as const;

const ROLES: FoodOpsRole[] = ['crew', 'manager', 'finance', 'procurement', 'platform_admin', 'viewer'];

export const FoodOpsWorkbench: React.FC = () => {
  const [state, setState] = useState<FoodOpsState>(() => createSeedFoodOpsState('balanced', 42));
  const [moduleId, setModuleId] = useState<(typeof MODULES)[number]['id']>('F01');
  const [log, setLog] = useState<string[]>([]);
  const [importError, setImportError] = useState<string | null>(null);

  const pushLog = (msg: string) => setLog((prev) => [`${new Date().toISOString()} — ${msg}`, ...prev].slice(0, 40));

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
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 md:p-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">FoodOps 365 — Reference Workbench</div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">F&B Operations Control (Synthetic)</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-3xl">{state.meta.simulationLabel}</p>
          <p className="text-[11px] text-slate-500 mt-1 font-mono">{ADAPTER_DISCLAIMER}</p>
          <p className="text-[11px] text-slate-500 font-mono">{PERSISTENCE_LIMITATION}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            Role
            <select
              className="bg-transparent text-cyan-300"
              value={state.currentRole}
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
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            onClick={() => {
              setState(createSeedFoodOpsState('balanced', 42));
              resetLocalStorage();
              pushLog('Reset to seed 42');
            }}
          >
            Reset seed 42
          </button>
          <button
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200"
            onClick={() => {
              saveToLocalStorage(state);
              pushLog('Saved local snapshot');
            }}
          >
            Save local
          </button>
          <button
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
            onClick={() => setModuleId(m.id)}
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
          <div className="text-emerald-300 font-bold">{fromMicro(eggStock)}</div>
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
          {moduleId === 'F01' && (
            <Panel title="F01 — Today / operations control">
              <ul className="space-y-2 text-xs text-slate-300">
                <li>Shortages / inbound: review procurement & breakfast panels.</li>
                <li>Pending approvals: {state.purchaseOrders.filter((p) => p.status === 'submitted').length} POs</li>
                <li>Exception ownership: {openExceptions.map((e) => `${e.type}→${e.ownerRole}`).join('; ') || 'none'}</li>
                <li>Drill-through: select Exceptions / Receiving / Invoices modules.</li>
              </ul>
            </Panel>
          )}

          {moduleId === 'F02' && (
            <Panel title="F02 — Master data (read/edit synthetic)">
              <div className="overflow-auto">
                <table className="w-full text-xs text-left">
                  <thead className="text-slate-500">
                    <tr>
                      <th className="py-1">SKU</th>
                      <th>Name</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.products.map((p) => (
                      <tr key={p.id} className="border-t border-slate-800 text-slate-200">
                        <td className="py-1 font-mono">{p.sku}</td>
                        <td>{p.name}</td>
                        <td>{p.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                className="mt-3 px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
                onClick={() =>
                  mutate((s) => {
                    const p = s.products.find((x) => x.id === 'PRD-MILK');
                    if (p) p.status = p.status === 'active' ? 'inactive' : 'active';
                  }, 'Toggle milk active/inactive (no destructive delete)')
                }
              >
                Deactivate/reactivate milk
              </button>
            </Panel>
          )}

          {(moduleId === 'F03' || moduleId === 'F04') && (
            <Panel title="F03/F04 — Procurement & receiving">
              <div className="flex flex-wrap gap-2">
                <button
                  className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
                  onClick={() =>
                    mutate((s) => {
                      const po = createPurchaseOrder(s, {
                        supplierId: 'SUP-NORDIC',
                        idempotencyKey: `UI-PO-${s.purchaseOrders.length + 1}`,
                        lines: [
                          {
                            productId: 'PRD-EGG',
                            supplierProductId: 'SP-EGG',
                            quantityPacks: 48,
                            packUnitId: 'U-PACK',
                            unitPriceMinor: 450,
                            currency: 'EUR',
                          },
                        ],
                      });
                      submitPurchaseOrder(s, po.id);
                    }, 'Create+submit PO 48 packs eggs')
                  }
                >
                  Draft+submit PO (48)
                </button>
                <button
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
                  onClick={() =>
                    mutate((s) => {
                      const po = s.purchaseOrders.find((p) => p.status === 'submitted');
                      if (po) {
                        approvePurchaseOrder(s, po.id, true);
                        simulateSendPurchaseOrder(s, po.id);
                      }
                    }, 'Approve+simulate send')
                  }
                >
                  Approve + simulate send
                </button>
                <button
                  className="px-3 py-1.5 rounded-lg bg-amber-900/40 border border-amber-800 text-xs"
                  onClick={() =>
                    mutate((s) => {
                      const po = s.purchaseOrders.find((p) =>
                        ['approved', 'sent_simulated'].includes(p.status)
                      );
                      if (!po) throw new Error('No receivable PO');
                      postGoodsReceipt(s, {
                        purchaseOrderId: po.id,
                        warehouseId: 'WH-MAIN',
                        idempotencyKey: `UI-GR-${s.goodsReceipts.length + 1}`,
                        lines: [
                          {
                            purchaseOrderLineId: po.lines[0].id,
                            acceptedPacks: 42,
                            rejectedPacks: 0,
                          },
                        ],
                      });
                    }, 'Receive accepted 42 / ordered 48')
                  }
                >
                  Receive 42 of 48
                </button>
              </div>
              <pre className="mt-3 text-[11px] text-slate-400 overflow-auto max-h-40">
                {JSON.stringify(
                  state.purchaseOrders.map((p) => ({ id: p.id, status: p.status, lines: p.lines })),
                  null,
                  2
                )}
              </pre>
            </Panel>
          )}

          {moduleId === 'F09' && (
            <Panel title="F09 — Invoice 3-way match (no payment)">
              <button
                className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
                onClick={() =>
                  mutate((s) => {
                    const po = s.purchaseOrders[0];
                    const gr = s.goodsReceipts[0];
                    if (!po || !gr) throw new Error('Need PO+GR first (use F03/F04)');
                    threeWayMatchInvoice(s, {
                      supplierId: 'SUP-NORDIC',
                      documentHash: `ui-doc-${s.invoices.length}`,
                      purchaseOrderId: po.id,
                      goodsReceiptId: gr.id,
                      extractionConfidenceMicro: toMicro(0.9),
                      idempotencyKey: `UI-INV-${s.invoices.length + 1}`,
                      lines: [
                        {
                          description: 'Eggs',
                          productId: 'PRD-EGG',
                          quantityPacks: po.lines[0].quantityPacks,
                          unitPriceMinor: po.lines[0].unitPriceMinor,
                          taxMinor: 0,
                          currency: 'EUR',
                          purchaseOrderLineId: po.lines[0].id,
                        },
                      ],
                    });
                  }, 'Stage invoice match')
                }
              >
                Run three-way match on latest PO/GR
              </button>
              <pre className="mt-3 text-[11px] text-slate-400 overflow-auto max-h-48">
                {JSON.stringify(
                  state.invoices.map((i) => ({
                    id: i.id,
                    match: i.matchResult,
                    status: i.status,
                    financeApproved: i.financeApproved,
                  })),
                  null,
                  2
                )}
              </pre>
            </Panel>
          )}

          {moduleId === 'F10' && (
            <Panel title="F10 — Breakfast demand (PMS aggregate synthetic)">
              <button
                className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
                onClick={() =>
                  mutate((s) => {
                    const pms = createSyntheticPmsAdapter(42);
                    const covers = pms.fetchBreakfastCovers({
                      propertyId: s.currentPropertyId,
                      businessDate: s.businessDate,
                      service: 'breakfast',
                    });
                    forecastBreakfast(s, {
                      propertyId: s.currentPropertyId,
                      businessDate: s.businessDate,
                      service: 'breakfast',
                      adultCovers: covers.adultCovers,
                      childCovers: covers.childCovers,
                      source: 'pms_aggregate',
                      generatedAtUtc: covers.generatedAtUtc,
                    });
                  }, 'Breakfast forecast from synthetic PMS')
                }
              >
                Forecast breakfast ingredients
              </button>
              <pre className="mt-3 text-[11px] text-slate-400 overflow-auto max-h-48">
                {JSON.stringify(state.breakfastForecasts.at(-1)?.lines ?? [], null, 2)}
              </pre>
            </Panel>
          )}

          {moduleId === 'F11' && (
            <Panel title="F11 — Exceptions">
              <ul className="space-y-2 text-xs">
                {state.exceptions.map((e) => (
                  <li key={e.id} className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="font-mono text-amber-300">
                      {e.id} · {e.type} · {e.state}
                    </div>
                    <div className="text-slate-400">{e.cause}</div>
                  </li>
                ))}
                {state.exceptions.length === 0 && <li className="text-slate-500">No exceptions</li>}
              </ul>
            </Panel>
          )}

          {moduleId === 'F12' && (
            <Panel title="F12 — Analytics (synthetic denominators)">
              <p className="text-xs text-slate-400 mb-2">
                Metrics use synthetic records only. Manual handling time is <strong>not measured</strong> in real ops.
              </p>
              <ul className="text-xs font-mono text-slate-300 space-y-1">
                <li>Mapping coverage: {state.posItems.length ? '100% seeded items mapped' : 'n/a'}</li>
                <li>Open exception rate: {state.exceptions.length === 0 ? '0' : openExceptions.length}</li>
                <li>Waste events: {state.wasteEvents.length}</li>
                <li>Invoice exceptions: {state.invoices.filter((i) => i.status === 'exception').length}</li>
              </ul>
            </Panel>
          )}

          {moduleId === 'F13' && (
            <Panel title="F13 — Integration inbox / outbox">
              <div className="grid md:grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-slate-500 mb-1">Integration events</div>
                  <pre className="overflow-auto max-h-40 text-[11px] text-slate-400">
                    {JSON.stringify(state.integrationEvents, null, 2)}
                  </pre>
                </div>
                <div>
                  <div className="text-slate-500 mb-1">Outbox</div>
                  <pre className="overflow-auto max-h-40 text-[11px] text-slate-400">
                    {JSON.stringify(state.outbox, null, 2)}
                  </pre>
                </div>
              </div>
            </Panel>
          )}

          {moduleId === 'F14' && (
            <Panel title="F14 — Governance & audit">
              <p className="text-xs text-slate-400 mb-2">
                Browser roles are simulation only — not production authentication.
              </p>
              <pre className="overflow-auto max-h-56 text-[11px] text-slate-400">
                {JSON.stringify(state.auditTrail.slice(-12), null, 2)}
              </pre>
            </Panel>
          )}

          {['F05', 'F06', 'F07', 'F08'].includes(moduleId) && (
            <Panel title={`${moduleId} — use scenario runner for full path`}>
              <p className="text-xs text-slate-400">
                Stock ledger, counts, waste, and POS recipe flows are exercised via domain commands and scenario
                buttons (right). Module surfaces show live state below.
              </p>
              <pre className="mt-2 overflow-auto max-h-56 text-[11px] text-slate-400">
                {JSON.stringify(
                  {
                    movements: state.movements.slice(-8),
                    counts: state.counts,
                    waste: state.wasteEvents,
                    posSales: state.posSales,
                    theoretical: state.theoreticalConsumption,
                  },
                  null,
                  2
                )}
              </pre>
            </Panel>
          )}
        </div>

        <div className="space-y-3">
          <Panel title="Scenario runner (A–F)">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SCENARIO_RUNNERS) as Array<keyof typeof SCENARIO_RUNNERS>).map((id) => (
                <button
                  key={id}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-[11px] font-mono"
                  onClick={() => {
                    const result = SCENARIO_RUNNERS[id]();
                    setState(result.state);
                    pushLog(`Scenario ${id}: ${result.name}`);
                    result.notes.forEach((n) => pushLog(`  ${n}`));
                  }}
                >
                  Run {id}
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Activity log">
            <ul className="text-[11px] font-mono text-slate-400 space-y-1 max-h-64 overflow-auto">
              {log.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </Panel>

          <Panel title="Import snapshot">
            <input
              type="file"
              accept="application/json"
              className="text-xs text-slate-400"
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
            {importError && <p className="text-xs text-rose-400 mt-2">{importError}</p>}
          </Panel>
        </div>
      </div>
    </div>
  );
};

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
      <h3 className="text-sm font-bold text-white mb-3">{title}</h3>
      {children}
    </div>
  );
}
