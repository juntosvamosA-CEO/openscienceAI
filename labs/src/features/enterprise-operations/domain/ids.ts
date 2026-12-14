let seq = 1;

export function resetEnterpriseIdSequence(next = 1): void {
  seq = next;
}

export function nextEnterpriseId(prefix: string): string {
  const id = `${prefix}-${String(seq).padStart(4, '0')}`;
  seq += 1;
  return id;
}

export function hydrateEnterpriseIdSequence(state: {
  auditEvents: unknown[];
  tickets: unknown[];
  interactions: unknown[];
  approvals: unknown[];
  actionReceipts: unknown[];
  integrationEvents: unknown[];
}): void {
  const n =
    state.auditEvents.length +
    state.tickets.length +
    state.interactions.length +
    state.approvals.length +
    state.actionReceipts.length +
    state.integrationEvents.length +
    200;
  resetEnterpriseIdSequence(Math.max(n, 1));
}
