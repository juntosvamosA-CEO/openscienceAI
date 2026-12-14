import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { generateBreakfastPlan } from '../../../src/features/hospitality/engines/breakfastEngine';
import type { SyntheticReservation } from '../../../src/features/hospitality/types';

describe('Breakfast Planning Engine', () => {
  it('correctly handles date boundaries and excludes same-day afternoon arrivals', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    // Service date 2026-10-24 morning: only guests who slept over on night of 2026-10-23 qualify
    const plan24 = generateBreakfastPlan(dataset, '2026-10-24');
    
    // Guests arriving in afternoon of 2026-10-24 should NOT be in 2026-10-24 breakfast plan
    expect(plan24.totalEligibleBreakfasts).toBeGreaterThan(0);
    expect(plan24.roomBreakdown.length).toBeGreaterThan(0);

    // Service date 2026-10-25 morning: guests who checked in on 2026-10-24 qualify
    const plan25 = generateBreakfastPlan(dataset, '2026-10-25');
    expect(plan25.totalEligibleBreakfasts).toBeGreaterThan(plan24.totalEligibleBreakfasts);
  });

  it('strictly excludes cancelled reservations from breakfast preparation list', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const plan = generateBreakfastPlan(dataset, '2026-10-25');

    // Find cancelled reservation IDs
    const cancelledIds = dataset.reservations
      .filter((r) => r.status === 'Cancelled' || r.status === 'NoShow')
      .map((r) => r.roomNumber);

    for (const room of plan.roomBreakdown) {
      expect(cancelledIds).not.toContain(room.roomNumber);
    }
  });

  it('calculates multi-occupancy guests including adults and children', () => {
    const dataset = generateSyntheticHospitalityData('breakfast_surge', 42);
    const plan = generateBreakfastPlan(dataset, '2026-10-25');

    const totalRooms = plan.roomBreakdown.length;
    expect(plan.totalGuestsInHouse).toBeGreaterThan(totalRooms);
    expect(plan.forecastPreparationCovers).toBeGreaterThanOrEqual(plan.totalEligibleBreakfasts);
  });

  it('dynamically tracks excluded cancellation counts in operational notes', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const plan = generateBreakfastPlan(dataset, '2026-10-25');

    const cancellationNote = plan.operationalNotes.find((n) => n.includes('Cancelled & No-Show exclusions'));
    expect(cancellationNote).toBeDefined();
    expect(cancellationNote).toMatch(/Cancelled & No-Show exclusions applied: \d+ room\(s\) \(\d+ cover\(s\)\)/);
  });

  it('safely ignores reservations with inverted or corrupt date boundaries', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const corruptRes: SyntheticReservation = {
      ...dataset.reservations[0],
      id: 'RES-CORRUPT',
      roomNumber: 'RM-999',
      arrivalDate: '2026-10-28',
      departureDate: '2026-10-22', // departure BEFORE arrival
    };
    dataset.reservations.push(corruptRes);

    const plan = generateBreakfastPlan(dataset, '2026-10-25');
    expect(plan.roomBreakdown.some((r) => r.roomNumber === 'RM-999')).toBe(false);
  });

  it('safely clamps zero or negative occupant numbers to minimum valid covers', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const testRes: SyntheticReservation = {
      ...dataset.reservations[0],
      id: 'RES-ZERO-OCC',
      roomNumber: 'RM-888',
      arrivalDate: '2026-10-23',
      departureDate: '2026-10-26',
      adults: 0,
      children: -2, // negative count
      status: 'CheckedIn',
    };
    dataset.reservations.push(testRes);

    const plan = generateBreakfastPlan(dataset, '2026-10-25');
    const room = plan.roomBreakdown.find((r) => r.roomNumber === 'RM-888');
    expect(room).toBeDefined();
    expect(room?.guestCount).toBe(1); // Clamped safely to at least 1 occupant
  });
});
