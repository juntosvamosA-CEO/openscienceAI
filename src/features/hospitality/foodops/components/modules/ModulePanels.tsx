import React, { useMemo, useState } from 'react';
import { computeFoodOpsAnalytics } from '../../application/analytics';
import {
  acknowledgeException,
  approveBreakfastSuggestionsAsDraftPo,
  approveCountAdjustment,
  approveInvoiceSimulated,
  approvePurchaseOrder,
  applyPosSale,
  closeException,
  createPurchaseOrder,
  escalateException,
  forecastBreakfast,
  ingestSupplierDocument,
  postGoodsReceipt,
  postWaste,
  reopenException,
  replayQuarantinedEvent,
  resolveException,
  retryOutboxNotification,
  saveCountDraft,
  simulateSendPurchaseOrder,
  startExceptionWork,
  startInventoryCount,
  submitPurchaseOrder,
  threeWayMatchInvoice,
  transferStock,
  upsertProduct,
} from '../../application/commands';
import { createSyntheticPmsAdapter } from '../../adapters/syntheticAdapters';
import { projectStockBaseMicro } from '../../domain/inventoryMath';
import { fromMicro, toMicro } from '../../domain/quantities';
import { outstandingPacks } from '../../domain/validation';
import type { FoodOpsState } from '../../domain/types';

export type ModuleId =
  | 'F01'
  | 'F02'
  | 'F03'
  | 'F04'
  | 'F05'
  | 'F06'
  | 'F07'
  | 'F08'
  | 'F09'
  | 'F10'
  | 'F11'
  | 'F12'
  | 'F13'
  | 'F14';

type Mutate = (fn: (s: FoodOpsState) => void, label: string) => void;

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
      <h3 className="text-sm font-bold text-white mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-[11px] text-slate-400 font-mono">
      {label}
      {children}
    </label>
  );
}

const inputCls =
  'bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 text-xs';

export function ModulePanel({
  moduleId,
  state,
  mutate,
  onNavigate,
}: {
  moduleId: ModuleId;
  state: FoodOpsState;
  mutate: Mutate;
  onNavigate: (id: ModuleId) => void;
}) {
  switch (moduleId) {
    case 'F01':
      return <F01 state={state} onNavigate={onNavigate} />;
    case 'F02':
      return <F02 state={state} mutate={mutate} />;
    case 'F03':
      return <F03 state={state} mutate={mutate} />;
    case 'F04':
      return <F04 state={state} mutate={mutate} />;
    case 'F05':
      return <F05 state={state} mutate={mutate} />;
    case 'F06':
      return <F06 state={state} mutate={mutate} />;
    case 'F07':
      return <F07 state={state} mutate={mutate} />;
    case 'F08':
      return <F08 state={state} mutate={mutate} />;
    case 'F09':
      return <F09 state={state} mutate={mutate} />;
    case 'F10':
      return <F10 state={state} mutate={mutate} />;
    case 'F11':
      return <F11 state={state} mutate={mutate} />;
    case 'F12':
      return <F12 state={state} />;
    case 'F13':
      return <F13 state={state} mutate={mutate} />;
    case 'F14':
      return <F14 state={state} />;
    default:
      return null;
  }
}

function F01({
  state,
  onNavigate,
}: {
  state: FoodOpsState;
  onNavigate: (id: ModuleId) => void;
}) {
  const openExc = state.exceptions.filter((e) => !['CLOSED', 'RESOLVED'].includes(e.state));
  const pendingApprovals = state.purchaseOrders.filter((p) => p.status === 'submitted');
  const pendingDeliveries = state.purchaseOrders.filter((p) =>
    ['approved', 'sent_simulated', 'partially_received'].includes(p.status)
  );
  const integrationIssues = state.integrationEvents.filter((e) =>
    ['quarantined', 'failed'].includes(e.state)
  );
  const overdue = openExc.filter((e) => e.escalated || e.dueAtUtc <= state.clockUtc);

  return (
    <Panel title="F01 — Operations Center">
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <ActionCard
          title="Pending approvals"
          count={pendingApprovals.length}
          onClick={() => onNavigate('F03')}
        />
        <ActionCard
          title="Pending deliveries"
          count={pendingDeliveries.length}
          onClick={() => onNavigate('F04')}
        />
        <ActionCard title="Open exceptions" count={openExc.length} onClick={() => onNavigate('F11')} />
        <ActionCard
          title="Overdue / escalated"
          count={overdue.length}
          onClick={() => onNavigate('F11')}
        />
        <ActionCard
          title="Integration issues"
          count={integrationIssues.length}
          onClick={() => onNavigate('F13')}
        />
        <ActionCard title="Breakfast demand" count={state.breakfastForecasts.length} onClick={() => onNavigate('F10')} />
      </div>
      <p className="text-[11px] text-slate-500 mt-3 font-mono">
        Freshness clock (simulated): {state.clockUtc} · Property {state.currentPropertyId}
      </p>
    </Panel>
  );
}

