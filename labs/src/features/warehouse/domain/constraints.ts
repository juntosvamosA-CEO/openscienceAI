import { canPhysicallyFit } from './geometry';
import type { Product, StorageLocation, StorageRestriction } from './types';

const SAFETY_BLOCKED: ReadonlySet<StorageLocation['status']> = new Set(['blocked', 'maintenance']);

export function restrictionCompatible(product: Product, location: StorageLocation): boolean {
  if (product.restriction === 'none') return true;
  return location.allowedRestrictions.includes(product.restriction);
}

/**
 * Available for assignment:
 * - available: open
 * - reserved: only the reserved product may be assigned (unrelated products rejected)
 * - blocked/maintenance: not available
 */
export function locationAvailableForProduct(location: StorageLocation, productId: string): boolean {
  if (location.status === 'available') return true;
  if (location.status === 'reserved') {
    return location.reservedForProductId === productId;
  }
  return false;
}

export function safetyOk(location: StorageLocation): boolean {
  return !SAFETY_BLOCKED.has(location.status);
}

export interface HardConstraintResult {
  feasible: boolean;
  reasons: string[];
}

/**
 * Hard constraints for slotting (must all pass before ranking).
 * Safety blocks are absolute — human approval cannot override them.
 */
export function evaluateHardConstraints(
  location: StorageLocation,
  product: Product,
  units: number
): HardConstraintResult {
  const reasons: string[] = [];

  if (!safetyOk(location)) reasons.push('safety_blocked');
  if (!locationAvailableForProduct(location, product.id)) {
    if (location.status === 'reserved' && location.reservedForProductId !== product.id) {
      reasons.push('reserved_for_other_product');
    } else {
      reasons.push('location_unavailable');
    }
  }
  if (!restrictionCompatible(product, location)) reasons.push('storage_restriction');

  const fit = canPhysicallyFit(location, product, units);
  if (!fit.ok) reasons.push(...fit.reasons);

  return { feasible: reasons.length === 0, reasons };
}

export function assertValidRestriction(r: StorageRestriction): void {
  const allowed: StorageRestriction[] = ['none', 'fragile', 'hazmat_proxy', 'oversized', 'high_velocity'];
  if (!allowed.includes(r)) {
    throw new Error(`Invalid storage restriction: ${r}`);
  }
}
