import type { SyntheticDataset } from './syntheticData';
import type { BreakfastDailyForecast } from '../../types/hospitality';

/**
 * Calculates deterministic breakfast demand forecast and room-by-room kitchen service list.
 * Rules:
 * 1. Service date applies to guests in-house overnight (i.e. arrival < serviceDate AND departure >= serviceDate).
 * 2. On standard departure day (departureDate === serviceDate), guests are entitled to breakfast before check-out.
 * 3. On arrival day (arrivalDate === serviceDate), guests arrive in afternoon and do NOT receive breakfast on that morning.
 * 4. Cancelled and NoShow reservations are excluded from service and food production.
 * 5. Multi-occupancy: adults + children, clamped safely >= 1.
 * 6. Kitchen buffer formula: forecast covers = ceil((eligible + walk-in) * 1.05).
 */
export function generateBreakfastPlan(
  dataset: SyntheticDataset,
  serviceDate: string = '2026-10-25'
): BreakfastDailyForecast {
  let totalGuestsInHouse = 0;
  let includedBreakfastGuests = 0;
  let nonIncludedPurchasedBreakfasts = 0;
  let excludedCancelledRooms = 0;
  let excludedCancelledCovers = 0;

  const roomBreakdown: BreakfastDailyForecast['roomBreakdown'] = [];
  const reservations = dataset.reservations || [];

  for (const res of reservations) {
    // Basic date validity guard
    if (res.departureDate <= res.arrivalDate) {
      continue;
    }

    const isArrivedBeforeService = res.arrivalDate < serviceDate;
    const isStayingThroughOrDeparting = res.departureDate >= serviceDate;

    // Only process reservations relevant to the target overnight service window
    if (!isArrivedBeforeService || !isStayingThroughOrDeparting) {
      continue;
    }

    const safeAdults = Math.max(0, res.adults || 0);
    const safeChildren = Math.max(0, res.children || 0);
    const guestCount = Math.max(1, safeAdults + safeChildren);

    // Track cancelled & no-show exclusions for target date
    if (res.status === 'Cancelled' || res.status === 'NoShow') {
      excludedCancelledRooms += 1;
      excludedCancelledCovers += guestCount;
      continue;
    }

    totalGuestsInHouse += guestCount;

    let entitlement: 'Included' | 'Not Included' | 'Complimentary VIP' = 'Not Included';

    if (res.hasBreakfastIncluded) {
      entitlement = 'Included';
      includedBreakfastGuests += guestCount;
    } else if (res.roomType === 'Executive Suite') {
      entitlement = 'Complimentary VIP';
      includedBreakfastGuests += guestCount;
    } else if (res.channel === 'Corporate Portal') {
      entitlement = 'Included';
      nonIncludedPurchasedBreakfasts += guestCount;
    }

    roomBreakdown.push({
      roomNumber: res.roomNumber,
      guestCount,
      entitlement,
      status: res.status,
    });
  }

  const totalEligibleBreakfasts = includedBreakfastGuests + nonIncludedPurchasedBreakfasts;
  // Estimated direct walk-in from non-included guests (baseline: 8% of non-included)
  const nonIncludedInHouse = Math.max(0, totalGuestsInHouse - totalEligibleBreakfasts);
  const estimatedWalkInCount = Math.round(nonIncludedInHouse * 0.08);

  // Recommended kitchen prep covers: total eligible + estimated walk-in + 5% production buffer
  const forecastPreparationCovers = Math.ceil((totalEligibleBreakfasts + estimatedWalkInCount) * 1.05);

  const operationalNotes = [
    `Date boundary verified: In-house guests arrived on or before ${serviceDate} minus 1 day.`,
    `Cancelled & No-Show exclusions applied: ${excludedCancelledRooms} room(s) (${excludedCancelledCovers} cover(s)) excluded from production prep.`,
    `Executive Suite automatic VIP breakfast policy applied to relevant suites.`,
    `Recommended food-prep covers includes 5% safety buffer to prevent morning shortages.`,
  ];

  return {
    serviceDate,
    totalGuestsInHouse,
    totalEligibleBreakfasts,
    includedBreakfastGuests,
    nonIncludedPurchasedBreakfasts,
    estimatedWalkInCount,
    forecastPreparationCovers,
    roomBreakdown: roomBreakdown.sort((a, b) => a.roomNumber.localeCompare(b.roomNumber)),
    operationalNotes,
  };
}
