/**
 * Operation-specific simulated authorization.
 * Browser identity/role simulation is NOT production authentication.
 */
import type { EnterpriseRole, EnterpriseState } from '../domain/types';

export type EnterpriseOperation =
  | 'interaction.enqueue'
  | 'interaction.assign'
  | 'interaction.mutate'
  | 'ticket.create'
  | 'ticket.classify'
  | 'ticket.update_status'
  | 'knowledge.search'
  | 'knowledge.feedback'
  | 'qa.assess'
  | 'qa.read'
  | 'approval.request'
  | 'approval.decide'
  | 'approval.revoke'
  | 'integration.sync'
  | 'integration.retry'
  | 'report.export'
  | 'metrics.read'
  | 'rca.build'
  | 'rca.validate'
  | 'tool.invoke'
  | 'identity.switch'
  | 'tenant.switch';

const ROLE_OPS: Record<EnterpriseRole, readonly EnterpriseOperation[]> = {
  viewer: [
    'knowledge.search',
    'qa.read',
    'metrics.read',
    'identity.switch',
    'tenant.switch',
  ],
  client_viewer: [
    'knowledge.search',
    'qa.read',
    'metrics.read',
    'report.export',
    'identity.switch',
    'tenant.switch',
  ],
  agent: [
    'interaction.enqueue',
    'interaction.assign',
    'interaction.mutate',
    'ticket.create',
    'ticket.classify',
    'ticket.update_status',
    'knowledge.search',
    'knowledge.feedback',
    'qa.read',
    'metrics.read',
    'approval.request',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
  supervisor: [
    'interaction.enqueue',
    'interaction.assign',
    'interaction.mutate',
    'ticket.create',
    'ticket.classify',
    'ticket.update_status',
    'knowledge.search',
    'knowledge.feedback',
    'qa.read',
    'metrics.read',
    'approval.request',
    'approval.decide',
    'approval.revoke',
    'rca.build',
    'rca.validate',
    'report.export',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
  qa_analyst: [
    'knowledge.search',
    'knowledge.feedback',
    'qa.assess',
    'qa.read',
    'metrics.read',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
  ops_manager: [
    'interaction.enqueue',
    'interaction.assign',
    'interaction.mutate',
    'ticket.create',
    'ticket.classify',
    'ticket.update_status',
    'knowledge.search',
    'knowledge.feedback',
    'qa.assess',
    'qa.read',
    'metrics.read',
    'approval.request',
    'approval.decide',
    'approval.revoke',
    'integration.sync',
    'integration.retry',
    'report.export',
    'rca.build',
    'rca.validate',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
  integration_admin: [
    'knowledge.search',
    'metrics.read',
    'approval.request',
    'approval.decide',
    'approval.revoke',
    'integration.sync',
    'integration.retry',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
  platform_admin: [
    'interaction.enqueue',
    'interaction.assign',
    'interaction.mutate',
    'ticket.create',
    'ticket.classify',
    'ticket.update_status',
    'knowledge.search',
    'knowledge.feedback',
    'qa.assess',
    'qa.read',
    'metrics.read',
    'approval.request',
    'approval.decide',
    'approval.revoke',
    'integration.sync',
    'integration.retry',
    'report.export',
    'rca.build',
    'rca.validate',
    'tool.invoke',
    'identity.switch',
    'tenant.switch',
  ],
};

export function effectiveRole(state: EnterpriseState): EnterpriseRole {
  const agent = state.agents.find((a) => a.id === state.currentIdentity);
  if (!agent) {
    throw new Error(`Unknown identity ${state.currentIdentity} — role cannot be derived`);
  }
  if (state.currentRole !== agent.role) {
    throw new Error(
      `Session role ${state.currentRole} diverges from identity ${agent.id} role ${agent.role}; elevation blocked`
    );
  }
  return agent.role;
}

export function assertPermission(state: EnterpriseState, op: EnterpriseOperation): void {
  const role = effectiveRole(state);
  if (!ROLE_OPS[role].includes(op)) {
    throw new Error(`Role ${role} is not authorized for ${op}`);
  }
}

export function roleMayDecideApproval(
  state: EnterpriseState,
  actionType: string
): boolean {
  const role = effectiveRole(state);
  if (!ROLE_OPS[role].includes('approval.decide')) return false;
  if (role === 'integration_admin') {
    return actionType.startsWith('integration.');
  }
  return true;
}

export const AUTH_SIMULATION_DISCLAIMER =
  'Browser identity/tenant simulation derives permissions from the selected synthetic identity. It is not production authentication or authorization.';
