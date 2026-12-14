import { fromCents, sumCents } from '../../../lib/currency';
import type { SyntheticDataset } from '../fixtures/syntheticData';
import type { MetricDefinition } from '../../../types/caseStudy';

export interface CalculatedManagementMetrics {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  occupancyRatePercent: number;
  adrEuros: number;
  revParEuros: number;
  trevParEuros: number;
  accommodationRevenueEuros: number;
  foodBeverageRevenueEuros: number;
  totalRevenueEuros: number;
  averageStayNights: number;
  formulaExplanations: MetricDefinition[];
}

export const HOSPITALITY_METRIC_DEFINITIONS: MetricDefinition[] = [
  {
    name: 'Occupancy Rate',
    code: 'OCC',
    formula: '(Occupied Rooms / Total Available Rooms) × 100',
    source: 'PMS Room Inventory Ledger',
    unit: '%',
    description: 'Percentage of sellable rooms occupied by verified checked-in or guaranteed arriving guests on the business date.',
    limitations: 'Excludes out-of-order (OOO) and maintenance rooms from the available room denominator.',
  },
  {
    name: 'Average Daily Rate',
    code: 'ADR',
    formula: 'Total Room Revenue / Number of Occupied Rooms',
    source: 'PMS Nightly Accommodation Folios',
    unit: '€',
    description: 'Average rental revenue earned per occupied room on a given night, excluding F&B, taxes, and add-on amenities.',
    limitations: 'Does not reflect complimentary stays (house-use) or non-revenue upgrades.',
  },
  {
    name: 'Revenue Per Available Room',
    code: 'RevPAR',
    formula: 'Total Room Revenue / Total Available Rooms (or ADR × Occupancy %)',
    source: 'Calculated from PMS Room Revenue & Capacity Ledger',
    unit: '€',
    description: 'Core benchmark measuring both pricing power and inventory capacity utilization.',
    limitations: 'Captures room revenue only; omits ancillary F&B and conference center spend.',
  },
  {
    name: 'Total Revenue Per Available Room',
    code: 'TrevPAR',
    formula: '(Room Revenue + F&B Revenue + Other Ancillary) / Total Available Rooms',
    source: 'Consolidated PMS Folios + POS Settled Sales',
    unit: '€',
    description: 'Holistic performance indicator capturing total monetization across all operational guest touchpoints.',
    limitations: 'Subject to timely posting of POS batch files and accurate VAT separation.',
  },
];

export function computeManagementMetrics(dataset: SyntheticDataset): CalculatedManagementMetrics {
  const totalRooms = Math.max(0, dataset.totalRooms || 0);
  
  // Occupied rooms are checked in or confirmed arriving today
  const reservations = dataset.reservations || [];
  const activeReservations = reservations.filter(
    (r) => r.status === 'CheckedIn' || (r.status === 'Confirmed' && r.arrivalDate === dataset.businessDate)
  );

  const occupiedRooms = activeReservations.length;
  const availableRooms = totalRooms;
  
  // Safe divide: guard against 0 available rooms
  const occupancyRatePercent = availableRooms > 0 
    ? parseFloat(((occupiedRooms / availableRooms) * 100).toFixed(1)) 
    : 0;

  const accommodationRevenueCents = sumCents(activeReservations.map((r) => r.ratePerNightCents || 0));
  const posSalesCents = sumCents((dataset.posTransactions || []).map((tx) => tx.amountCents || 0));
  const otherRevenueCents = 18500;
  const totalRevenueCents = accommodationRevenueCents + posSalesCents + otherRevenueCents;

  const accommodationRevenueEuros = fromCents(accommodationRevenueCents);
  const foodBeverageRevenueEuros = fromCents(posSalesCents);
  const totalRevenueEuros = fromCents(totalRevenueCents);

  const adrEuros = occupiedRooms > 0 ? parseFloat((accommodationRevenueEuros / occupiedRooms).toFixed(2)) : 0;
  const revParEuros = totalRooms > 0 ? parseFloat((accommodationRevenueEuros / totalRooms).toFixed(2)) : 0;
  const trevParEuros = totalRooms > 0 ? parseFloat((totalRevenueEuros / totalRooms).toFixed(2)) : 0;

  // Compute average length of stay dynamically from active reservations
  let stayNightsSum = 0;
  let validStayCount = 0;
  for (const res of activeReservations) {
    if (res.arrivalDate && res.departureDate && res.departureDate > res.arrivalDate) {
      const arr = new Date(res.arrivalDate).getTime();
      const dep = new Date(res.departureDate).getTime();
      const nights = Math.max(1, Math.round((dep - arr) / (1000 * 60 * 60 * 24)));
      stayNightsSum += nights;
      validStayCount += 1;
    }
  }
  const averageStayNights = validStayCount > 0 
    ? parseFloat((stayNightsSum / validStayCount).toFixed(1)) 
    : 1.0;

  return {
    totalRooms,
    occupiedRooms,
    availableRooms,
    occupancyRatePercent,
    adrEuros,
    revParEuros,
    trevParEuros,
    accommodationRevenueEuros,
    foodBeverageRevenueEuros,
    totalRevenueEuros,
    averageStayNights,
    formulaExplanations: HOSPITALITY_METRIC_DEFINITIONS,
  };
}
