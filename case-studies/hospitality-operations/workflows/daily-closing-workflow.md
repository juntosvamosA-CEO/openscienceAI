# Daily Closing & Financial Reconciliation Workflow

## 1. Context & Operational Baseline
In standard hotel operations, the daily closing routine (the "Night Audit") occurs between 23:00 and 03:00. Duty managers consolidate transaction logs across:
1. **PMS:** Room folios, accommodation revenues, and guest deposits.
2. **POS Outlets:** Restaurant dining checks, bar tickets, and room service vouchers.
3. **Card Acquirers:** Physical payment terminal settlement totals.

Historically, this required printing paper summary slips, manually copying totals into a multi-tab Excel workbook, and visually searching for discrepancies.

---

## 2. Seven-Stage Automated Closing State Machine

```mermaid
stateDiagram-v2
    [*] --> DataIngestion
    DataIngestion --> SchemaValidation: Ingest PMS folios & POS tickets
    SchemaValidation --> FinancialReconciliation: Validate ISO dates & schemas
    FinancialReconciliation --> ExceptionEscalation: Balance clearing accounts
    ExceptionEscalation --> OperationalReportGen: Localize root-cause discrepancies
    OperationalReportGen --> ManagementReview: Compile closing dossier
    ManagementReview --> SimulatedClose: Human Duty Manager sign-off
    SimulatedClose --> [*]: Immutably archived & locked
```

---

## 3. Financial Reconciliation Math (Integer Cents)
Standard IEEE-754 floating-point operations accumulate rounding errors across hundreds of transactions. The reconciliation engine mandates **exact integer-cent arithmetic**:

```
pmsTotalGrossRevenueCents = pmsAccommodationRevenueCents + pmsFoodBeverageRevenueCents + pmsOtherRevenueCents
posToPmsVarianceCents     = pmsFoodBeverageRevenueCents - totalAttemptedPOSRoomCharges
terminalVarianceCents     = terminalCardSettlementCents - terminalRecordedPMSCents
netDifferenceCents        = posToPmsVarianceCents + terminalVarianceCents
```

When `netDifferenceCents === 0`, clearing accounts are balanced. When `netDifferenceCents !== 0`, the engine attributes the variance directly to the originating subsystem (e.g. `POS Unposted Room Charge` on voucher `#POS-TX-2014`).
