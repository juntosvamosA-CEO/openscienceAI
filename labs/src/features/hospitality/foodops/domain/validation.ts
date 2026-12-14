import { assertSafeInt } from './quantities';
import type { FoodOpsState, WarehouseOutlet } from './types';
import { FoodOpsCommandError } from '../application/commandErrors';

export function assertPositiveFiniteQuantity(value: number, label: string): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    throw new FoodOpsCommandError(`${label} must be a finite number`);
  }
  if (value <= 0) {
    throw new FoodOpsCommandError(`${label} must be greater than zero`);
  }
  return assertSafeInt(Math.trunc(value) === value ? value : Math.round(value), label);
}

export function assertNonNegativePacks(value: number, label: string): number {
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0) {
    throw new FoodOpsCommandError(`${label} must be a non-negative integer`);
  }
  return value;
}

export function requireProduct(state: FoodOpsState, productId: string) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) throw new FoodOpsCommandError(`Product ${productId} not found`);
  if (product.status !== 'active') throw new FoodOpsCommandError(`Product ${productId} is inactive`);
  return product;
}

export function requireUnit(state: FoodOpsState, unitId: string) {
  const unit = state.units.find((u) => u.id === unitId);
  if (!unit) throw new FoodOpsCommandError(`Unit ${unitId} not found`);
  return unit;
}

export function requireLocation(
  state: FoodOpsState,
  locationId: string,
  propertyId?: string
): WarehouseOutlet {
  const loc = state.locations.find((l) => l.id === locationId);
  if (!loc) throw new FoodOpsCommandError(`Location ${locationId} not found`);
  if (propertyId && loc.propertyId !== propertyId) {
    throw new FoodOpsCommandError('Location is outside property boundary');
  }
  return loc;
}

export function requireSupplier(state: FoodOpsState, supplierId: string) {
  const supplier = state.suppliers.find((s) => s.id === supplierId);
  if (!supplier) throw new FoodOpsCommandError(`Supplier ${supplierId} not found`);
  if (supplier.status !== 'active') throw new FoodOpsCommandError(`Supplier ${supplierId} is inactive`);
  return supplier;
}

/** Cumulative accepted packs for a PO line across all posted receipts. */
export function cumulativeAcceptedPacks(
  state: FoodOpsState,
  purchaseOrderId: string,
  purchaseOrderLineId: string
): number {
  return state.goodsReceipts
    .filter((g) => g.purchaseOrderId === purchaseOrderId && g.status === 'posted')
    .flatMap((g) => g.lines)
    .filter((l) => l.purchaseOrderLineId === purchaseOrderLineId)
    .reduce((sum, l) => sum + l.acceptedPacks, 0);
}

export function outstandingPacks(
  state: FoodOpsState,
  purchaseOrderId: string,
  purchaseOrderLineId: string,
  orderedPacks: number
): number {
  return Math.max(0, orderedPacks - cumulativeAcceptedPacks(state, purchaseOrderId, purchaseOrderLineId));
}

/** Outstanding inbound base micro for product (approved/sent/partially_received remaining packs). */
export function inboundOutstandingBaseMicro(state: FoodOpsState, productId: string): number {
  let total = 0;
  for (const po of state.purchaseOrders) {
    if (!['approved', 'sent_simulated', 'partially_received'].includes(po.status)) continue;
    if (po.propertyId !== state.currentPropertyId) continue;
    for (const line of po.lines) {
      if (line.productId !== productId) continue;
      const remaining = outstandingPacks(state, po.id, line.id, line.quantityPacks);
      const sp = state.supplierProducts.find((s) => s.id === line.supplierProductId);
      if (!sp || sp.status !== 'active') continue;
      total += remaining * sp.packSizeInBaseMicro;
    }
  }
  return total;
}

export function rememberIdempotency(
  state: FoodOpsState,
  key: string,
  payloadHash: string,
  entityType: string,
  entityId: string
): void {
  const existing = state.idempotencyRecords.find((r) => r.key === key);
  if (existing) {
    if (existing.payloadHash !== payloadHash) {
      throw new FoodOpsCommandError('Idempotency key reuse with different payload rejected');
    }
    return;
  }
  state.idempotencyRecords.push({ key, payloadHash, entityType, entityId });
}

export function findIdempotency(state: FoodOpsState, key: string) {
  return state.idempotencyRecords.find((r) => r.key === key);
}
