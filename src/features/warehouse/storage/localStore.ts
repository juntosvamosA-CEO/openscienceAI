import type { AutonomyLevel, WarehouseRole, WarehouseState } from '../domain/types';
import { WAREHOUSE_SCHEMA_VERSION, createSeedWarehouseState } from '../fixtures/seedState';
import { hydrateWarehouseIdSequence } from '../domain/ids';
import { assertGlobalInventoryConsistent } from '../domain/inventory';
import { ensureCompartments } from '../domain/geometry';
import { assertFiniteNonNegativeWeights } from '../application/dynamicSlotting';
import { autonomyRank, parseAutonomyLevel } from '../application/governance';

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

const VALID_ROLES: WarehouseRole[] = [
  'operator',
  'team_leader',
  'problem_solver',
  'control_room',
  'ops_manager',
  'platform_admin',
  'viewer',
];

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

/**
 * Security / integrity gates for imported snapshots.
 * Prevents elevating autonomy, forging L3 approvals without bound ops, or invalid weights/roles.
 */
export function enforceImportSecurity(state: WarehouseState): void {
  if (!VALID_ROLES.includes(state.currentRole)) {
    throw new Error(`Invalid role in snapshot: ${state.currentRole}`);
  }

  let cap: AutonomyLevel;
  try {
    cap = parseAutonomyLevel(state.meta.autonomyCap);
  } catch {
    throw new Error(`Invalid autonomyCap in snapshot: ${state.meta.autonomyCap}`);
  }
  if (autonomyRank(cap) > autonomyRank('L3')) {
    throw new Error('Imported snapshot cannot raise autonomyCap above L3');
  }
  state.meta.autonomyCap = cap;

  assertFiniteNonNegativeWeights(state.slottingWeights);

  for (const apr of state.approvals) {
    if (apr.autonomyRequired === 'L4' || apr.autonomyRequired === 'L5') {
      throw new Error('Imported snapshot contains forbidden L4/L5 approval records');
    }
    if (
      apr.autonomyRequired === 'L3' &&
      (apr.status === 'approved' || apr.status === 'pending' || apr.status === 'consumed') &&
      !apr.operation
    ) {
      throw new Error('Imported L3 approval missing bound operation — rejected');
    }
  }

  // Locations must not claim reserved without a product binding
  for (const loc of state.locations) {
    if (loc.status === 'reserved' && !loc.reservedForProductId) {
      throw new Error(`Reserved location ${loc.id} missing reservedForProductId`);
    }
  }
}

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
  enforceImportSecurity(state);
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
