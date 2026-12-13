import type { AuthorityLevel, EnterpriseRole, EnterpriseState } from '../domain/types';
import { ENTERPRISE_SCHEMA_VERSION, createSeedEnterpriseState } from '../fixtures/seedState';
import { hydrateEnterpriseIdSequence } from '../domain/ids';

const STORAGE_KEY = 'openscienceai.enterprise.snapshot.v1';

export const PERSISTENCE_LIMITATION =
  'localStorage snapshot persistence is single-writer / same-browser only. Not a trusted security boundary. Browser role/tenant simulation is not production authentication.';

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

function assertUniqueIds(ids: string[], label: string): void {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`Duplicate ${label} id: ${id}`);
    seen.add(id);
  }
}

export function enforceImportSecurity(state: EnterpriseState): void {
  if (!VALID_ROLES.includes(state.currentRole)) {
    throw new Error(`Invalid role in snapshot: ${state.currentRole}`);
  }
  const cap = state.meta.authorityCap as AuthorityLevel;
  if (![1, 2, 3, 4].includes(cap)) {
    throw new Error(`Invalid authorityCap: ${state.meta.authorityCap}`);
  }
  if (cap > 4) throw new Error('authorityCap cannot exceed L4');

  if (!Number.isFinite(Date.parse(state.meta.clockIso))) {
    throw new Error('Invalid meta.clockIso');
  }

  const identity = state.agents.find((a) => a.id === state.currentIdentity);
  if (!identity) throw new Error('currentIdentity not found in agents');
  if (identity.role !== state.currentRole) {
    throw new Error('Snapshot role does not match identity role — elevation rejected');
  }
  if (
    identity.role !== 'platform_admin' &&
    !identity.tenantIds.includes(state.currentTenantId)
  ) {
    throw new Error('currentTenantId not in identity membership');
  }

  const tenantIds = new Set(state.tenants.map((t) => t.id));
  assertUniqueIds(state.tenants.map((t) => t.id), 'tenant');
  assertUniqueIds(state.tickets.map((t) => t.id), 'ticket');
  assertUniqueIds(state.interactions.map((i) => i.id), 'interaction');
  assertUniqueIds(state.approvals.map((a) => a.id), 'approval');
  assertUniqueIds(state.actionReceipts.map((r) => r.id), 'receipt');
  assertUniqueIds(state.tools.map((t) => t.id), 'tool');

  for (const apr of state.approvals) {
    if (!tenantIds.has(apr.tenantId)) {
      throw new Error(`Approval references unknown tenant ${apr.tenantId}`);
    }
    if (
      apr.authorityRequired === 4 &&
      (apr.status === 'approved' || apr.status === 'pending' || apr.status === 'consumed') &&
      !apr.operation
    ) {
      throw new Error('Imported L4 approval missing bound operation — rejected');
    }
    if (apr.operation) {
      if (apr.operation.tenantId !== apr.tenantId) {
        throw new Error('Approval bound operation tenant mismatch');
      }
      if (!apr.operation.payloadHash.startsWith('sha256:')) {
        throw new Error('Approval payloadHash must be sha256 digest');
      }
    }
  }

  for (const t of state.tickets) {
    if (!tenantIds.has(t.tenantId)) throw new Error(`Ticket ${t.id} has unknown tenant`);
    const client = state.clients.find((c) => c.id === t.clientId);
    if (!client || client.tenantId !== t.tenantId) {
      throw new Error(`Ticket ${t.id} client relationship invalid`);
    }
    if (t.interactionId) {
      const i = state.interactions.find((x) => x.id === t.interactionId);
      if (!i || i.tenantId !== t.tenantId) {
        throw new Error(`Ticket ${t.id} interaction reference invalid`);
      }
    }
  }

  for (const i of state.interactions) {
    if (!tenantIds.has(i.tenantId)) throw new Error(`Interaction ${i.id} unknown tenant`);
    const q = state.queues.find((x) => x.id === i.queueId);
    if (!q || q.tenantId !== i.tenantId) {
      throw new Error(`Interaction ${i.id} queue relationship invalid`);
    }
    if (i.handleTimeSec != null && (!Number.isFinite(i.handleTimeSec) || i.handleTimeSec < 0)) {
      throw new Error(`Interaction ${i.id} invalid handleTimeSec`);
    }
    if (i.acwSec != null && (!Number.isFinite(i.acwSec) || i.acwSec < 0)) {
      throw new Error(`Interaction ${i.id} invalid acwSec`);
    }
  }

  for (const v of state.knowledgeVersions) {
    if (!tenantIds.has(v.tenantId)) throw new Error(`Knowledge version ${v.id} unknown tenant`);
    const a = state.knowledgeArticles.find((x) => x.id === v.articleId);
    if (!a || a.tenantId !== v.tenantId) {
      throw new Error(`Knowledge version ${v.id} article relationship invalid`);
    }
  }

  for (const r of state.actionReceipts) {
    if (!tenantIds.has(r.tenantId)) throw new Error(`Receipt ${r.id} unknown tenant`);
    if (r.approvalId) {
      const apr = state.approvals.find((a) => a.id === r.approvalId);
      if (apr && apr.tenantId !== r.tenantId) {
        throw new Error(`Receipt ${r.id} approval tenant mismatch`);
      }
    }
  }

  for (const tool of state.tools) {
    if (![1, 2, 3, 4].includes(tool.requiredAuthority)) {
      throw new Error(`Tool ${tool.name} invalid requiredAuthority`);
    }
    if (tool.rateLimitPerMinute < 1) throw new Error(`Tool ${tool.name} invalid rate limit`);
  }

  for (const def of state.agentDefinitions) {
    if (![1, 2, 3, 4].includes(def.autonomyLevel)) {
      throw new Error(`Agent ${def.code} invalid autonomyLevel`);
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
