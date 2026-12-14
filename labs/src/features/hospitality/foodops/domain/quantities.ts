/**
 * Fixed-point quantity helpers for FoodOps.
 * Base quantities use micro-units (1e6). Currency uses integer minor units (cents).
 */

export const MICRO = 1_000_000;

export function toMicro(units: number): number {
  return Math.round(units * MICRO);
}

export function fromMicro(micro: number): number {
  return micro / MICRO;
}

export function assertSafeInt(value: number, label: string): number {
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    throw new Error(`${label} must be a finite integer`);
  }
  if (value > Number.MAX_SAFE_INTEGER || value < Number.MIN_SAFE_INTEGER) {
    throw new Error(`${label} exceeds safe integer bounds`);
  }
  return value;
}

export function addMicro(a: number, b: number): number {
  return assertSafeInt(a + b, 'quantity sum');
}

export function subMicro(a: number, b: number): number {
  return assertSafeInt(a - b, 'quantity difference');
}

/** Convert packs → base micro using pack size. */
export function packsToBaseMicro(packs: number, packSizeInBaseMicro: number): number {
  return assertSafeInt(packs * packSizeInBaseMicro, 'packsToBaseMicro');
}

/** Round up to pack MOQ. */
export function roundUpToPacks(needBaseMicro: number, packSizeInBaseMicro: number, moqPacks: number): number {
  if (packSizeInBaseMicro <= 0) throw new Error('Invalid pack size');
  const packsNeeded = Math.ceil(needBaseMicro / packSizeInBaseMicro);
  return Math.max(moqPacks, packsNeeded);
}

export function max0(n: number): number {
  return n < 0 ? 0 : n;
}
