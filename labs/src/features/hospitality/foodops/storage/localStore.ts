import { resetIdSequence } from '../domain/ids';
import type { FoodOpsState } from '../domain/types';
import { FOODOPS_SCHEMA_VERSION, createSeedFoodOpsState } from '../fixtures/seedState';

const STORAGE_KEY = 'openscienceai.foodops.snapshot.v1';

export interface StoredSnapshot {
  schemaVersion: string;
  state: FoodOpsState;
}

const REQUIRED_ARRAYS: Array<keyof FoodOpsState> = [
  'properties',
  'locations',
  'units',
  'products',
  'suppliers',
  'supplierProducts',
  'purchaseOrders',
  'goodsReceipts',
  'movements',
  'exceptions',
  'invoices',
  'integrationEvents',
  'breakfastStandards',
  'idempotencyRecords',
  'auditTrail',
];

function collectIds(state: FoodOpsState): string[] {
  const ids: string[] = [];
  const push = (id?: string) => {
    if (id) ids.push(id);
  };
  for (const p of state.products) push(p.id);
  for (const s of state.suppliers) push(s.id);
  for (const sp of state.supplierProducts) push(sp.id);
  for (const po of state.purchaseOrders) {
    push(po.id);
    for (const l of po.lines) push(l.id);
  }
  for (const g of state.goodsReceipts) {
    push(g.id);
    for (const l of g.lines) push(l.id);
  }
  for (const m of state.movements) push(m.id);
  for (const e of state.exceptions) push(e.id);
  for (const i of state.invoices) {
    push(i.id);
    for (const l of i.lines) push(l.id);
  }
  for (const ie of state.integrationEvents) push(ie.id);
  for (const a of state.auditTrail) push(a.id);
  for (const c of state.counts) {
    push(c.id);
    for (const l of c.lines) push(l.id);
  }
  for (const w of state.wasteEvents) push(w.id);
  for (const s of state.posSales) push(s.id);
  for (const t of state.theoreticalConsumption) push(t.id);
  for (const f of state.breakfastForecasts) push(f.id);
  for (const b of state.breakfastStandards) push(b.id);
  return ids;
}

function assertNoDuplicateIds(state: FoodOpsState): void {
  const ids = collectIds(state);
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`Duplicate identifier in snapshot: ${id}`);
    seen.add(id);
  }
}

function assertRelationships(state: FoodOpsState): void {
  const productIds = new Set(state.products.map((p) => p.id));
  const locationIds = new Set(state.locations.map((l) => l.id));
  const supplierIds = new Set(state.suppliers.map((s) => s.id));
  for (const sp of state.supplierProducts) {
    if (!productIds.has(sp.productId)) throw new Error(`SupplierProduct ${sp.id} references missing product`);
    if (!supplierIds.has(sp.supplierId)) throw new Error(`SupplierProduct ${sp.id} references missing supplier`);
  }
  for (const m of state.movements) {
    if (!productIds.has(m.productId)) throw new Error(`Movement ${m.id} references missing product`);
    if (!locationIds.has(m.locationId)) throw new Error(`Movement ${m.id} references missing location`);
  }
  for (const gr of state.goodsReceipts) {
    if (!state.purchaseOrders.some((p) => p.id === gr.purchaseOrderId)) {
      throw new Error(`GoodsReceipt ${gr.id} references missing PO`);
    }
  }
  for (const inv of state.invoices) {
    if (inv.purchaseOrderId && !state.purchaseOrders.some((p) => p.id === inv.purchaseOrderId)) {
      throw new Error(`Invoice ${inv.id} references missing PO`);
    }
  }
}

/** Restore global id sequence after seed/import so new ids do not collide. */
export function hydrateIdSequence(state: FoodOpsState): void {
  const ids = collectIds(state);
  let max = 0;
  for (const id of ids) {
    const match = /-(\d+)$/.exec(id);
    if (match) max = Math.max(max, Number(match[1]));
  }
  resetIdSequence(max);
}

export function validateFoodOpsState(state: FoodOpsState): void {
  if (!state?.meta?.simulationLabel) {
    throw new Error('Snapshot missing simulation metadata — refusing arbitrary import');
  }
  if (state.meta.schemaVersion !== FOODOPS_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported FoodOps snapshot schema ${state.meta.schemaVersion}; expected ${FOODOPS_SCHEMA_VERSION}`
    );
  }
  for (const key of REQUIRED_ARRAYS) {
    if (!Array.isArray(state[key])) {
      throw new Error(`Snapshot missing required collection: ${String(key)}`);
    }
  }
  assertNoDuplicateIds(state);
  assertRelationships(state);
}

export function exportSnapshot(state: FoodOpsState): string {
  const payload: StoredSnapshot = {
    schemaVersion: state.meta.schemaVersion,
    state,
  };
  return JSON.stringify(payload, null, 2);
}

export function importSnapshot(json: string): FoodOpsState {
  let parsed: StoredSnapshot;
  try {
    parsed = JSON.parse(json) as StoredSnapshot;
  } catch {
    throw new Error('Invalid snapshot JSON');
  }
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid snapshot');
  }
  if (parsed.schemaVersion !== FOODOPS_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported FoodOps snapshot schema ${parsed.schemaVersion}; expected ${FOODOPS_SCHEMA_VERSION}`
    );
  }
  if (!parsed.state) throw new Error('Snapshot missing state');
  // Normalize optional new collections for forward-compat within 1.0.0 patch expectations
  if (!parsed.state.breakfastStandards) parsed.state.breakfastStandards = [];
  if (!parsed.state.idempotencyRecords) parsed.state.idempotencyRecords = [];
  validateFoodOpsState(parsed.state);
  hydrateIdSequence(parsed.state);
  return parsed.state;
}

export function saveToLocalStorage(state: FoodOpsState): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, exportSnapshot(state));
}

export function loadFromLocalStorage(): FoodOpsState | null {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return importSnapshot(raw);
  } catch {
    return null;
  }
}

export function resetLocalStorage(): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function loadOrSeed(scenario = 'balanced', seed = 42): FoodOpsState {
  const loaded = loadFromLocalStorage();
  if (loaded) return loaded;
  const seeded = createSeedFoodOpsState(scenario, seed);
  hydrateIdSequence(seeded);
  return seeded;
}

/**
 * Persistence limitation (documented): single versioned JSON snapshot in localStorage.
 * Single-tab / single-writer simulation only — no production concurrency guarantee.
 */
export const PERSISTENCE_LIMITATION =
  'localStorage single-snapshot persistence; single-writer simulation; not a Dataverse transaction.';
