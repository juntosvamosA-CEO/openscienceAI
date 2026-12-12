import type { InventoryMovement, InventoryMovementType } from './types';
import { addMicro, assertSafeInt, subMicro } from './quantities';

const SIGN: Record<InventoryMovementType, 1 | -1 | 0> = {
  opening: 1,
  receipt: 1,
  transfer_in: 1,
  count_adjustment: 1, // signed quantity already encodes direction
  waste: -1,
  transfer_out: -1,
  theoretical_consumption: -1,
  consumption_reversal: 1,
};

/**
 * Projected stock for a product at a location.
 * Spec example: opening 100 + receipts 20 − transfer out 5 − theoretical 10 − waste 3 = 102.
 * Physical count is separate; variance = physical − projected.
 */
export function projectStockBaseMicro(
  movements: InventoryMovement[],
  productId: string,
  locationId: string,
  options?: { includeTheoretical?: boolean }
): number {
  const includeTheoretical = options?.includeTheoretical ?? true;
  let balance = 0;
  for (const m of movements) {
    if (m.productId !== productId || m.locationId !== locationId) continue;
    if (!includeTheoretical && (m.type === 'theoretical_consumption' || m.type === 'consumption_reversal')) {
      continue;
    }
    if (m.type === 'count_adjustment') {
      balance = addMicro(balance, m.quantityBaseMicro);
      continue;
    }
    const sign = SIGN[m.type];
    balance = sign >= 0 ? addMicro(balance, m.quantityBaseMicro) : subMicro(balance, m.quantityBaseMicro);
  }
  return assertSafeInt(balance, 'projected stock');
}

export function inventoryAccuracy(
  absoluteVariances: number[],
  denominator: number
): number | null {
  if (denominator === 0) return null;
  const sumAbs = absoluteVariances.reduce((a, b) => a + Math.abs(b), 0);
  return 1 - sumAbs / denominator;
}
