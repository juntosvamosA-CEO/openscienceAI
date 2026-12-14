# weeklySnapshot.gs — KPI summary tab refresh

**Status:** Locally tested via TypeScript `kpis.ts`. **Not deployed** to Client Helix Workspace.

```javascript
/**
 * Writes NET_REVENUE, AD_SPEND, and ROAS for the prior calendar week.
 * Financial revenue is always sourced from Orders (SoR), never ad platforms.
 */
function refreshWeeklyKpiSnapshot() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const orders = ss.getSheetByName('Orders').getDataRange().getValues();
  const spend = ss.getSheetByName('Advertising spend').getDataRange().getValues();
  const period = previousIsoWeek_();

  const netRevenueCents = sumEligibleOrdersCents_(orders, period);
  const adSpendCents = sumAdSpendCents_(spend, period);
  const roas = adSpendCents > 0 ? (netRevenueCents / adSpendCents).toFixed(2) : 'N/A';

  const summary = ss.getSheetByName('KPI Summary');
  summary.getRange('B2').setValue(netRevenueCents / 100);
  summary.getRange('B3').setValue(adSpendCents / 100);
  summary.getRange('B4').setValue(roas);
  summary.getRange('B5').setValue(
    'Platform conversion metrics are modeled attributions. Financial revenue is sourced from the e-commerce order system.'
  );
}
```