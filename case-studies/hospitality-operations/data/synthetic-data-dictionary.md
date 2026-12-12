# Synthetic Hospitality Data Dictionary & FAIR Schema

> **FAIR Principles Compliance:**  
> - **Findable:** Schema definitions documented with explicit unique identifiers.  
> - **Accessible:** Open TypeScript interfaces in `src/features/hospitality/types.ts`.  
> - **Interoperable:** Standard ISO 8601 timestamps and integer-cent currency representations.  
> - **Reusable:** Deterministic generator with Mulberry32 Seed 42 for reproducible benchmarking.

---

## 1. Entity: `SyntheticReservation`

| Field | Type | Unit / Format | Description | Constraints |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `RES-YYYY-NNNN` | Unique synthetic reservation identifier | Immutable |
| `guestPseudonym` | `string` | `Guest [A-Z]-[0-9]+` | Anonymized guest pseudonym | Non-PII token |
| `roomNumber` | `string` | `RM-NNN` | Assigned room identifier | Valid room code |
| `roomType` | `enum` | String | Room accommodation category | Single / Double / Suite / Studio |
| `arrivalDate` | `string` | `YYYY-MM-DD` | Scheduled check-in date (ISO 8601) | Valid calendar date |
| `departureDate` | `string` | `YYYY-MM-DD` | Scheduled check-out date (ISO 8601) | departureDate > arrivalDate |
| `adults` | `number` | Count | Number of adult occupants | Minimum 1 |
| `children` | `number` | Count | Number of child occupants | Minimum 0 |
| `hasBreakfastIncluded` | `boolean` | Flag | Whether breakfast rate package is attached | Boolean |
| `breakfastPriceCents` | `number` | Integer Cents | Per-cover breakfast rate (e.g., 1850 = €18.50) | Integer >= 0 |
| `ratePerNightCents` | `number` | Integer Cents | Nightly room rate in integer cents | Integer >= 0 |
| `totalStayCents` | `number` | Integer Cents | Total contracted stay amount | Integer >= 0 |
| `status` | `enum` | String | Current reservation state | Confirmed / CheckedIn / Cancelled / NoShow |
| `estimatedArrivalTime`| `string` | `HH:mm` | Guest estimated check-in time | 24-hour time format |

---

## 2. Entity: `SyntheticPOSTransaction`

| Field | Type | Unit / Format | Description | Constraints |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `POS-TX-NNNN` | Unique POS docket identifier | Immutable |
| `timestamp` | `string` | ISO 8601 UTC | Exact transaction timestamp | Valid ISO string |
| `businessDate` | `string` | `YYYY-MM-DD` | Assigned business closing date | Matches operational date |
| `category` | `enum` | String | F&B outlet category | Restaurant / Bar / Room Service |
| `amountCents` | `number` | Integer Cents | Total transaction value including VAT | Integer > 0 |
| `vatCents` | `number` | Integer Cents | Calculated VAT portion | 10% standard F&B VAT rate |
| `paymentMethod` | `enum` | String | Settlement route | Room Charge / Direct Card / Cash |
| `linkedRoomNumber` | `string?` | `RM-NNN` | Room number charged if Room Charge | Null if direct card/cash |
| `reconciliationStatus`| `enum` | String | Reconciliation outcome against PMS | Reconciled / Discrepancy |

---

## 3. Entity: `SyntheticPaymentTerminalBatch`

| Field | Type | Unit / Format | Description | Constraints |
| :--- | :--- | :--- | :--- | :--- |
| `terminalId` | `string` | `TERM-[LOCATION]-NN` | Physical card terminal identifier | Immutable |
| `businessDate` | `string` | `YYYY-MM-DD` | Terminal settlement closing date | Valid calendar date |
| `transactionCount` | `number` | Count | Total transactions processed on device | Integer >= 0 |
| `grossSettlementCents`| `number` | Integer Cents | Acquirer gross card settlement total | Integer >= 0 |
| `feeDeductionCents` | `number` | Integer Cents | Acquirer interchange fee deduction | Integer >= 0 |
| `netSettlementCents` | `number` | Integer Cents | Net funds settled into clearing account | gross - fee |
| `recordedPMSCents` | `number` | Integer Cents | Sum of card settlements registered in PMS | Integer >= 0 |
| `varianceCents` | `number` | Integer Cents | Discrepancy (grossSettlement - recordedPMS) | Exact integer difference |
| `status` | `enum` | String | Reconciliation batch state | Balanced / Variance Detected |
