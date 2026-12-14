import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { runDailyClosingReconciliation } from '../../../src/features/hospitality/engines/reconciliationEngine';
import { toCents, fromCents, sumCents, safeToCents } from '../../../src/lib/currency';
import type { SyntheticPOSTransaction } from '../../../src/features/hospitality/types';

describe('Financial Reconciliation Engine & Currency Arithmetic', () => {
  it('prevents IEEE-754 floating point errors with integer cents', () => {
    // Classic float issue: 0.1 + 0.2 !== 0.3
    const directFloat = 0.1 + 0.2;
    expect(directFloat).not.toBe(0.3);

    // With integer cents: 10 + 20 === 30
    const cent1 = toCents(0.1);
    const cent2 = toCents(0.2);
    const totalCents = sumCents([cent1, cent2]);
    expect(totalCents).toBe(30);
    expect(fromCents(totalCents)).toBe(0.3);
  });

  it('safely parses strings and invalid numbers in safeToCents', () => {
    expect(safeToCents(150.55)).toBe(15055);
    expect(safeToCents('150.55')).toBe(15055);
    expect(safeToCents('€250.00')).toBe(25000);
    expect(safeToCents(NaN)).toBe(0);
    expect(safeToCents(Infinity)).toBe(0);
    expect(safeToCents(null)).toBe(0);
    expect(safeToCents(undefined)).toBe(0);
  });

  it('reconciles balanced scenario with zero variance and zero discrepancies', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const result = runDailyClosingReconciliation(dataset);

    expect(result.isBalanced).toBe(true);
    expect(result.netDifferenceCents).toBe(0);
    expect(result.posToPmsVarianceCents).toBe(0);
    expect(result.terminalToCardVarianceCents).toBe(0);
    expect(result.discrepancySource).toBe('None');
    expect(result.approvalStatus).toBe('Draft');
  });

  it('flags unposted POS folio charge and terminal discrepancy in discrepancy scenario', () => {
    const dataset = generateSyntheticHospitalityData('discrepancy', 42);
    const result = runDailyClosingReconciliation(dataset);

    expect(result.isBalanced).toBe(false);
    expect(result.netDifferenceCents).not.toBe(0);
    expect(result.discrepancySource).toBe('POS Unposted Room Charge');
    expect(result.approvalStatus).toBe('Exceptions Flagged');
    expect(result.auditNotes).toContain('Multiple variances detected');
  });

  it('correctly transitions approval status upon human sign-off', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const result = runDailyClosingReconciliation(dataset, true);

    expect(result.approvalStatus).toBe('Approved & Closed');
    expect(result.approvedBy).toContain('Duty Manager');
    expect(result.approvedAt).toBeDefined();
  });

  it('detects duplicate POS transaction IDs and raises data integrity alert', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    // Duplicate the first transaction
    const dupTx: SyntheticPOSTransaction = { ...dataset.posTransactions[0] };
    dataset.posTransactions.push(dupTx);

    const result = runDailyClosingReconciliation(dataset);
    expect(result.isBalanced).toBe(false);
    expect(result.discrepancySource).toBe('Duplicate Transaction Detected');
    expect(result.auditNotes).toContain('Duplicate POS transaction IDs found');
    expect(result.approvalStatus).toBe('Exceptions Flagged');
  });

  it('detects inconsistent business dates in POS vouchers', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    // Mutate one transaction to yesterday's date
    dataset.posTransactions[0].businessDate = '2026-10-23';

    const result = runDailyClosingReconciliation(dataset);
    expect(result.isBalanced).toBe(false);
    expect(result.discrepancySource).toBe('Inconsistent Business Date');
    expect(result.auditNotes).toContain('transaction(s) carry dates conflicting with business date');
  });

  it('handles empty datasets without throwing runtime errors', () => {
    const emptyDataset = {
      businessDate: '2026-10-24',
      propertyId: 'PROP-EMPTY',
      scenario: 'balanced' as const,
      scenarioDescription: 'Empty test',
      totalRooms: 0,
      reservations: [],
      posTransactions: [],
      terminalBatches: [],
    };

    const result = runDailyClosingReconciliation(emptyDataset);
    expect(result.pmsAccommodationRevenueCents).toBe(0);
    expect(result.posTotalGrossSalesCents).toBe(0);
    expect(result.terminalCardSettlementCents).toBe(0);
    expect(result.approvalStatus).toBe('Draft');
  });

  it('aggregates multiple unposted POS vouchers into a single discrepancy report', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    // Make 2 transactions unposted discrepancies
    dataset.posTransactions[0].paymentMethod = 'Room Charge';
    dataset.posTransactions[0].reconciliationStatus = 'Discrepancy';
    dataset.posTransactions[1].paymentMethod = 'Room Charge';
    dataset.posTransactions[1].reconciliationStatus = 'Discrepancy';

    const result = runDailyClosingReconciliation(dataset);
    expect(result.isBalanced).toBe(false);
    expect(result.discrepancySource).toBe('POS Unposted Room Charge');
    expect(result.auditNotes).toContain(dataset.posTransactions[0].id);
    expect(result.auditNotes).toContain(dataset.posTransactions[1].id);
  });
});
