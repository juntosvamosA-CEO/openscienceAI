/**
 * Hospitality Domain Types & Data Contracts
 * All financial amounts are stored as integer cents (e.g. 15000 = €150.00).
 * All guest records are strictly synthetic pseudonyms (e.g. "GUEST-7842").
 */

export type ReservationStatus = 'Confirmed' | 'CheckedIn' | 'CheckedOut' | 'Cancelled' | 'NoShow';

export interface SyntheticReservation {
  id: string; // e.g. "RES-2026-1042"
  guestPseudonym: string; // e.g. "Guest Alpha-42"
  roomNumber: string; // e.g. "RM-204"
  roomType: 'Standard Single' | 'Superior Double' | 'Executive Suite' | 'Family Studio';
  arrivalDate: string; // YYYY-MM-DD
  departureDate: string; // YYYY-MM-DD
  adults: number;
  children: number;
  hasBreakfastIncluded: boolean;
  breakfastPriceCents: number;
  ratePerNightCents: number;
  totalStayCents: number;
  status: ReservationStatus;
  estimatedArrivalTime: string; // HH:mm
  actualCheckInTime?: string; // HH:mm
  paymentSettledCents: number;
  channel: 'Direct Web' | 'Corporate Portal' | 'GDS Partner' | 'Walk-In';
  specialRequests?: string;
}

export type POSTransactionCategory = 'Restaurant Dining' | 'Lobby Bar' | 'Room Service' | 'Meeting Room Catering';
export type POSPaymentMethod = 'Room Charge' | 'Direct Card' | 'Cash' | 'Voucher';

export interface SyntheticPOSTransaction {
  id: string; // e.g. "POS-TX-8831"
  timestamp: string; // ISO string
  businessDate: string; // YYYY-MM-DD
  category: POSTransactionCategory;
  amountCents: number;
  vatCents: number;
  paymentMethod: POSPaymentMethod;
  linkedRoomNumber?: string;
  terminalRef?: string;
  reconciliationStatus: 'Pending' | 'Reconciled' | 'Discrepancy';
}

export interface SyntheticPaymentTerminalBatch {
  terminalId: string; // e.g. "TERM-DESK-01", "TERM-BAR-02"
  businessDate: string;
  transactionCount: number;
  grossSettlementCents: number;
  feeDeductionCents: number;
  netSettlementCents: number;
  recordedPMSCents: number;
  varianceCents: number;
  status: 'Balanced' | 'Variance Detected' | 'Settlement Pending';
}

export interface DailyClosingReconciliationResult {
  businessDate: string;
  propertyIdentifier: string; // e.g. "PROP-EU-01 (Anonymized)"
  
  // High-level aggregates (all in integer cents)
  pmsAccommodationRevenueCents: number;
  pmsFoodBeverageRevenueCents: number;
  pmsOtherRevenueCents: number;
  pmsTotalGrossRevenueCents: number;

  posTotalGrossSalesCents: number;
  posRoomChargePostedCents: number;
  posDirectSettledCents: number;

  terminalCardSettlementCents: number;
  cashReportedCents: number;

  // Discrepancy analysis
  posToPmsVarianceCents: number; // posRoomChargePostedCents vs pmsFoodBeverageRevenueCents
  terminalToCardVarianceCents: number; // terminalCardSettlementCents vs (posDirectSettledCents + pmsCardPaymentsCents)
  netDifferenceCents: number;
  
  isBalanced: boolean;
  discrepancySource?: 'POS Unposted Room Charge' | 'Terminal Batch Desync' | 'Cash Discrepancy' | 'Duplicate Transaction Detected' | 'Inconsistent Business Date' | 'None';
  auditNotes: string;
  approvalStatus: 'Draft' | 'Exceptions Flagged' | 'Under Review' | 'Approved & Closed';
  approvedBy?: string;
  approvedAt?: string;
}

export interface BreakfastDailyForecast {
  serviceDate: string;
  totalGuestsInHouse: number;
  totalEligibleBreakfasts: number;
  includedBreakfastGuests: number;
  nonIncludedPurchasedBreakfasts: number;
  estimatedWalkInCount: number;
  forecastPreparationCovers: number; // Buffering formula applied
  roomBreakdown: Array<{
    roomNumber: string;
    guestCount: number;
    entitlement: 'Included' | 'Not Included' | 'Complimentary VIP';
    status: ReservationStatus;
  }>;
  operationalNotes: string[];
}

export interface LateArrivalException {
  reservationId: string;
  guestPseudonym: string;
  roomNumber: string;
  expectedTime: string;
  currentDelayHours: number;
  isGuaranteedPayment: boolean;
  depositStatus: 'Guaranteed by Card' | 'Non-Guaranteed' | 'Direct Bill';
  recommendedAction: 'Hold Room & Pre-authorize' | 'Attempt Contact' | 'Release after Midnight' | 'Assigned to Night Porter';
  urgency: 'Low' | 'Medium' | 'Critical';
}

export type WorkflowStage = 
  | 'Data Ingestion'
  | 'Schema Validation'
  | 'Financial Reconciliation'
  | 'Exception Escalation'
  | 'Operational Report Gen'
  | 'Management Human Review'
  | 'Simulated Close & Sign-Off';

export interface WorkflowAuditEntry {
  id: string;
  stage: WorkflowStage;
  timestamp: string;
  actor: 'Integration Pipeline' | 'Validation Engine' | 'Reconciliation Worker' | 'Duty Manager (Human)';
  status: 'Completed' | 'Alert' | 'Pending Human Sign-off';
  message: string;
  hash: string; // Simulated SHA-256 for audit immutability
}
