import type { Product, StorageLocation, WarehouseState } from './types';
import { evaluateHardConstraints } from './constraints';
import { ensureCompartments, occupyCompartments, releaseCompartments } from './geometry';
import { assertPositiveSafeInt } from './quantities';

/** Total units of a product across occupancy records. */
export function totalUnitsOnHand(state: WarehouseState, productId: string): number {
  return state.occupancy.filter((o) => o.productId === productId).reduce((s, o) => s + o.units, 0);
}

export function locationOccupancyUnits(state: WarehouseState, locationId: string): number {
  return state.occupancy.filter((o) => o.locationId === locationId).reduce((s, o) => s + o.units, 0);
}

export function containerUnitsOnHand(
  state: WarehouseState,
  containerId: string,
  productId: string
): number {
  const c = state.containers.find((x) => x.id === containerId);
  if (!c) throw new Error(`Unknown container ${containerId}`);
  return c.unitsByProduct[productId] ?? 0;
}

/**
 * Apply a successful stow: updates location aggregates, compartments and occupancy.
 * Caller must ensure container inventory separately when applicable.
 */
export function applyStow(
  state: WarehouseState,
  locationId: string,
  product: Product,
  units: number
): void {
  assertPositiveSafeInt(units, 'stow units');
  const loc = state.locations.find((l) => l.id === locationId);
  if (!loc) throw new Error(`Unknown location ${locationId}`);
  ensureCompartments(loc);
  const hard = evaluateHardConstraints(loc, product, units);
  if (!hard.feasible) {
    throw new Error(`Stow rejected: ${hard.reasons.join(',')}`);
  }

  const beforeUnits = totalUnitsOnHand(state, product.id);
  occupyCompartments(loc, units);
  loc.occupiedUnits += units;
  loc.occupiedVolumeCm3 += product.unitVolumeCm3 * units;
  const existing = state.occupancy.find((o) => o.locationId === locationId && o.productId === product.id);
  if (existing) existing.units += units;
  else state.occupancy.push({ locationId, productId: product.id, units });

  const afterUnits = totalUnitsOnHand(state, product.id);
  if (afterUnits !== beforeUnits + units) {
    throw new Error('Inventory conservation violated on stow');
  }
  assertLocationAggregatesConsistent(loc, state);
}

export function applyPick(
  state: WarehouseState,
  locationId: string,
  productId: string,
  units: number
): void {
  assertPositiveSafeInt(units, 'pick units');
  const loc = state.locations.find((l) => l.id === locationId);
  if (!loc) throw new Error(`Unknown location ${locationId}`);
  const product = state.products.find((p) => p.id === productId);
  if (!product) throw new Error(`Unknown product ${productId}`);
  ensureCompartments(loc);

  const occ = state.occupancy.find((o) => o.locationId === locationId && o.productId === productId);
  if (!occ || occ.units < units) {
    throw new Error('Insufficient inventory at location for pick');
  }

  const beforeUnits = totalUnitsOnHand(state, productId);
  releaseCompartments(loc, units);
  occ.units -= units;
  loc.occupiedUnits -= units;
  loc.occupiedVolumeCm3 -= product.unitVolumeCm3 * units;
  if (loc.occupiedUnits < 0 || loc.occupiedVolumeCm3 < 0) {
    throw new Error('Negative occupancy after pick');
  }
  if (occ.units === 0) {
    state.occupancy = state.occupancy.filter(
      (o) => !(o.locationId === locationId && o.productId === productId)
    );
  }

  const afterUnits = totalUnitsOnHand(state, productId);
  if (afterUnits !== beforeUnits - units) {
    throw new Error('Inventory conservation violated on pick');
  }
  assertLocationAggregatesConsistent(loc, state);
}

export function assertLocationAggregatesConsistent(loc: StorageLocation, state: WarehouseState): void {
  ensureCompartments(loc);
  const units = locationOccupancyUnits(state, loc.id);
  if (units !== loc.occupiedUnits) {
    throw new Error(`Location ${loc.id} unit aggregate mismatch`);
  }
  const filled = loc.compartmentOccupied.filter(Boolean).length;
  if (filled !== loc.occupiedUnits) {
    throw new Error(`Location ${loc.id} compartment occupancy mismatch`);
  }
  let vol = 0;
  for (const o of state.occupancy.filter((x) => x.locationId === loc.id)) {
    const p = state.products.find((pr) => pr.id === o.productId);
    if (!p) throw new Error(`Missing product ${o.productId}`);
    vol += p.unitVolumeCm3 * o.units;
  }
  if (vol !== loc.occupiedVolumeCm3) {
    throw new Error(`Location ${loc.id} volume aggregate mismatch`);
  }
}

export function assertGlobalInventoryConsistent(state: WarehouseState): void {
  for (const loc of state.locations) {
    assertLocationAggregatesConsistent(loc, state);
  }
}
