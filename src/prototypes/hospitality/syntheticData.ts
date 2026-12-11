import { SeedableRandom } from '../../lib/seedableRandom';
import type {
  SyntheticReservation,
  SyntheticPOSTransaction,
  SyntheticPaymentTerminalBatch,
  ReservationStatus,
} from '../../types/hospitality';

export type ScenarioType = 'balanced' | 'discrepancy' | 'late_arrival_surge' | 'breakfast_surge';

export interface SyntheticDataset {
  businessDate: string;
  propertyId: string;
  scenario: ScenarioType;
  scenarioDescription: string;
  totalRooms: number;
  reservations: SyntheticReservation[];
  posTransactions: SyntheticPOSTransaction[];
  terminalBatches: SyntheticPaymentTerminalBatch[];
}

export function generateSyntheticHospitalityData(
  scenario: ScenarioType = 'balanced',
  seed: number = 42
): SyntheticDataset {
  const prng = new SeedableRandom(seed);
  const businessDate = '2026-10-24';
  const propertyId = 'PROP-EU-01 (Anonymized)';
  const totalRooms = 80;

  const roomCategories: Array<SyntheticReservation['roomType']> = [
    'Standard Single',
    'Superior Double',
    'Executive Suite',
    'Family Studio',
  ];

  const channels: Array<SyntheticReservation['channel']> = [
    'Direct Web',
    'Corporate Portal',
    'GDS Partner',
    'Walk-In',
  ];

  // Base reservations list
  const reservations: SyntheticReservation[] = [];
  const reservationCount = scenario === 'late_arrival_surge' ? 68 : 60;

  for (let i = 1; i <= reservationCount; i++) {
    const resId = `RES-2026-${(1000 + i).toString()}`;
    const guestPseudonym = `Guest ${String.fromCharCode(65 + (i % 26))}-${(100 + i)}`;
    const roomNumber = `RM-${100 + i}`;
    const roomType = roomCategories[i % roomCategories.length];
    
    // Arrival and departure date configurations
    let arrivalDate = '2026-10-24';
    let departureDate = '2026-10-26';
    
    // Some are in-house from previous day
    if (i % 3 === 0) {
      arrivalDate = '2026-10-23';
      departureDate = '2026-10-25';
    } else if (i % 5 === 0) {
      arrivalDate = '2026-10-24';
      departureDate = '2026-10-25'; // 1-night
    }

    const adults = roomType === 'Standard Single' ? 1 : (i % 4 === 0 ? 3 : 2);
    const children = roomType === 'Family Studio' ? 1 : 0;
    
    // Breakfast entitlement
    const hasBreakfastIncluded = scenario === 'breakfast_surge' ? (i % 6 !== 0) : (i % 3 !== 0);
    const breakfastPriceCents = 1850; // €18.50 per person per day

    // Base rates per night in integer cents
    const rateCentsMap: Record<SyntheticReservation['roomType'], number> = {
      'Standard Single': 11500, // €115.00
      'Superior Double': 16500, // €165.00
      'Executive Suite': 24500, // €245.00
      'Family Studio': 21000,   // €210.00
    };
    const ratePerNightCents = rateCentsMap[roomType];
    const nights = arrivalDate === '2026-10-23' ? 2 : 2;
    const totalStayCents = ratePerNightCents * nights;

    // Status logic
    let status: ReservationStatus = 'CheckedIn';
    let estimatedArrivalTime = '15:00';
    let actualCheckInTime: string | undefined = '15:30';

    if (arrivalDate === '2026-10-24') {
      if (scenario === 'late_arrival_surge' && i > 40) {
        status = 'Confirmed'; // Pending arrival
        estimatedArrivalTime = `${20 + (i % 4)}:${(i % 6) * 10 || '00'}`;
        actualCheckInTime = undefined;
      } else if (i === 12 || i === 25) {
        status = 'Cancelled';
        actualCheckInTime = undefined;
      } else if (i === 33 && scenario !== 'balanced') {
        status = 'NoShow';
        actualCheckInTime = undefined;
      } else if (i > 48) {
        status = 'Confirmed';
        estimatedArrivalTime = `${19 + (i % 4)}:${(i % 5) * 12 || '00'}`;
        actualCheckInTime = undefined;
      }
    }

    reservations.push({
      id: resId,
      guestPseudonym,
      roomNumber,
      roomType,
      arrivalDate,
      departureDate,
      adults,
      children,
      hasBreakfastIncluded,
      breakfastPriceCents,
      ratePerNightCents,
      totalStayCents,
      status,
      estimatedArrivalTime,
      actualCheckInTime,
      paymentSettledCents: status === 'CheckedIn' ? totalStayCents : 0,
      channel: channels[i % channels.length],
      specialRequests: prng.boolean(0.2) ? 'Quiet high-floor room requested' : undefined,
    });
  }

  // POS Transactions
  const posTransactions: SyntheticPOSTransaction[] = [];
  const txCategories: Array<SyntheticPOSTransaction['category']> = [
    'Restaurant Dining',
    'Lobby Bar',
    'Room Service',
    'Meeting Room Catering',
  ];

  for (let t = 1; t <= 35; t++) {
    const txId = `POS-TX-${2000 + t}`;
    const category = txCategories[t % txCategories.length];
    
    // Amount in cents
    const baseAmounts = [1450, 2800, 4200, 6850, 11200, 1950, 3400];
    const amountCents = baseAmounts[t % baseAmounts.length];
    const vatCents = Math.round(amountCents * 0.10); // 10% F&B VAT rate

    const isRoomCharge = t % 2 === 0;
    const paymentMethod: SyntheticPOSTransaction['paymentMethod'] = isRoomCharge ? 'Room Charge' : 'Direct Card';
    const linkedRoomNumber = isRoomCharge ? `RM-${100 + (t % 25 + 1)}` : undefined;

    // Discrepancy scenario: simulate one POS room charge that failed to post to PMS folio #108
    let reconciliationStatus: SyntheticPOSTransaction['reconciliationStatus'] = 'Reconciled';
    if (scenario === 'discrepancy' && t === 14) {
      reconciliationStatus = 'Discrepancy';
    }

    posTransactions.push({
      id: txId,
      timestamp: `2026-10-24T${12 + (t % 10)}:${(t * 7) % 60}:00Z`,
      businessDate,
      category,
      amountCents,
      vatCents,
      paymentMethod,
      linkedRoomNumber,
      terminalRef: isRoomCharge ? undefined : `TERM-0${(t % 3) + 1}`,
      reconciliationStatus,
    });
  }

  // Payment Terminals
  // Calculate direct card sales from POS
  const directCardSalesCents = posTransactions
    .filter((tx) => tx.paymentMethod === 'Direct Card')
    .reduce((sum, tx) => sum + tx.amountCents, 0);

  // PMS direct settlement cards
  const pmsDirectCardCents = 485000; // €4,850.00
  const expectedTerminalTotal = directCardSalesCents + pmsDirectCardCents;

  // If discrepancy scenario, inject a €125.00 terminal settlement variance (e.g. offline terminal batch delay)
  const terminalVariance = scenario === 'discrepancy' ? -12500 : 0;
  const terminalActualCents = expectedTerminalTotal + terminalVariance;

  const terminalBatches: SyntheticPaymentTerminalBatch[] = [
    {
      terminalId: 'TERM-DESK-01',
      businessDate,
      transactionCount: 22,
      grossSettlementCents: Math.round(terminalActualCents * 0.65),
      feeDeductionCents: Math.round(terminalActualCents * 0.65 * 0.015),
      netSettlementCents: Math.round(terminalActualCents * 0.65 * 0.985),
      recordedPMSCents: Math.round(expectedTerminalTotal * 0.65),
      varianceCents: scenario === 'discrepancy' ? -8000 : 0,
      status: scenario === 'discrepancy' ? 'Variance Detected' : 'Balanced',
    },
    {
      terminalId: 'TERM-BAR-02',
      businessDate,
      transactionCount: 16,
      grossSettlementCents: Math.round(terminalActualCents * 0.35),
      feeDeductionCents: Math.round(terminalActualCents * 0.35 * 0.015),
      netSettlementCents: Math.round(terminalActualCents * 0.35 * 0.985),
      recordedPMSCents: Math.round(expectedTerminalTotal * 0.35),
      varianceCents: scenario === 'discrepancy' ? -4500 : 0,
      status: scenario === 'discrepancy' ? 'Variance Detected' : 'Balanced',
    },
  ];

  const scenarioDescriptions: Record<ScenarioType, string> = {
    balanced: 'Standard operations day: All PMS room charges, POS restaurant postings, and terminal card batches balance with €0.00 net variance.',
    discrepancy: 'Operational exception day: Simulated unposted POS bar folio charge (-€34.00) and card terminal settlement desynchronization (-€125.00).',
    late_arrival_surge: 'High arrival volume: 20+ pending late arrivals after 20:00 requiring automated room hold and night audit queue triage.',
    breakfast_surge: 'High breakfast occupancy: 90%+ breakfast inclusion rate with family multi-occupancy testing kitchen buffer forecasts.',
  };

  return {
    businessDate,
    propertyId,
    scenario,
    scenarioDescription: scenarioDescriptions[scenario],
    totalRooms,
    reservations,
    posTransactions,
    terminalBatches,
  };
}
