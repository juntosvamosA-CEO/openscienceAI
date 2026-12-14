import type { EnterpriseState } from './types';

export class TenantIsolationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TenantIsolationError';
  }
}

export function assertTenantId(state: EnterpriseState, tenantId: string): void {
  if (!state.tenants.some((t) => t.id === tenantId)) {
    throw new TenantIsolationError(`Unknown tenant ${tenantId}`);
  }
}

export function assertActiveTenant(state: EnterpriseState, tenantId: string): void {
  assertTenantId(state, tenantId);
  if (state.currentTenantId !== tenantId) {
    throw new TenantIsolationError(
      `Cross-tenant access blocked: active=${state.currentTenantId} requested=${tenantId}`
    );
  }
}

export function assertEntityTenant<T extends { tenantId: string; id: string }>(
  state: EnterpriseState,
  entity: T | undefined,
  kind: string
): T {
  if (!entity) throw new Error(`Unknown ${kind}`);
  assertActiveTenant(state, entity.tenantId);
  return entity;
}

export function filterByActiveTenant<T extends { tenantId: string }>(
  state: EnterpriseState,
  items: T[]
): T[] {
  return items.filter((i) => i.tenantId === state.currentTenantId);
}

export function agentMayAccessTenant(state: EnterpriseState, tenantId: string): boolean {
  const agent = state.agents.find((a) => a.id === state.currentIdentity);
  if (!agent) return state.currentRole === 'platform_admin';
  if (state.currentRole === 'platform_admin') return true;
  return agent.tenantIds.includes(tenantId);
}

export function assertAgentTenantAccess(state: EnterpriseState, tenantId: string): void {
  assertActiveTenant(state, tenantId);
  if (!agentMayAccessTenant(state, tenantId)) {
    throw new TenantIsolationError(
      `Identity ${state.currentIdentity} is not authorized for tenant ${tenantId}`
    );
  }
}
