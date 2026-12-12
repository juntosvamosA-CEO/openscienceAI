import type { FoodOpsState } from '../domain/types';
import { FOODOPS_SCHEMA_VERSION, createSeedFoodOpsState } from '../fixtures/seedState';

const STORAGE_KEY = 'openscienceai.foodops.snapshot.v1';

export interface StoredSnapshot {
  schemaVersion: string;
  state: FoodOpsState;
}

export function exportSnapshot(state: FoodOpsState): string {
  const payload: StoredSnapshot = {
    schemaVersion: state.meta.schemaVersion,
    state,
  };
  return JSON.stringify(payload, null, 2);
}

export function importSnapshot(json: string): FoodOpsState {
  const parsed = JSON.parse(json) as StoredSnapshot;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid snapshot');
  }
  if (parsed.schemaVersion !== FOODOPS_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported FoodOps snapshot schema ${parsed.schemaVersion}; expected ${FOODOPS_SCHEMA_VERSION}`
    );
  }
  if (!parsed.state?.meta?.simulationLabel) {
    throw new Error('Snapshot missing simulation metadata — refusing arbitrary import');
  }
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
  return loadFromLocalStorage() ?? createSeedFoodOpsState(scenario, seed);
}

/**
 * Persistence limitation (documented): single versioned JSON snapshot in localStorage.
 * Single-tab / single-writer simulation only — no production concurrency guarantee.
 */
export const PERSISTENCE_LIMITATION =
  'localStorage single-snapshot persistence; single-writer simulation; not a Dataverse transaction.';
