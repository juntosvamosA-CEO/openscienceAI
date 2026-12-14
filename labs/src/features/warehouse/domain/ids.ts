let seq = 1;

export function resetWarehouseIdSequence(next = 1): void {
  seq = next;
}

export function nextWarehouseId(prefix: string): string {
  const id = `${prefix}-${String(seq).padStart(4, '0')}`;
  seq += 1;
  return id;
}

export function hydrateWarehouseIdSequence(state: { auditLog: unknown[]; tasks: unknown[]; exceptions: unknown[]; approvals: unknown[]; failedAttempts: unknown[] }): void {
  const n =
    state.auditLog.length +
    state.tasks.length +
    state.exceptions.length +
    state.approvals.length +
    state.failedAttempts.length +
    100;
  resetWarehouseIdSequence(Math.max(n, 1));
}
