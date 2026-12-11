import { sumCents } from '../../lib/currency';
import type { SyntheticDataset } from './syntheticData';
import type { DailyClosingReconciliationResult, SyntheticPOSTransaction } from '../../types/hospitality';

export function runDailyClosingReconciliation(
  dataset: SyntheticDataset,
  humanApproved: boolean = false
): DailyClosingReconciliationResult {
  // 1. Calculate Accommodation Revenue from in-house / active reservations on business date
  const activeRooms = (dataset.reservations || []).filter(
    (r) => r.status === 'CheckedIn' || (r.status === 'Confirmed' && r.arrivalDate === dataset.businessDate)
  );

  const pmsAccommodationRevenueCents = sumCents(
    activeRooms.map((r) => r.ratePerNightCents || 0)
  );

  // 2. Validate POS transactions for duplicates and business date consistency
  const allPosTransactions = dataset.posTransactions || [];
  const seenPosIds = new Set<string>();
  let hasDuplicatePosIds = false;
  const duplicateIds: string[] = [];

  for (const tx of allPosTransactions) {
    if (seenPosIds.has(tx.id)) {
      hasDuplicatePosIds = true;
      duplicateIds.push(tx.id);
    }
    seenPosIds.add(tx.id);
  }

  // Filter transactions for current business date
  const dateMismatchedTransactions = allPosTransactions.filter(
    (tx) => tx.businessDate !== dataset.businessDate
  );
  const currentDayPosTransactions = allPosTransactions.filter(
    (tx) => tx.businessDate === dataset.businessDate
  );

  const posTotalGrossSalesCents = sumCents(
    currentDayPosTransactions.map((tx) => tx.amountCents || 0)
  );

  const posRoomChargePostedCents = sumCents(
    currentDayPosTransactions
      .filter((tx) => tx.paymentMethod === 'Room Charge' && tx.reconciliationStatus === 'Reconciled')
      .map((tx) => tx.amountCents || 0)
  );

  // Extract all unposted room charge vouchers
  const unpostedCharges: SyntheticPOSTransaction[] = currentDayPosTransactions.filter(
    (tx) => tx.paymentMethod === 'Room Charge' && tx.reconciliationStatus === 'Discrepancy'
  );
  const totalUnpostedCents = sumCents(unpostedCharges.map((tx) => tx.amountCents || 0));

  // PMS recorded F&B corresponds to successfully posted room charges
  const pmsFoodBeverageRevenueCents = posRoomChargePostedCents; 
  const pmsOtherRevenueCents = 18500; // €185.00 miscellaneous parking / city taxes
  const pmsTotalGrossRevenueCents = pmsAccommodationRevenueCents + pmsFoodBeverageRevenueCents + pmsOtherRevenueCents;

  const posDirectSettledCents = sumCents(
    currentDayPosTransactions
      .filter((tx) => tx.paymentMethod === 'Direct Card' || tx.paymentMethod === 'Cash')
      .map((tx) => tx.amountCents || 0)
  );

  // 3. Payment Terminal reconciliation
  const terminalBatches = dataset.terminalBatches || [];
  const terminalCardSettlementCents = sumCents(
    terminalBatches.map((b) => b.grossSettlementCents || 0)
  );
  const terminalRecordedPMSCents = sumCents(
    terminalBatches.map((b) => b.recordedPMSCents || 0)
  );

  const cashReportedCents = 24500; // €245.00 cash drawer float & cash sales

  // 4. Variance analysis (in exact integer cents)
  const totalAttemptedPOSRoomCharges = sumCents(
    currentDayPosTransactions
      .filter((tx) => tx.paymentMethod === 'Room Charge')
      .map((tx) => tx.amountCents || 0)
  );
  const posToPmsVarianceCents = pmsFoodBeverageRevenueCents - totalAttemptedPOSRoomCharges;
  const terminalToCardVarianceCents = terminalCardSettlementCents - terminalRecordedPMSCents;

  const netDifferenceCents = posToPmsVarianceCents + terminalToCardVarianceCents;
  const isBalanced = netDifferenceCents === 0 && !hasDuplicatePosIds && dateMismatchedTransactions.length === 0;

  let discrepancySource: DailyClosingReconciliationResult['discrepancySource'] = 'None';
  let auditNotes = 'All journals reconciled successfully against clearing accounts. Zero variances found.';
  let approvalStatus: DailyClosingReconciliationResult['approvalStatus'] = 'Draft';

  if (hasDuplicatePosIds) {
    discrepancySource = 'Duplicate Transaction Detected';
    auditNotes = `Data integrity alert: Duplicate POS transaction IDs found (${duplicateIds.join(', ')}). Ingestion halted.`;
    approvalStatus = 'Exceptions Flagged';
  } else if (dateMismatchedTransactions.length > 0) {
    discrepancySource = 'Inconsistent Business Date';
    auditNotes = `Ingestion error: ${dateMismatchedTransactions.length} transaction(s) carry dates conflicting with business date ${dataset.businessDate}.`;
    approvalStatus = 'Exceptions Flagged';
  } else if (!isBalanced) {
    if (posToPmsVarianceCents !== 0 && terminalToCardVarianceCents !== 0) {
      discrepancySource = 'POS Unposted Room Charge';
      const unpostedDesc = unpostedCharges.map((c) => `Tx #${c.id} (${c.linkedRoomNumber || 'No Room'})`).join(', ');
      auditNotes = `Multiple variances detected: POS unposted room charge total of €${(Math.abs(posToPmsVarianceCents) / 100).toFixed(2)} on [${unpostedDesc}], and terminal card settlement discrepancy of €${(Math.abs(terminalToCardVarianceCents) / 100).toFixed(2)}.`;
    } else if (posToPmsVarianceCents !== 0) {
      discrepancySource = 'POS Unposted Room Charge';
      const unpostedDesc = unpostedCharges.map((c) => `${c.id} for room ${c.linkedRoomNumber}`).join(', ');
      auditNotes = `Discrepancy identified in POS Integration Layer: ${unpostedCharges.length} transaction(s) [${unpostedDesc}] failed folio posting. PMS ledger is short by €${(totalUnpostedCents / 100).toFixed(2)}.`;
    } else {
      discrepancySource = 'Terminal Batch Desync';
      auditNotes = `Payment terminal batch settlement desynchronization of €${(Math.abs(terminalToCardVarianceCents) / 100).toFixed(2)} detected. Requires acquirer batch re-transmission.`;
    }
    approvalStatus = 'Exceptions Flagged';
  } else {
    approvalStatus = humanApproved ? 'Approved & Closed' : 'Draft';
  }

  return {
    businessDate: dataset.businessDate,
    propertyIdentifier: dataset.propertyId,
    pmsAccommodationRevenueCents,
    pmsFoodBeverageRevenueCents,
    pmsOtherRevenueCents,
    pmsTotalGrossRevenueCents,
    posTotalGrossSalesCents,
    posRoomChargePostedCents,
    posDirectSettledCents,
    terminalCardSettlementCents,
    cashReportedCents,
    posToPmsVarianceCents,
    terminalToCardVarianceCents,
    netDifferenceCents,
    isBalanced,
    discrepancySource,
    auditNotes,
    approvalStatus,
    approvedBy: humanApproved ? 'Duty Manager (Simulated Sign-Off)' : undefined,
    approvedAt: humanApproved ? `${dataset.businessDate}T23:45:00Z` : undefined,
  };
}
