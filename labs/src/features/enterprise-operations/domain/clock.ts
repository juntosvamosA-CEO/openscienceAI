import type { EnterpriseState } from './types';

/**
 * Injectable laboratory clock. Prefer meta.clockIso over wall clock so fixtures,
 * approval expiry and KPI ages stay deterministic.
 */
export function nowIso(state: EnterpriseState): string {
  return state.meta.clockIso;
}

export function nowMs(state: EnterpriseState): number {
  const ms = Date.parse(state.meta.clockIso);
  if (!Number.isFinite(ms)) {
    throw new Error(`Invalid laboratory clock: ${state.meta.clockIso}`);
  }
  return ms;
}

/** Advance the laboratory clock by milliseconds (mutates meta.clockIso). */
export function advanceClock(state: EnterpriseState, deltaMs: number): string {
  if (!Number.isFinite(deltaMs)) throw new Error('deltaMs must be finite');
  const next = new Date(nowMs(state) + deltaMs).toISOString();
  state.meta.clockIso = next;
  return next;
}

export function parseTimestamp(iso: string, label: string): number {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) throw new Error(`Invalid timestamp for ${label}: ${iso}`);
  return ms;
}

export function assertNonNegativeFinite(n: number, label: string): void {
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be a finite non-negative number`);
  }
}
