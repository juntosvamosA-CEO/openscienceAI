import { canPhysicallyFit } from './geometry';
import type { Product, StorageLocation, StorageRestriction } from './types';

const SAFETY_BLOCKED: ReadonlySet<StorageLocation['status']> = new Set(['blocked', 'maintenance']);

export function restrictionCompatible(
  product: Product,
  location: StorageLocation
): boolean {
  if (product.restriction === 'none') return true;
  return location.allowedRestrictions.includes(product.restriction);
}

export function locationAvailable(location: StorageLocation): boolean {
  return location.status === 'available' || location.status === 'reserved';
}

export function safetyOk(location: StorageLocation): boolean {
  return !SAFETY_BLOCKED.has(location.status);
}

export interface HardConstraintResult {
  feasible: boolean;
  reasons: string[];
}

/**
 * Hard constraints for slotting (must all pass before ranking):
 * physical compatibility, remaining capacity, storage restrictions,
 * location availability, operational safety.
 */
export function evaluateHardConstraints(
  location: StorageLocation,
  product: Product,
  units: number
): HardConstraintResult {
  const reasons: string[] = [];

  if (!safetyOk(location)) reasons.push('safety_blocked');
  if (!locationAvailable(location)) reasons.push('location_unavailable');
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
