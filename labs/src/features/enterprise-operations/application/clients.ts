/**
 * E02 — Client & Contract Management views
 */
import { assertActiveTenant } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';

export function listClientContracts(state: EnterpriseState, tenantId: string) {
  assertActiveTenant(state, tenantId);
  const client = state.clients.find((c) => c.tenantId === tenantId);
  const contracts = state.contracts.filter((c) => c.tenantId === tenantId);
  const slas = state.slaPolicies.filter((s) => s.tenantId === tenantId);
  return {
    tenant: state.tenants.find((t) => t.id === tenantId),
    client,
    contracts,
    slas,
    accessBoundaries: {
      note: 'Client retains CRM/ITSM/ERP systems of record; provider owns operational intelligence layer.',
      serviceScopes: contracts.flatMap((c) => c.serviceScopes),
    },
  };
}
