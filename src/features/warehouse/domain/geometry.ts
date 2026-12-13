import type { DimensionsMm, Product, StorageLocation } from './types';

/** Axis-aligned fit: product must fit in each dimension independently. Volume alone is insufficient. */
export function fitsDimensions(product: DimensionsMm, location: Pick<StorageLocation, 'maxLengthMm' | 'maxWidthMm' | 'maxHeightMm'>): boolean {
  const dims = [product.lengthMm, product.widthMm, product.heightMm].sort((a, b) => a - b);
  const limits = [location.maxLengthMm, location.maxWidthMm, location.maxHeightMm].sort((a, b) => a - b);
  return dims[0] <= limits[0] && dims[1] <= limits[1] && dims[2] <= limits[2];
}

export function remainingVolumeCm3(location: StorageLocation): number {
  return Math.max(0, location.capacityVolumeCm3 - location.occupiedVolumeCm3);
}

export function remainingUnits(location: StorageLocation): number {
  return Math.max(0, location.maxUnits - location.occupiedUnits);
}

export function hasVolumeCapacity(location: StorageLocation, product: Product, units: number): boolean {
  return remainingVolumeCm3(location) >= product.unitVolumeCm3 * units;
}

export function hasUnitCapacity(location: StorageLocation, units: number): boolean {
  return remainingUnits(location) >= units;
}

/**
 * Physical fit invariant: both dimensional envelope and remaining volume/units must pass.
 * Rejects the fallacy that remaining volume alone proves a product can be stowed.
 */
export function canPhysicallyFit(location: StorageLocation, product: Product, units: number): {
  ok: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];
  if (!fitsDimensions(product.dimensions, location)) {
    reasons.push('dimension_mismatch');
  }
  if (!hasVolumeCapacity(location, product, units)) {
    reasons.push('insufficient_volume');
  }
  if (!hasUnitCapacity(location, units)) {
    reasons.push('insufficient_unit_slots');
  }
  // Explicit counter-example guard: volume OK but dimensions fail must remain infeasible.
  return { ok: reasons.length === 0, reasons };
}

export function occupancyPct(location: StorageLocation): number {
  if (location.capacityVolumeCm3 <= 0) return 0;
  return (location.occupiedVolumeCm3 / location.capacityVolumeCm3) * 100;
}
