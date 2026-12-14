/** Positive safe-integer quantity validation for warehouse mutations. */
export function assertPositiveSafeInt(value: number, label = 'quantity'): number {
  if (!Number.isFinite(value) || !Number.isSafeInteger(value) || value <= 0) {
    throw new Error(`${label} must be a positive safe integer`);
  }
  return value;
}

export function assertNonNegativeFinite(value: number, label = 'value'): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} must be a non-negative finite number`);
  }
  return value;
}
