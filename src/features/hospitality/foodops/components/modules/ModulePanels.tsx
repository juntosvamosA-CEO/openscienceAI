import React, { useMemo, useState } from 'react';
import { computeFoodOpsAnalytics } from '../../application/analytics';
import {
  acknowledgeException,
  addPriceHistory,
  addRecipeVersion,
  approveBreakfastSuggestionsAsDraftPo,
  approveCountAdjustment,
  approveInvoiceSimulated,
  approvePurchaseOrder,
  applyPosSale,
  assignExceptionOwner,
  closeException,
  createPurchaseOrder,
  escalateException,
  forecastBreakfast,
  ingestSupplierDocument,
  postGoodsReceipt,
  postWaste,
  reconcileIntegrationEvent,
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
  upsertBreakfastStandard,
  upsertPosMapping,
  upsertProduct,
  upsertRecipe,
  upsertSupplier,
  upsertSupplierProduct,
} from '../../application/commands';
import { createSyntheticPmsAdapter } from '../../adapters/syntheticAdapters';
import { projectStockBaseMicro } from '../../domain/inventoryMath';
import { fromMicro, toMicro } from '../../domain/quantities';
import { outstandingPacks } from '../../domain/validation';
import type { FoodOpsRole, FoodOpsState } from '../../domain/types';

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
  const [tab, setTab] = useState<'products' | 'suppliers' | 'prices' | 'recipes' | 'pos'>('products');
  const [filter, setFilter] = useState('');
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [supCode, setSupCode] = useState('SUP-NEW');
  const [supName, setSupName] = useState('New Supplier');
  const products = state.products.filter(
    (p) =>
      !filter ||
      p.sku.toLowerCase().includes(filter.toLowerCase()) ||
      p.name.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <Panel title="F02 — Master Data">
      <div className="flex flex-wrap gap-2 mb-3">
        {(['products', 'suppliers', 'prices', 'recipes', 'pos'] as const).map((t) => (
          <button
            key={t}
            type="button"
            data-testid={`master-tab-${t}`}
            className={`px-2 py-1 rounded text-[11px] font-mono border ${
              tab === t ? 'border-cyan-600 text-cyan-200' : 'border-slate-700 text-slate-400'
            }`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
        <input
          className={inputCls}
          placeholder="Search SKU/name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          data-testid="master-search"
        />
      </div>
      {tab === 'products' && (
        <>
          <div className="overflow-auto max-h-40 mb-3">
            <table className="w-full text-xs text-left">
              <thead className="text-slate-500">
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Unit</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-slate-800 text-slate-200">
                    <td className="py-1 font-mono">{p.sku}</td>
                    <td>{p.name}</td>
                    <td>{p.baseUnitId}</td>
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
          <div className="mt-3 text-[11px] text-slate-500">
            Units: {state.units.map((u) => u.code).join(', ')} · Conversions:{' '}
            {state.conversions.map((c) => `${c.fromUnitId}→${c.toUnitId}`).join(', ') || 'none'}
          </div>
        </>
      )}
      {tab === 'suppliers' && (
        <div className="space-y-3 text-xs">
          <ul className="space-y-1">
            {state.suppliers.map((s) => (
              <li key={s.id} className="flex justify-between border-b border-slate-800 py-1">
                <span>
                  {s.code} — {s.name} (lead {s.defaultLeadTimeDays}d)
                </span>
                <button
                  type="button"
                  className="text-cyan-300"
                  onClick={() =>
                    mutate(
                      (st) =>
                        upsertSupplier(st, {
                          id: s.id,
                          code: s.code,
                          name: s.name,
                          status: s.status === 'active' ? 'inactive' : 'active',
                          defaultLeadTimeDays: s.defaultLeadTimeDays,
                        }),
                      `Toggle supplier ${s.code}`
                    )
                  }
                >
                  {s.status}
                </button>
              </li>
            ))}
          </ul>
          <div className="grid sm:grid-cols-3 gap-2">
            <Field label="Code">
              <input className={inputCls} value={supCode} onChange={(e) => setSupCode(e.target.value)} data-testid="new-supplier-code" />
            </Field>
            <Field label="Name">
              <input className={inputCls} value={supName} onChange={(e) => setSupName(e.target.value)} />
            </Field>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs self-end"
              data-testid="create-supplier"
              onClick={() =>
                mutate(
                  (s) =>
                    upsertSupplier(s, {
                      code: supCode,
                      name: supName,
                      status: 'active',
                      defaultLeadTimeDays: 1,
                    }),
                  'Create supplier'
                )
              }
            >
              Create supplier
            </button>
          </div>
          <div className="text-slate-500">Supplier packs</div>
          <ul>
            {state.supplierProducts.map((sp) => (
              <li key={sp.id}>
                {sp.id}: {sp.productId} @ {sp.supplierId} MOQ={sp.moqPacks} pack=
                {sp.packSizeInBaseMicro}
                <button
                  type="button"
                  className="ml-2 text-cyan-300"
                  onClick={() =>
                    mutate(
                      (s) =>
                        upsertSupplierProduct(s, {
                          ...sp,
                          status: sp.status === 'active' ? 'inactive' : 'active',
                        }),
                      `Toggle SP ${sp.id}`
                    )
                  }
                >
                  {sp.status}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {tab === 'prices' && (
        <div className="space-y-2 text-xs">
          <ul>
            {state.prices.map((p) => (
              <li key={p.id}>
                {p.supplierProductId}: {p.netPriceMinor} {p.currency} from {p.validFrom}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
            data-testid="add-price"
            onClick={() =>
              mutate((s) => {
                addPriceHistory(s, {
                  supplierProductId: 'SP-EGG',
                  currency: 'EUR',
                  netPriceMinor: 475,
                  taxCategory: 'reduced',
                  validFrom: s.businessDate,
                });
              }, 'Add egg price history')
            }
          >
            Add egg price history row
          </button>
        </div>
      )}
      {tab === 'recipes' && (
        <div className="space-y-2 text-xs">
          <ul>
            {state.recipes.map((r) => (
              <li key={r.id}>
                {r.code} ({r.status}) versions:{' '}
                {state.recipeVersions
                  .filter((v) => v.recipeId === r.id)
                  .map((v) => `v${v.version}`)
                  .join(', ')}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs mr-2"
            data-testid="add-recipe"
            onClick={() =>
              mutate((s) => {
                const r = upsertRecipe(s, { code: 'BF-ALT', name: 'Alt Breakfast', status: 'active' });
                addRecipeVersion(s, {
                  recipeId: r.id,
                  version: 1,
                  effectiveFrom: s.businessDate,
                  ingredients: [
                    {
                      productId: 'PRD-EGG',
                      quantityBaseMicro: toMicro(1),
                      yieldFactorMicro: toMicro(1),
                      lossFactorMicro: 0,
                    },
                  ],
                });
              }, 'Add recipe+version')
            }
          >
            Add recipe + version
          </button>
        </div>
      )}
      {tab === 'pos' && (
        <div className="space-y-2 text-xs">
          <ul>
            {state.posMappings.map((m) => (
              <li key={m.id}>
                {m.posItemId} → {m.recipeVersionId} ({m.effectiveFrom}
                {m.effectiveTo ? `–${m.effectiveTo}` : ''})
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
            data-testid="add-pos-map"
            onClick={() =>
              mutate((s) => {
                const ver = s.recipeVersions[0];
                if (!ver) throw new Error('No recipe version');
                upsertPosMapping(s, {
                  posItemId: 'POS-BF-PLATE',
                  recipeId: ver.recipeId,
                  recipeVersionId: ver.id,
                  effectiveFrom: s.businessDate,
                });
              }, 'Add/update POS mapping')
            }
          >
            Upsert POS mapping
          </button>
        </div>
      )}
    </Panel>
  );
}

function F03({ state, mutate }: { state: FoodOpsState; mutate: Mutate }) {
  const [supplierId, setSupplierId] = useState(state.suppliers[0]?.id ?? 'SUP-NORDIC');
  const [packs, setPacks] = useState(48);
  const [productId, setProductId] = useState('PRD-EGG');
  const [draftLines, setDraftLines] = useState<
    Array<{ productId: string; supplierProductId: string; quantityPacks: number; packUnitId: string; unitPriceMinor: number; currency: string }>
  >([]);
  const sp = state.supplierProducts.find(
    (s) => s.productId === productId && s.supplierId === supplierId && s.status === 'active'
  );
  return (
    <Panel title="F03 — Procurement">
      <div className="grid sm:grid-cols-4 gap-2 mb-3">
        <Field label="Supplier">
          <select
            className={inputCls}
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            data-testid="po-supplier"
          >
            {state.suppliers
              .filter((s) => s.status === 'active')
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
          </select>
        </Field>
        <Field label="Product">
          <select
            className={inputCls}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            data-testid="po-product"
          >
            {state.products
              .filter((p) => p.status === 'active')
              .map((p) => (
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
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs self-end"
          data-testid="add-po-line"
          onClick={() => {
            if (!sp) return;
            const price = state.prices.find((p) => p.supplierProductId === sp.id);
            setDraftLines((prev) => [
              ...prev,
              {
                productId,
                supplierProductId: sp.id,
                quantityPacks: packs,
                packUnitId: sp.packUnitId,
                unitPriceMinor: price?.netPriceMinor ?? 450,
                currency: price?.currency ?? 'EUR',
              },
            ]);
          }}
        >
          Add line
        </button>
      </div>
      <ul className="text-[11px] text-slate-400 mb-2" data-testid="po-draft-lines">
        {draftLines.map((l, i) => (
          <li key={i}>
            {l.productId} × {l.quantityPacks} packs @ {l.unitPriceMinor} {l.currency}
          </li>
        ))}
        {!draftLines.length && <li>No draft lines — add at least one</li>}
      </ul>
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
          data-testid="create-submit-po"
          onClick={() =>
            mutate((s) => {
              const lines =
                draftLines.length > 0
                  ? draftLines
                  : sp
                    ? [
                        {
                          productId,
                          supplierProductId: sp.id,
                          quantityPacks: packs,
                          packUnitId: sp.packUnitId,
                          unitPriceMinor:
                            s.prices.find((p) => p.supplierProductId === sp.id)?.netPriceMinor ?? 450,
                          currency: 'EUR',
                        },
                      ]
                    : [];
              if (!lines.length) throw new Error('No lines');
              const po = createPurchaseOrder(s, {
                supplierId,
                idempotencyKey: `UI-PO-${s.purchaseOrders.length + 1}-${Date.now()}`,
                lines,
              });
              submitPurchaseOrder(s, po.id);
              setDraftLines([]);
            }, 'Create+submit multi-line PO')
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
  const [locationId, setLocationId] = useState('WH-MAIN');
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['PRD-EGG']);
  const active = state.counts.find((c) => c.id === countId) ?? state.counts[0];
  return (
    <Panel title="F06 — Physical Counts">
      <div className="grid sm:grid-cols-2 gap-2 mb-3">
        <Field label="Location">
          <select
            className={inputCls}
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            data-testid="count-location"
          >
            {state.locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.code} — {l.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Products (multi)">
          <select
            multiple
            className={`${inputCls} h-20`}
            value={selectedProducts}
            data-testid="count-products"
            onChange={(e) =>
              setSelectedProducts(Array.from(e.target.selectedOptions).map((o) => o.value))
            }
          >
            {state.products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <button
        type="button"
        className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs mb-3"
        data-testid="start-count"
        onClick={() =>
          mutate((s) => {
            const ids = selectedProducts.length ? selectedProducts : ['PRD-EGG'];
            const c = startInventoryCount(s, locationId, ids);
            setCountId(c.id);
          }, 'Start count session')
        }
      >
        Start count session
      </button>
      {active && (
        <div className="space-y-2 text-xs">
          <div className="font-mono text-slate-300" data-testid="count-status">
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
  const [poId, setPoId] = useState(state.purchaseOrders[0]?.id ?? '');
  const [grId, setGrId] = useState(state.goodsReceipts[0]?.id ?? '');
  const po = state.purchaseOrders.find((p) => p.id === poId) ?? state.purchaseOrders[0];
  const gr =
    state.goodsReceipts.find((g) => g.id === grId) ??
    state.goodsReceipts.find((g) => g.purchaseOrderId === po?.id) ??
    state.goodsReceipts[0];
  const [qty, setQty] = useState(42);
  const [unitPrice, setUnitPrice] = useState(450);
  const [tax, setTax] = useState(0);
  const [confidence, setConfidence] = useState(0.9);
  const [lineDesc, setLineDesc] = useState('Eggs');
  return (
    <Panel title="F09 — Invoice Management">
      <div className="grid sm:grid-cols-2 gap-2 mb-3">
        <Field label="Purchase order">
          <select
            className={inputCls}
            value={po?.id ?? ''}
            onChange={(e) => setPoId(e.target.value)}
            data-testid="invoice-po"
          >
            {state.purchaseOrders.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} ({p.status})
              </option>
            ))}
          </select>
        </Field>
        <Field label="Goods receipt">
          <select
            className={inputCls}
            value={gr?.id ?? ''}
            onChange={(e) => setGrId(e.target.value)}
            data-testid="invoice-gr"
          >
            {state.goodsReceipts
              .filter((g) => !po || g.purchaseOrderId === po.id)
              .map((g) => (
                <option key={g.id} value={g.id}>
                  {g.id}
                </option>
              ))}
          </select>
        </Field>
        <Field label="Line description">
          <input className={inputCls} value={lineDesc} onChange={(e) => setLineDesc(e.target.value)} data-testid="invoice-desc" />
        </Field>
        <Field label="Qty packs">
          <input type="number" className={inputCls} value={qty} onChange={(e) => setQty(Number(e.target.value))} data-testid="invoice-qty" />
        </Field>
        <Field label="Unit price (minor)">
          <input type="number" className={inputCls} value={unitPrice} onChange={(e) => setUnitPrice(Number(e.target.value))} data-testid="invoice-price" />
        </Field>
        <Field label="Tax (minor)">
          <input type="number" className={inputCls} value={tax} onChange={(e) => setTax(Number(e.target.value))} />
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
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
          data-testid="ingest-bad-doc"
          onClick={() =>
            mutate((s) => {
              ingestSupplierDocument(s, {
                externalId: `DOC-BAD-${Date.now()}`,
                supplierId: po?.supplierId ?? 'SUP-NORDIC',
                attachmentValid: false,
                failureReason: 'Corrupt PDF attachment',
              });
            }, 'Ingest invalid attachment')
          }
        >
          Simulate bad attachment
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-cyan-900/50 border border-cyan-800 text-xs"
          data-testid="three-way-match"
          onClick={() =>
            mutate((s) => {
              if (!po || !gr) throw new Error('Select PO and receipt');
              const poLine = po.lines[0];
              threeWayMatchInvoice(s, {
                supplierId: po.supplierId,
                documentHash: `ui-doc-${s.invoices.length}-${Date.now()}`,
                purchaseOrderId: po.id,
                goodsReceiptId: gr.id,
                extractionConfidenceMicro: toMicro(confidence),
                idempotencyKey: `UI-INV-${s.invoices.length + 1}-${Date.now()}`,
                lines: [
                  {
                    description: lineDesc,
                    productId: poLine.productId,
                    quantityPacks: qty,
                    unitPriceMinor: unitPrice,
                    taxMinor: tax,
                    currency: poLine.currency,
                    purchaseOrderLineId: poLine.id,
                  },
                ],
              });
            }, 'Three-way match')
          }
        >
          Stage & match selected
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
                    data-testid={`finance-approve-${inv.id}`}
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
  const [serviceDate, setServiceDate] = useState(state.businessDate);
  const [stdProduct, setStdProduct] = useState('PRD-EGG');
  const [stdPerCover, setStdPerCover] = useState(2);
  const latest = state.breakfastForecasts.at(-1);
  return (
    <Panel title="F10 — Breakfast Intelligence">
      <div className="grid sm:grid-cols-4 gap-2 mb-2">
        <Field label="Service date">
          <input
            type="date"
            className={inputCls}
            value={serviceDate}
            onChange={(e) => setServiceDate(e.target.value)}
            data-testid="bf-service-date"
          />
        </Field>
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
      <div className="grid sm:grid-cols-3 gap-2 mb-2 p-2 rounded-lg border border-slate-800">
        <Field label="Standard product">
          <select className={inputCls} value={stdProduct} onChange={(e) => setStdProduct(e.target.value)} data-testid="bf-std-product">
            {state.products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Per-cover qty">
          <input
            type="number"
            step="0.1"
            className={inputCls}
            value={stdPerCover}
            onChange={(e) => setStdPerCover(Number(e.target.value))}
            data-testid="bf-std-qty"
          />
        </Field>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs self-end"
          data-testid="bf-upsert-standard"
          onClick={() =>
            mutate((s) => {
              const existing = s.breakfastStandards.find(
                (b) => b.productId === stdProduct && b.status === 'active'
              );
              upsertBreakfastStandard(s, {
                id: existing?.id,
                productId: stdProduct,
                perCoverBaseMicro: toMicro(stdPerCover),
                version: (existing?.version ?? 0) + 1,
                effectiveFrom: serviceDate,
                status: 'active',
              });
            }, 'Upsert breakfast standard')
          }
        >
          Save standard
        </button>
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
                  businessDate: serviceDate || s.businessDate,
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
            <div className="flex flex-wrap gap-2 mt-2 items-center">
              <select
                className={inputCls}
                value={e.ownerRole}
                data-testid={`exc-owner-${e.id}`}
                onChange={(ev) =>
                  mutate(
                    (s) => assignExceptionOwner(s, e.id, ev.target.value as FoodOpsRole),
                    `Owner → ${ev.target.value}`
                  )
                }
              >
                {(['crew', 'manager', 'finance', 'procurement', 'platform_admin'] as FoodOpsRole[]).map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <button type="button" className="text-cyan-300" data-testid={`exc-ack-${e.id}`} onClick={() => mutate((s) => acknowledgeException(s, e.id), 'Ack')}>
                Ack
              </button>
              <button type="button" className="text-cyan-300" onClick={() => mutate((s) => startExceptionWork(s, e.id), 'In progress')}>
                Start
              </button>
              <button
                type="button"
                className="text-emerald-300"
                data-testid={`exc-resolve-${e.id}`}
                onClick={() =>
                  mutate(
                    (s) =>
                      resolveException(
                        s,
                        e.id,
                        e.cause ?? 'reviewed',
                        'Corrected in reference with evidence',
                        `EVD-${e.id}`
                      ),
                    'Resolve'
                  )
                }
              >
                Resolve + evidence
              </button>
              <button type="button" className="text-emerald-300" data-testid={`exc-close-${e.id}`} onClick={() => mutate((s) => closeException(s, e.id), 'Close')}>
                Close
              </button>
              <button type="button" className="text-amber-300" onClick={() => mutate((s) => escalateException(s, e.id), 'Escalate')}>
                Escalate
              </button>
              <button type="button" className="text-rose-300" onClick={() => mutate((s) => reopenException(s, e.id), 'Reopen')}>
                Reopen
              </button>
            </div>
            {e.evidenceRefs.length > 0 && (
              <div className="text-[11px] text-slate-500 mt-1">Evidence: {e.evidenceRefs.join(', ')}</div>
            )}
            {e.resolution && <div className="text-[11px] text-slate-400">Resolution: {e.resolution}</div>}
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
        Formulas, denominators and availability are explicit. Unavailable metrics show n/a — never a fake zero.
      </p>
      <div className="space-y-3" data-testid="analytics-panel">
        {metrics.map((m) => (
          <div key={m.key} className="p-3 rounded-xl border border-slate-800 bg-slate-950" data-testid={`metric-${m.key}`}>
            <div className="flex justify-between text-xs gap-2">
              <span className="text-white font-bold">{m.label}</span>
              <span className="font-mono text-cyan-200 shrink-0">
                [{m.availability}]{' '}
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
                    className="text-cyan-300 mt-1 mr-2"
                    data-testid={`replay-${e.id}`}
                    onClick={() => mutate((s) => replayQuarantinedEvent(s, e.id), `Replay ${e.id}`)}
                  >
                    Controlled replay
                  </button>
                )}
                {(e.state === 'retrying' || e.state === 'quarantined' || e.state === 'validated') && (
                  <button
                    type="button"
                    className="text-emerald-300 mt-1"
                    data-testid={`reconcile-${e.id}`}
                    onClick={() => mutate((s) => reconcileIntegrationEvent(s, e.id), `Reconcile ${e.id}`)}
                  >
                    Reconcile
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
