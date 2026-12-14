import type { DimensionsMm, Product, StorageLocation } from './types';

/**
 * Storage geometry assumptions (synthetic laboratory):
 * - Orientation: axis-aligned only; product dimensions may be sorted against location envelope (one canonical orientation).
 * - Rotation: free 6-orientation search is NOT implemented.
 * - Fragmentation: multi-unit stows require contiguous free compartments.
 * - Weight / stacking: not modeled.
 * - Full 3D bin packing: NOT claimed.
 */

/** Individual dimensional compatibility against location envelope (sorted axes). */
export function fitsDimensions(
  product: DimensionsMm,
  location: Pick<StorageLocation, 'maxLengthMm' | 'maxWidthMm' | 'maxHeightMm'>
): boolean {
  const dims = [product.lengthMm, product.widthMm, product.heightMm].sort((a, b) => a - b);
  const limits = [location.maxLengthMm, location.maxWidthMm, location.maxHeightMm].sort((a, b) => a - b);
  return dims[0]! <= limits[0]! && dims[1]! <= limits[1]! && dims[2]! <= limits[2]!;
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

/** Ensure compartment array exists and matches maxUnits (migration-safe). */
export function ensureCompartments(location: StorageLocation): boolean[] {
  if (!Array.isArray(location.compartmentOccupied) || location.compartmentOccupied.length !== location.maxUnits) {
    location.compartmentOccupied = Array.from({ length: location.maxUnits }, (_, i) => i < location.occupiedUnits);
  }
  return location.compartmentOccupied;
}

/**
 * Contiguous free-compartment search for a multi-unit placement.
 * Returns start index or -1 if fragmented / insufficient.
 */
export function findContiguousFreeCompartments(location: StorageLocation, units: number): number {
  const slots = ensureCompartments(location);
  if (units > slots.length) return -1;
  let run = 0;
  let start = 0;
  for (let i = 0; i < slots.length; i++) {
    if (!slots[i]) {
      if (run === 0) start = i;
      run += 1;
      if (run >= units) return start;
    } else {
      run = 0;
    }
  }
  return -1;
}

export function hasSpatialPlacement(location: StorageLocation, units: number): boolean {
  return findContiguousFreeCompartments(location, units) >= 0;
}

/**
 * Physical fit: dimensional envelope ∧ volume ∧ unit capacity ∧ contiguous compartments.
 * Volume alone never proves placement feasibility.
 */
export function canPhysicallyFit(
  location: StorageLocation,
  product: Product,
  units: number
): {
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
  if (!hasSpatialPlacement(location, units)) {
    reasons.push('spatial_fragmentation');
  }
  return { ok: reasons.length === 0, reasons };
}

export function occupyCompartments(location: StorageLocation, units: number): void {
  const start = findContiguousFreeCompartments(location, units);
  if (start < 0) throw new Error('No contiguous compartments available');
  const slots = ensureCompartments(location);
  for (let i = start; i < start + units; i++) {
    slots[i] = true;
  }
}

export function releaseCompartments(location: StorageLocation, units: number): void {
  const slots = ensureCompartments(location);
  let released = 0;
  for (let i = slots.length - 1; i >= 0 && released < units; i--) {
    if (slots[i]) {
      slots[i] = false;
      released += 1;
    }
  }
  if (released !== units) {
    throw new Error('Compartment release mismatch');
  }
}

export function occupancyPct(location: StorageLocation): number {
  if (location.capacityVolumeCm3 <= 0) return 0;
  return (location.occupiedVolumeCm3 / location.capacityVolumeCm3) * 100;
}

export const GEOMETRY_ASSUMPTIONS = [
  'Axis-aligned envelope check with sorted dimensions (one canonical orientation).',
  'No exhaustive rotation search; not full 3D bin packing.',
  'Discrete compartments; multi-unit stows need contiguous free slots (fragmentation model).',
  'Weight, stacking stability and crush limits are not modeled.',
  'Volume remaining is necessary but not sufficient for placement.',
] as const;
