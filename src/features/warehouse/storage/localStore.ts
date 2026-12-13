import type { WarehouseState } from '../domain/types';
import { WAREHOUSE_SCHEMA_VERSION, createSeedWarehouseState } from '../fixtures/seedState';
import { hydrateWarehouseIdSequence } from '../domain/ids';
import { assertGlobalInventoryConsistent } from '../domain/inventory';
import { ensureCompartments } from '../domain/geometry';

function migrateState(state: WarehouseState): void {
  if (typeof state.meta.stateVersion !== 'number') {
    state.meta.stateVersion = 1;
  }
  for (const loc of state.locations) {
    ensureCompartments(loc);
  }
}

const STORAGE_KEY = 'openscienceai.warehouse.snapshot.v1';

export const PERSISTENCE_LIMITATION =
  'localStorage snapshot persistence is single-writer / same-browser only. Not multi-user durable storage.';

const REQUIRED_ARRAYS: Array<keyof WarehouseState> = [
  'floors',
  'zones',
  'aisles',
  'locations',
  'products',
  'occupancy',
  'nodes',
  'edges',
  'containers',
  'tasks',
  'failedAttempts',
  'congestionEvents',
  'equipmentDelays',
  'exceptions',
  'approvals',
  'knowledgeDocs',
  'experimentResults',
  'auditLog',
];

export function validateWarehouseState(state: WarehouseState): void {
  if (!state.meta || state.meta.schemaVersion !== WAREHOUSE_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported warehouse snapshot schema ${state.meta?.schemaVersion}; expected ${WAREHOUSE_SCHEMA_VERSION}`
    );
  }
  for (const key of REQUIRED_ARRAYS) {
    if (!Array.isArray(state[key])) {
      throw new Error(`Invalid warehouse state: ${String(key)} must be an array`);
    }
  }
  if (!state.slottingWeights) throw new Error('slottingWeights required');
  migrateState(state);
  assertGlobalInventoryConsistent(state);
}

export function exportSnapshot(state: WarehouseState): string {
  return JSON.stringify({ schemaVersion: WAREHOUSE_SCHEMA_VERSION, state }, null, 2);
}

export function importSnapshot(json: string): WarehouseState {
  let parsed: { schemaVersion?: string; state?: WarehouseState };
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error('Invalid JSON snapshot');
  }
  if (parsed.schemaVersion !== WAREHOUSE_SCHEMA_VERSION || !parsed.state) {
    throw new Error(
      `Unsupported warehouse snapshot schema ${parsed.schemaVersion}; expected ${WAREHOUSE_SCHEMA_VERSION}`
    );
  }
  validateWarehouseState(parsed.state);
  hydrateWarehouseIdSequence(parsed.state);
  return parsed.state;
}

export function saveToLocalStorage(state: WarehouseState): void {
  localStorage.setItem(STORAGE_KEY, exportSnapshot(state));
}

export function loadFromLocalStorage(): WarehouseState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return importSnapshot(raw);
  } catch {
    return null;
  }
}

export function resetLocalStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function loadOrSeed(seed = 42): WarehouseState {
  const existing = typeof localStorage !== 'undefined' ? loadFromLocalStorage() : null;
  if (existing) {
    hydrateWarehouseIdSequence(existing);
    return existing;
  }
  const seeded = createSeedWarehouseState(seed);
  hydrateWarehouseIdSequence(seeded);
  return seeded;
}

export { STORAGE_KEY };
