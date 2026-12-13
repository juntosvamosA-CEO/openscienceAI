import type { AuthorityLevel, EnterpriseRole, EnterpriseState } from '../domain/types';
import { ENTERPRISE_SCHEMA_VERSION, createSeedEnterpriseState } from '../fixtures/seedState';
import { hydrateEnterpriseIdSequence } from '../domain/ids';

const STORAGE_KEY = 'openscienceai.enterprise.snapshot.v1';

export const PERSISTENCE_LIMITATION =
  'localStorage snapshot persistence is single-writer / same-browser only. Not multi-user durable storage. Browser role/tenant simulation is not production authentication.';

const VALID_ROLES: EnterpriseRole[] = [
  'agent',
  'supervisor',
  'qa_analyst',
  'ops_manager',
  'client_viewer',
  'integration_admin',
  'platform_admin',
  'viewer',
];

const REQUIRED_ARRAYS: Array<keyof EnterpriseState> = [
  'tenants',
  'clients',
  'contracts',
  'slaPolicies',
  'queues',
  'agents',
  'interactions',
  'tickets',
  'incidents',
  'knowledgeArticles',
  'knowledgeVersions',
  'knowledgeFeedback',
  'qaRubrics',
  'qaAssessments',
  'agentDefinitions',
  'tools',
  'approvals',
  'actionReceipts',
  'integrationAdapters',
  'integrationEvents',
  'externalProjections',
  'auditEvents',
  'costRecords',
  'metricDefinitions',
  'evaluationResults',
  'rcaReports',
];

export function enforceImportSecurity(state: EnterpriseState): void {
  if (!VALID_ROLES.includes(state.currentRole)) {
    throw new Error(`Invalid role in snapshot: ${state.currentRole}`);
  }
  const cap = state.meta.authorityCap as AuthorityLevel;
  if (![1, 2, 3, 4].includes(cap)) {
    throw new Error(`Invalid authorityCap: ${state.meta.authorityCap}`);
  }
  if (cap > 4) throw new Error('authorityCap cannot exceed L4');

  for (const apr of state.approvals) {
    if (apr.authorityRequired === 4 && (apr.status === 'approved' || apr.status === 'pending' || apr.status === 'consumed') && !apr.operation) {
      throw new Error('Imported L4 approval missing bound operation — rejected');
    }
    if (apr.tenantId && !state.tenants.some((t) => t.id === apr.tenantId)) {
      throw new Error(`Approval references unknown tenant ${apr.tenantId}`);
    }
  }

  for (const t of state.tickets) {
    if (!state.tenants.some((x) => x.id === t.tenantId)) {
      throw new Error(`Ticket ${t.id} has unknown tenant`);
    }
  }
}

export function validateEnterpriseState(state: EnterpriseState): void {
  if (!state.meta || state.meta.schemaVersion !== ENTERPRISE_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported enterprise snapshot schema ${state.meta?.schemaVersion}; expected ${ENTERPRISE_SCHEMA_VERSION}`
    );
  }
  for (const key of REQUIRED_ARRAYS) {
    if (!Array.isArray(state[key])) {
      throw new Error(`Invalid enterprise state: ${String(key)} must be an array`);
    }
  }
  if (typeof state.toolRateBuckets !== 'object' || state.toolRateBuckets == null) {
    throw new Error('toolRateBuckets required');
  }
  enforceImportSecurity(state);
}

export function exportSnapshot(state: EnterpriseState): string {
  return JSON.stringify({ schemaVersion: ENTERPRISE_SCHEMA_VERSION, state }, null, 2);
}

export function importSnapshot(json: string): EnterpriseState {
  let parsed: { schemaVersion?: string; state?: EnterpriseState };
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error('Invalid JSON snapshot');
  }
  if (parsed.schemaVersion !== ENTERPRISE_SCHEMA_VERSION || !parsed.state) {
    throw new Error(
      `Unsupported enterprise snapshot schema ${parsed.schemaVersion}; expected ${ENTERPRISE_SCHEMA_VERSION}`
    );
  }
  validateEnterpriseState(parsed.state);
  hydrateEnterpriseIdSequence(parsed.state);
  return parsed.state;
}

export function saveToLocalStorage(state: EnterpriseState): void {
  localStorage.setItem(STORAGE_KEY, exportSnapshot(state));
}

export function loadFromLocalStorage(): EnterpriseState | null {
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

export function loadOrSeed(seed = 42): EnterpriseState {
  const existing = typeof localStorage !== 'undefined' ? loadFromLocalStorage() : null;
  if (existing) {
    hydrateEnterpriseIdSequence(existing);
    return existing;
  }
  const seeded = createSeedEnterpriseState(seed);
  hydrateEnterpriseIdSequence(seeded);
  return seeded;
}

export { STORAGE_KEY };