function ActionCard({
  title,
  count,
  onClick,
}: {
  title: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-700"
      data-testid={`ops-card-${title}`}
    >
      <div className="text-slate-500 font-mono text-[11px]">{title}</div>
      <div className="text-xl font-bold text-cyan-200">{count}</div>
    </button>
  );
}

function F02({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [filter, setFilter] = useState('');
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const products = state.products.filter(
    (p) =>
      !filter ||
      p.sku.toLowerCase().includes(filter.toLowerCase()) ||
      p.name.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <Panel title="F02 — Master Data">
      <div className="flex flex-wrap gap-2 mb-3">
        <input
          className={inputCls}
          placeholder="Search SKU/name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          data-testid="master-search"
        />
      </div>
      <div className="overflow-auto max-h-48 mb-4">
        <table className="w-full text-xs text-left">
          <thead className="text-slate-500">
            <tr>
              <th className="py-1">SKU</th>
              <th>Name</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-slate-800 text-slate-200">
                <td className="py-1 font-mono">{p.sku}</td>
                <td>{p.name}</td>
                <td>{p.status}</td>
                <td>
                  <button
                    type="button"
                    className="text-cyan-300 text-[11px]"
                    onClick={() =>
                      mutate((s) => {
                        upsertProduct(s, {
                          id: p.id,
                          sku: p.sku,
                          name: p.name,
                          category: p.category,
                          baseUnitId: p.baseUnitId,
                          status: p.status === 'active' ? 'inactive' : 'active',
                        });
                      }, `Toggle ${p.sku}`)
                    }
                  >
                    {p.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid sm:grid-cols-3 gap-2 items-end">
        <Field label="New SKU">
          <input className={inputCls} value={sku} onChange={(e) => setSku(e.target.value)} data-testid="new-sku" />
        </Field>
        <Field label="Name">
          <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} data-testid="new-name" />
        </Field>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
          data-testid="create-product"
          onClick={() =>
            mutate((s) => {
              upsertProduct(s, {
                sku: sku || 'NEW-SKU',
                name: name || 'New product',
                category: 'General',
                baseUnitId: 'U-EA',
                status: 'active',
              });
            }, 'Create product')
          }
        >
          Create product
        </button>
      </div>
      <div className="mt-4 grid md:grid-cols-2 gap-3 text-[11px] text-slate-400">
        <div>
          <div className="text-slate-500 mb-1">Suppliers</div>
          <ul>
            {state.suppliers.map((s) => (
              <li key={s.id}>
                {s.code} — {s.name} ({s.status})
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-slate-500 mb-1">Recipes / POS maps</div>
          <ul>
            {state.recipes.map((r) => (
              <li key={r.id}>
                {r.code} v
                {state.recipeVersions.find((v) => v.recipeId === r.id)?.version ?? '?'}
              </li>
            ))}
            {state.posMappings.map((m) => (
              <li key={m.id}>
                {m.posItemId} → {m.recipeVersionId}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

function F03({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [packs, setPacks] = useState(48);
  const [productId, setProductId] = useState('PRD-EGG');
  const sp = state.supplierProducts.find((s) => s.productId === productId);
  return (
    <Panel title="F03 — Procurement">
      <div className="grid sm:grid-cols-3 gap-2 mb-3">
        <Field label="Product">
          <select
            className={inputCls}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            data-testid="po-product"
          >
            {state.products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Quantity (packs)">
          <input
            type="number"
            className={inputCls}
            value={packs}
            min={1}
            onChange={(e) => setPacks(Number(e.target.value))}
            data-testid="po-packs"
          />
        </Field>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs self-end"
          data-testid="create-submit-po"
          onClick={() =>
            mutate((s) => {
              if (!sp) throw new Error('No supplier product');
              const price = s.prices.find((p) => p.supplierProductId === sp.id);
              const po = createPurchaseOrder(s, {
                supplierId: sp.supplierId,
                idempotencyKey: `UI-PO-${s.purchaseOrders.length + 1}-${Date.now()}`,
                lines: [
                  {
                    productId,
                    supplierProductId: sp.id,
                    quantityPacks: packs,
                    packUnitId: sp.packUnitId,
                    unitPriceMinor: price?.netPriceMinor ?? 450,
                    currency: price?.currency ?? 'EUR',
                  },
                ],
              });
              submitPurchaseOrder(s, po.id);
            }, `Create+submit PO ${packs} packs`)
          }
        >
          Create & submit
        </button>
      </div>
      <div className="overflow-auto max-h-56">
        <table className="w-full text-xs text-left" data-testid="po-table">
          <thead className="text-slate-500">
            <tr>
              <th>ID</th>
              <th>Status</th>
              <th>Lines</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.purchaseOrders.map((po) => (
              <tr key={po.id} className="border-t border-slate-800 text-slate-200">
                <td className="font-mono py-1">{po.id}</td>
                <td>{po.status}</td>
                <td>
                  {po.lines.map((l) => `${l.productId}:${l.quantityPacks}`).join(', ')}
                </td>
                <td className="space-x-2">
                  {po.status === 'submitted' && (
                    <>
                      <button
                        type="button"
                        className="text-emerald-300"
                        data-testid={`approve-po-${po.id}`}
                        onClick={() => mutate((s) => approvePurchaseOrder(s, po.id, true), `Approve ${po.id}`)}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="text-rose-300"
                        onClick={() => mutate((s) => approvePurchaseOrder(s, po.id, false), `Reject ${po.id}`)}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {po.status === 'approved' && (
                    <button
                      type="button"
                      className="text-cyan-300"
                      data-testid={`send-po-${po.id}`}
                      onClick={() => mutate((s) => simulateSendPurchaseOrder(s, po.id), `Send ${po.id}`)}
                    >
                      Simulate send
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function F04({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const receivable = state.purchaseOrders.filter((p) =>
    ['approved', 'sent_simulated', 'partially_received'].includes(p.status)
  );
  const [poId, setPoId] = useState(receivable[0]?.id ?? '');
  const po = state.purchaseOrders.find((p) => p.id === poId) ?? receivable[0];
  const [accepted, setAccepted] = useState<Record<string, number>>({});
  const [rejected, setRejected] = useState<Record<string, number>>({});

  return (
    <Panel title="F04 — Goods Receiving">
      <Field label="Purchase order">
        <select
          className={inputCls}
          value={po?.id ?? ''}
          onChange={(e) => setPoId(e.target.value)}
          data-testid="receive-po"
        >
          {receivable.map((p) => (
            <option key={p.id} value={p.id}>
              {p.id} ({p.status})
            </option>
          ))}
        </select>
      </Field>
      {!po && <p className="text-xs text-slate-500 mt-2">No receivable purchase orders.</p>}
      {po && (
        <div className="mt-3 space-y-2">
          {po.lines.map((line) => {
            const outstanding = outstandingPacks(state, po.id, line.id, line.quantityPacks);
            return (
              <div key={line.id} className="p-2 rounded-lg border border-slate-800 text-xs">
                <div className="font-mono text-slate-300">
                  {line.productId} ordered {line.quantityPacks} · outstanding {outstanding}
                </div>
                <div className="flex gap-2 mt-1">
                  <Field label="Accepted">
                    <input
                      type="number"
                      className={inputCls}
                      min={0}
                      max={outstanding}
                      value={accepted[line.id] ?? outstanding}
                      onChange={(e) =>
                        setAccepted((prev) => ({ ...prev, [line.id]: Number(e.target.value) }))
                      }
                      data-testid={`accept-${line.id}`}
                    />
                  </Field>
                  <Field label="Rejected">
                    <input
                      type="number"
                      className={inputCls}
                      min={0}
                      value={rejected[line.id] ?? 0}
                      onChange={(e) =>
                        setRejected((prev) => ({ ...prev, [line.id]: Number(e.target.value) }))
                      }
                    />
                  </Field>
                </div>
              </div>
            );
          })}
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-amber-900/40 border border-amber-800 text-xs"
            data-testid="post-receipt"
            onClick={() =>
              mutate((s) => {
                postGoodsReceipt(s, {
                  purchaseOrderId: po.id,
                  warehouseId: 'WH-MAIN',
                  idempotencyKey: `UI-GR-${s.goodsReceipts.length + 1}-${Date.now()}`,
                  lines: po.lines.map((l) => {
                    const out = outstandingPacks(s, po.id, l.id, l.quantityPacks);
                    return {
                      purchaseOrderLineId: l.id,
                      acceptedPacks: accepted[l.id] ?? out,
                      rejectedPacks: rejected[l.id] ?? 0,
                    };
                  }),
                });
              }, `Post receipt for ${po.id}`)
            }
          >
            Post goods receipt
          </button>
        </div>
      )}
      <div className="mt-3 text-[11px] text-slate-500">
        Receipts posted: {state.goodsReceipts.length}
      </div>
    </Panel>
  );
}

function F05({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [productId, setProductId] = useState('PRD-EGG');
  const [qty, setQty] = useState(5);
  const [fromId, setFromId] = useState('WH-MAIN');
  const [toId, setToId] = useState('OUT-BF');
  const balances = state.products.map((p) => ({
    product: p,
    rows: state.locations.map((loc) => ({
      loc,
      bal: projectStockBaseMicro(state.movements, p.id, loc.id, { includeTheoretical: false }),
    })),
  }));
  return (
    <Panel title="F05 — Inventory">
      <div className="overflow-auto max-h-40 mb-3">
        <table className="w-full text-xs" data-testid="stock-table">
          <thead className="text-slate-500">
            <tr>
              <th>Product</th>
              <th>Location</th>
              <th>On hand</th>
            </tr>
          </thead>
          <tbody>
            {balances.flatMap(({ product, rows }) =>
              rows.map(({ loc, bal }) => (
                <tr key={`${product.id}-${loc.id}`} className="border-t border-slate-800 text-slate-200">
                  <td className="py-1">{product.name}</td>
                  <td>{loc.code}</td>
                  <td className="font-mono">{fromMicro(bal)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="grid sm:grid-cols-4 gap-2 items-end">
        <Field label="Product">
          <select className={inputCls} value={productId} onChange={(e) => setProductId(e.target.value)}>
            {state.products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="From">
          <select className={inputCls} value={fromId} onChange={(e) => setFromId(e.target.value)}>
            {state.locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.code}
              </option>
            ))}
          </select>
        </Field>
        <Field label="To">
          <select className={inputCls} value={toId} onChange={(e) => setToId(e.target.value)}>
            {state.locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.code}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Qty (base units)">
          <input
            type="number"
            className={inputCls}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            data-testid="transfer-qty"
          />
        </Field>
      </div>
      <button
        type="button"
        className="mt-2 px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
        data-testid="transfer-stock"
        onClick={() =>
          mutate((s) => {
            transferStock(s, {
              productId,
              fromLocationId: fromId,
              toLocationId: toId,
              quantityBaseMicro: toMicro(qty),
              unitId: 'U-EA',
              idempotencyKey: `UI-TR-${Date.now()}`,
            });
          }, 'Transfer stock')
        }
      >
        Transfer
      </button>
      <div className="mt-3 max-h-32 overflow-auto text-[11px] font-mono text-slate-500">
        {state.movements
          .slice(-12)
          .reverse()
          .map((m) => (
            <div key={m.id}>
              {m.type} {m.productId} @ {m.locationId}: {fromMicro(m.quantityBaseMicro)}
            </div>
          ))}
      </div>
    </Panel>
  );
}

function F06({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [countId, setCountId] = useState(state.counts[0]?.id ?? '');
  const [counted, setCounted] = useState(90);
  const active = state.counts.find((c) => c.id === countId) ?? state.counts[0];
  return (
    <Panel title="F06 — Physical Counts">
      <button
        type="button"
        className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs mb-3"
        data-testid="start-count"
        onClick={() =>
          mutate((s) => {
            const c = startInventoryCount(s, 'WH-MAIN', ['PRD-EGG', 'PRD-BREAD', 'PRD-MILK']);
            setCountId(c.id);
          }, 'Start count session')
        }
      >
        Start WH count session
      </button>
      {active && (
        <div className="space-y-2 text-xs">
          <div className="font-mono text-slate-300">
            {active.id} · {active.status}
          </div>
          {active.lines.map((l) => (
            <div key={l.id} className="flex justify-between border-b border-slate-800 py-1">
              <span>
                {l.productId} expected {fromMicro(l.expectedBaseMicro)}
              </span>
              <span>counted {fromMicro(l.countedBaseMicro)}</span>
            </div>
          ))}
          <Field label="Counted eggs (base units)">
            <input
              type="number"
              className={inputCls}
              value={counted}
              onChange={(e) => setCounted(Number(e.target.value))}
            />
          </Field>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="px-2 py-1 rounded bg-slate-800"
              onClick={() =>
                mutate((s) => {
                  saveCountDraft(s, active.id, [{ productId: 'PRD-EGG', countedBaseMicro: toMicro(counted) }], false);
                }, 'Save synced draft')
              }
            >
              Save synced
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded bg-slate-800"
              onClick={() =>
                mutate((s) => {
                  saveCountDraft(s, active.id, [{ productId: 'PRD-EGG', countedBaseMicro: toMicro(counted) }], true);
                }, 'Save offline draft')
              }
            >
              Save offline
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded bg-emerald-900/40 border border-emerald-800"
              onClick={() => mutate((s) => approveCountAdjustment(s, active.id), 'Approve adjustments')}
            >
              Manager approve adjustments
            </button>
          </div>
        </div>
      )}
    </Panel>
  );
}

function F07({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [productId, setProductId] = useState('PRD-EGG');
  const [qty, setQty] = useState(1);
  const [reason, setReason] = useState('Breakage');
  const [evidence, setEvidence] = useState('EVD-DEMO-1');
  const [cost, setCost] = useState(50);
  return (
    <Panel title="F07 — Waste">
      <div className="grid sm:grid-cols-2 gap-2">
        <Field label="Product">
          <select className={inputCls} value={productId} onChange={(e) => setProductId(e.target.value)}>
            {state.products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Quantity">
          <input type="number" className={inputCls} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </Field>
        <Field label="Reason">
          <input className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)} />
        </Field>
        <Field label="Evidence ref">
          <input className={inputCls} value={evidence} onChange={(e) => setEvidence(e.target.value)} />
        </Field>
        <Field label="Cost (minor)">
          <input type="number" className={inputCls} value={cost} onChange={(e) => setCost(Number(e.target.value))} />
        </Field>
      </div>
      <button
        type="button"
        className="mt-2 px-3 py-1.5 rounded-lg bg-rose-900/40 border border-rose-800 text-xs"
        data-testid="post-waste"
        onClick={() =>
          mutate((s) => {
            postWaste(s, {
              locationId: 'OUT-BF',
              productId,
              quantityBaseMicro: toMicro(qty),
              unitId: 'U-EA',
              reason,
              evidenceRef: evidence,
              costMinor: cost,
              currency: 'EUR',
              idempotencyKey: `UI-WST-${Date.now()}`,
            });
          }, 'Post waste')
        }
      >
        Post waste
      </button>
      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
        {state.wasteEvents.map((w) => (
          <li key={w.id}>
            {w.id}: {w.productId} qty={fromMicro(w.quantityBaseMicro)} — {w.reason}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function F08({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [externalId, setExternalId] = useState('SALE-1');
  const [qty, setQty] = useState(1);
  return (
    <Panel title="F08 — POS Integration">
      <div className="grid sm:grid-cols-3 gap-2">
        <Field label="External sale id">
          <input className={inputCls} value={externalId} onChange={(e) => setExternalId(e.target.value)} data-testid="pos-external-id" />
        </Field>
        <Field label="Qty">
          <input type="number" className={inputCls} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </Field>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs self-end"
          data-testid="pos-sale"
          onClick={() =>
            mutate((s) => {
              applyPosSale(s, {
                externalId,
                posItemId: 'POS-BF-PLATE',
                outletId: 'OUT-BF',
                quantity: qty,
              });
            }, 'POS sale')
          }
        >
          Book sale
        </button>
      </div>
      <button
        type="button"
        className="mt-2 px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
        data-testid="pos-cancel"
        onClick={() =>
          mutate((s) => {
            applyPosSale(s, {
              externalId: `${externalId}-C`,
              posItemId: 'POS-BF-PLATE',
              outletId: 'OUT-BF',
              quantity: qty,
              cancelled: true,
              cancelsExternalId: externalId,
            });
          }, 'POS cancel')
        }
      >
        Cancel last external id
      </button>
      <div className="mt-3 grid md:grid-cols-2 gap-2 text-[11px]">
        <div>
          <div className="text-slate-500">Sales</div>
          {state.posSales.map((s) => (
            <div key={s.id} className="text-slate-300">
              {s.externalId} qty={s.quantity} cancelled={String(s.cancelled)} recipe={s.recipeVersionIdApplied}
            </div>
          ))}
        </div>
        <div>
          <div className="text-slate-500">Quarantine</div>
          {state.integrationEvents
            .filter((e) => e.state === 'quarantined')
            .map((e) => (
              <div key={e.id} className="text-amber-300">
                {e.externalId}: {e.lastError}
              </div>
            ))}
        </div>
      </div>
    </Panel>
  );
}

function F09({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [qty, setQty] = useState(42);
  const [confidence, setConfidence] = useState(0.9);
  return (
    <Panel title="F09 — Invoice Management">
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
          data-testid="ingest-bad-doc"
          onClick={() =>
            mutate((s) => {
              ingestSupplierDocument(s, {
                externalId: `DOC-BAD-${Date.now()}`,
                supplierId: 'SUP-NORDIC',
                attachmentValid: false,
                failureReason: 'Corrupt PDF attachment',
              });
            }, 'Ingest invalid attachment')
          }
        >
          Simulate bad attachment
        </button>
        <Field label="Invoice qty packs">
          <input type="number" className={inputCls} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </Field>
        <Field label="OCR confidence">
          <input
            type="number"
            step="0.01"
            className={inputCls}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
          />
        </Field>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs self-end"
          data-testid="three-way-match"
          onClick={() =>
            mutate((s) => {
              const po = s.purchaseOrders[0];
              const gr = s.goodsReceipts[0];
              if (!po || !gr) throw new Error('Need PO+GR first');
              threeWayMatchInvoice(s, {
                supplierId: 'SUP-NORDIC',
                documentHash: `ui-doc-${s.invoices.length}-${Date.now()}`,
                purchaseOrderId: po.id,
                goodsReceiptId: gr.id,
                extractionConfidenceMicro: toMicro(confidence),
                idempotencyKey: `UI-INV-${s.invoices.length + 1}-${Date.now()}`,
                lines: [
                  {
                    description: 'Eggs',
                    productId: 'PRD-EGG',
                    quantityPacks: qty,
                    unitPriceMinor: po.lines[0].unitPriceMinor,
                    taxMinor: 0,
                    currency: 'EUR',
                    purchaseOrderLineId: po.lines[0].id,
                  },
                ],
              });
            }, 'Three-way match')
          }
        >
          Stage & match
        </button>
      </div>
      <table className="w-full text-xs" data-testid="invoice-table">
        <thead className="text-slate-500">
          <tr>
            <th>ID</th>
            <th>Match</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {state.invoices.map((inv) => (
            <tr key={inv.id} className="border-t border-slate-800 text-slate-200">
              <td className="py-1 font-mono">{inv.id}</td>
              <td>{inv.matchResult}</td>
              <td>{inv.status}</td>
              <td>
                {inv.status === 'staged' && (
                  <button
                    type="button"
                    className="text-emerald-300"
                    onClick={() => mutate((s) => approveInvoiceSimulated(s, inv.id), `Approve ${inv.id}`)}
                  >
                    Finance approve (sim)
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function F10({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [adults, setAdults] = useState(40);
  const [children, setChildren] = useState(10);
  const [safety, setSafety] = useState(1.05);
  const latest = state.breakfastForecasts.at(-1);
  return (
    <Panel title="F10 — Breakfast Intelligence">
      <div className="grid sm:grid-cols-3 gap-2 mb-2">
        <Field label="Adult covers">
          <input type="number" className={inputCls} value={adults} onChange={(e) => setAdults(Number(e.target.value))} data-testid="bf-adults" />
        </Field>
        <Field label="Child covers">
          <input type="number" className={inputCls} value={children} onChange={(e) => setChildren(Number(e.target.value))} />
        </Field>
        <Field label="Safety factor">
          <input type="number" step="0.01" className={inputCls} value={safety} onChange={(e) => setSafety(Number(e.target.value))} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
          data-testid="bf-forecast"
          onClick={() =>
            mutate((s) => {
              const pms = createSyntheticPmsAdapter(42);
              const covers = pms.fetchBreakfastCovers({
                propertyId: s.currentPropertyId,
                businessDate: s.businessDate,
                service: 'breakfast',
              });
              forecastBreakfast(
                s,
                {
                  propertyId: s.currentPropertyId,
                  businessDate: s.businessDate,
                  service: 'breakfast',
                  adultCovers: adults || covers.adultCovers,
                  childCovers: children || covers.childCovers,
                  source: 'pms_aggregate',
                  generatedAtUtc: covers.generatedAtUtc,
                },
                toMicro(safety)
              );
            }, 'Breakfast forecast')
          }
        >
          Forecast
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
          disabled={!latest}
          onClick={() =>
            mutate((s) => {
              if (!latest) return;
              approveBreakfastSuggestionsAsDraftPo(s, latest.id, `BF-PO-${Date.now()}`);
            }, 'Approve suggestions → draft PO')
          }
        >
          Approve → draft PO
        </button>
      </div>
      <div className="mt-3 text-[11px] text-slate-400">
        <div className="mb-1 text-slate-500">Active standards</div>
        {state.breakfastStandards
          .filter((b) => b.status === 'active')
          .map((b) => (
            <div key={b.id}>
              {b.productId}: {fromMicro(b.perCoverBaseMicro)} / cover (v{b.version})
            </div>
          ))}
      </div>
      {latest && (
        <table className="w-full text-xs mt-3" data-testid="bf-lines">
          <thead className="text-slate-500">
            <tr>
              <th>Product</th>
              <th>Need</th>
              <th>On hand</th>
              <th>Inbound</th>
              <th>Suggest packs</th>
            </tr>
          </thead>
          <tbody>
            {latest.lines.map((l) => (
              <tr key={l.productId} className="border-t border-slate-800 text-slate-200">
                <td className="py-1">{l.productId}</td>
                <td>{fromMicro(l.needBaseMicro)}</td>
                <td>{fromMicro(l.projectedOnHandBaseMicro)}</td>
                <td>{fromMicro(l.inboundBaseMicro)}</td>
                <td>{l.suggestedPacks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Panel>
  );
}

function F11({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  return (
    <Panel title="F11 — Exception Management">
      <ul className="space-y-2 text-xs" data-testid="exception-list">
        {state.exceptions.map((e) => (
          <li key={e.id} className="p-2 rounded-xl bg-slate-950 border border-slate-800">
            <div className="font-mono text-amber-300">
              {e.id} · {e.type} · {e.state} · owner={e.ownerRole}
              {e.escalated ? ' · ESCALATED' : ''}
            </div>
            <div className="text-slate-400">{e.cause}</div>
            <div className="flex flex-wrap gap-2 mt-2">
              <button type="button" className="text-cyan-300" onClick={() => mutate((s) => acknowledgeException(s, e.id), 'Ack')}>
                Ack
              </button>
              <button type="button" className="text-cyan-300" onClick={() => mutate((s) => startExceptionWork(s, e.id), 'In progress')}>
                Start
              </button>
              <button
                type="button"
                className="text-emerald-300"
                onClick={() =>
                  mutate(
                    (s) => resolveException(s, e.id, e.cause ?? 'reviewed', 'Corrected in reference', 'EVD-1'),
                    'Resolve'
                  )
                }
              >
                Resolve
              </button>
              <button type="button" className="text-emerald-300" onClick={() => mutate((s) => closeException(s, e.id), 'Close')}>
                Close
              </button>
              <button type="button" className="text-amber-300" onClick={() => mutate((s) => escalateException(s, e.id), 'Escalate')}>
                Escalate
              </button>
              <button type="button" className="text-rose-300" onClick={() => mutate((s) => reopenException(s, e.id), 'Reopen')}>
                Reopen
              </button>
            </div>
          </li>
        ))}
        {state.exceptions.length === 0 && <li className="text-slate-500">No exceptions</li>}
      </ul>
    </Panel>
  );
}

function F12({ state }: { state: FoodOpsState }) {
  const metrics = useMemo(() => computeFoodOpsAnalytics(state), [state]);
  return (
    <Panel title="F12 — Business Intelligence">
      <p className="text-xs text-slate-400 mb-3">
        Metrics computed from synthetic records. Null means denominator unavailable — not displayed as zero.
      </p>
      <div className="space-y-3" data-testid="analytics-panel">
        {metrics.map((m) => (
          <div key={m.key} className="p-3 rounded-xl border border-slate-800 bg-slate-950">
            <div className="flex justify-between text-xs">
              <span className="text-white font-bold">{m.label}</span>
              <span className="font-mono text-cyan-200">
                {m.value === null ? 'n/a' : typeof m.value === 'number' ? m.value.toFixed(3) : m.value}
                {m.value !== null ? ` ${m.unit}` : ''}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">{m.definition}</div>
            <div className="text-[11px] text-slate-600">Denominator: {m.denominator}</div>
            <div className="text-[11px] text-slate-600">Limitation: {m.limitation}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function F13({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  return (
    <Panel title="F13 — Integration Center">
      <div className="grid md:grid-cols-2 gap-3 text-xs">
        <div>
          <div className="text-slate-500 mb-1">Inbox</div>
          <ul className="space-y-1 max-h-48 overflow-auto" data-testid="integration-inbox">
            {state.integrationEvents.map((e) => (
              <li key={e.id} className="p-2 rounded border border-slate-800">
                <div className="font-mono text-slate-300">
                  {e.source}/{e.eventType} · {e.state}
                </div>
                <div className="text-slate-500">{e.lastError ?? e.externalId}</div>
                {(e.state === 'quarantined' || e.state === 'failed') && (
                  <button
                    type="button"
                    className="text-cyan-300 mt-1"
                    onClick={() => mutate((s) => replayQuarantinedEvent(s, e.id), `Replay ${e.id}`)}
                  >
                    Controlled replay
                  </button>
                )}
              </li>
            ))}
            {!state.integrationEvents.length && <li className="text-slate-500">Empty</li>}
          </ul>
        </div>
        <div>
          <div className="text-slate-500 mb-1">Outbox</div>
          <ul className="space-y-1 max-h-48 overflow-auto">
            {state.outbox.map((o) => (
              <li key={o.id} className="p-2 rounded border border-slate-800">
                <div className="font-mono">
                  {o.id} · {o.state}
                </div>
                {o.state === 'failed' && (
                  <button
                    type="button"
                    className="text-cyan-300"
                    onClick={() => mutate((s) => retryOutboxNotification(s, o.id), `Retry ${o.id}`)}
                  >
                    Retry notification
                  </button>
                )}
              </li>
            ))}
            {!state.outbox.length && <li className="text-slate-500">Empty</li>}
          </ul>
        </div>
      </div>
      <div className="mt-3 text-[11px] text-slate-500 font-mono">
        Migration preview: products={state.products.length} movements={state.movements.length} POs=
        {state.purchaseOrders.length} — synthetic staging only; no ERP export.
      </div>
    </Panel>
  );
}

function F14({ state }: { state: FoodOpsState }) {
  return (
    <Panel title="F14 — Governance & Audit">
      <p className="text-xs text-amber-200/80 mb-2">
        Roles and approvals are <strong>simulated</strong> in-browser — not production authentication or authorization.
      </p>
      <div className="text-xs text-slate-400 mb-2">
        Current simulation role: <span className="text-cyan-300 font-mono">{state.currentRole}</span>
      </div>
      <div className="mb-3">
        <div className="text-slate-500 text-[11px] mb-1">Approvals</div>
        <ul className="text-[11px] font-mono text-slate-300 max-h-24 overflow-auto">
          {state.approvals.map((a) => (
            <li key={a.id}>
              {a.atUtc} {a.role} {a.action} {a.entityType}/{a.entityId}
            </li>
          ))}
          {!state.approvals.length && <li className="text-slate-500">None</li>}
        </ul>
      </div>
      <div>
        <div className="text-slate-500 text-[11px] mb-1">Audit trail</div>
        <ul className="text-[11px] font-mono text-slate-400 max-h-40 overflow-auto" data-testid="audit-trail">
          {state.auditTrail
            .slice()
            .reverse()
            .map((a) => (
              <li key={a.id}>
                {a.atUtc} [{a.actorRole}] {a.action} {a.entityType}/{a.entityId} — {a.detail}
              </li>
            ))}
        </ul>
      </div>
    </Panel>
  );
}
