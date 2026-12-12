import { projectStockBaseMicro } from '../domain/inventoryMath';
import { fromMicro } from '../domain/quantities';
import type { FoodOpsState } from '../domain/types';

export type MetricValue = {
  key: string;
  label: string;
  value: number | null;
  unit: string;
  definition: string;
  denominator: string;
  limitation: string;
};

function pct(numerator: number, denominator: number): number | null {
  if (denominator <= 0) return null;
  return numerator / denominator;
}

/** Compute F12 metrics from synthetic records. Never returns 0 when undefined. */
export function computeFoodOpsAnalytics(state: FoodOpsState): MetricValue[] {
  const metrics: MetricValue[] = [];

  const postedCounts = state.counts.filter((c) => c.status === 'approved_posted');
  if (postedCounts.length === 0) {
    metrics.push({
      key: 'inventory_accuracy',
      label: 'Inventory accuracy',
      value: null,
      unit: 'ratio',
      definition: '1 − Σ|counted−expected| / Σ expected (posted counts only)',
      denominator: 'Sum of expected quantities on posted counts',
      limitation: 'Undefined until at least one count is approved and posted',
    });
  } else {
    let absVar = 0;
    let expectedSum = 0;
    for (const c of postedCounts) {
      for (const line of c.lines) {
        absVar += Math.abs(line.countedBaseMicro - line.expectedBaseMicro);
        expectedSum += Math.abs(line.expectedBaseMicro);
      }
    }
    metrics.push({
      key: 'inventory_accuracy',
      label: 'Inventory accuracy',
      value: pct(expectedSum - absVar, expectedSum),
      unit: 'ratio',
      definition: '1 − Σ|variance| / Σ|expected| across posted count lines',
      denominator: 'Σ|expected| on posted counts',
      limitation: 'Synthetic counts only; not a physical audit result',
    });
  }

  const skus = state.products.filter((p) => p.status === 'active');
  const stockoutSkus = skus.filter((p) => {
    const bal = state.locations.reduce(
      (sum, loc) =>
        sum +
        projectStockBaseMicro(state.movements, p.id, loc.id, { includeTheoretical: false }),
      0
    );
    return bal <= 0;
  });
  metrics.push({
    key: 'stockout_rate',
    label: 'Stockout rate',
    value: skus.length ? stockoutSkus.length / skus.length : null,
    unit: 'ratio',
    definition: 'Active SKUs with ≤0 physical balance across locations / active SKUs',
    denominator: 'Count of active products',
    limitation: 'Point-in-time synthetic balances; no service-period occupancy',
  });

  const wasteQty = state.wasteEvents.reduce((s, w) => s + w.quantityBaseMicro, 0);
  const wasteValue = state.wasteEvents.reduce((s, w) => s + (w.costMinor ?? 0), 0);
  metrics.push({
    key: 'waste_quantity',
    label: 'Waste quantity',
    value: state.wasteEvents.length ? fromMicro(wasteQty) : state.wasteEvents.length === 0 ? 0 : null,
    unit: 'base units',
    definition: 'Sum of posted waste quantities (base units)',
    denominator: 'Waste events in snapshot',
    limitation: 'Zero means no waste events posted, not “perfect operations”',
  });
  metrics.push({
    key: 'waste_value',
    label: 'Waste value',
    value: state.wasteEvents.some((w) => w.costMinor !== undefined)
      ? wasteValue
      : state.wasteEvents.length === 0
        ? 0
        : null,
    unit: 'minor currency',
    definition: 'Sum of optional costMinor on waste events',
    denominator: 'Waste events with cost attribution',
    limitation: 'Null when waste exists without cost fields',
  });

  const mapped = state.posItems.filter((item) =>
    state.posMappings.some((m) => m.posItemId === item.id)
  );
  metrics.push({
    key: 'pos_mapping_coverage',
    label: 'POS mapping coverage',
    value: state.posItems.length ? mapped.length / state.posItems.length : null,
    unit: 'ratio',
    definition: 'POS items with at least one recipe mapping / POS items',
    denominator: 'POS item count',
    limitation: 'Does not prove effective-dated coverage for every sale day',
  });

  const pricedInvoices = state.invoices.filter((i) => i.matchResult !== 'duplicate');
  const varianceInvoices = pricedInvoices.filter((i) =>
    ['quantity_mismatch', 'price_mismatch', 'tax_mismatch', 'currency_mismatch'].includes(i.matchResult)
  );
  metrics.push({
    key: 'supplier_variance',
    label: 'Supplier variance rate',
    value: pricedInvoices.length ? varianceInvoices.length / pricedInvoices.length : null,
    unit: 'ratio',
    definition: 'Invoices with qty/price/tax/currency mismatch / invoices (excl. duplicate records)',
    denominator: 'Non-duplicate invoices',
    limitation: 'Undefined when no invoices staged',
  });

  const served = state.breakfastForecasts.reduce(
    (s, f) => s + f.covers.adultCovers + Math.floor(f.covers.childCovers * 0.5),
    0
  );
  const eggWasteCost = state.wasteEvents
    .filter((w) => w.productId === 'PRD-EGG')
    .reduce((s, w) => s + (w.costMinor ?? 0), 0);
  metrics.push({
    key: 'breakfast_cost_per_cover',
    label: 'Breakfast cost per served cover',
    value: served > 0 ? eggWasteCost / served : null,
    unit: 'minor / cover',
    definition: 'Illustrative: attributed egg waste cost / eligible covers in forecasts',
    denominator: 'Eligible adult-equivalent covers from forecasts',
    limitation: 'Not full recipe COGS; null when no covers forecast',
  });

  const closed = state.exceptions.filter((e) => e.state === 'CLOSED');
  const withDue = state.exceptions.filter((e) => e.dueAtUtc);
  metrics.push({
    key: 'exception_closure_sla',
    label: 'Exception closure SLA (illustrative)',
    value: withDue.length ? closed.length / withDue.length : null,
    unit: 'ratio',
    definition: 'Closed exceptions / exceptions with due timestamps (proxy SLA hit rate)',
    denominator: 'Exceptions with dueAtUtc',
    limitation: 'No real wall-clock SLA measurement in reference sim',
  });

  const reopened = state.exceptions.filter((e) => e.state === 'REOPENED').length;
  const resolvedOrClosed = state.exceptions.filter((e) =>
    ['RESOLVED', 'CLOSED', 'REOPENED'].includes(e.state)
  ).length;
  metrics.push({
    key: 'reopen_rate',
    label: 'Exception reopen rate',
    value: resolvedOrClosed ? reopened / resolvedOrClosed : null,
    unit: 'ratio',
    definition: 'Currently REOPENED / (RESOLVED+CLOSED+REOPENED)',
    denominator: 'Exceptions that reached resolution lifecycle',
    limitation: 'Undefined when no resolved exceptions exist',
  });

  const events = state.integrationEvents;
  if (!events.length) {
    metrics.push({
      key: 'integration_freshness',
      label: 'Integration data freshness',
      value: null,
      unit: 'hours',
      definition: 'Hours since latest integration event receivedAtUtc vs clockUtc',
      denominator: 'Latest integration event timestamp',
      limitation: 'Undefined when inbox is empty',
    });
  } else {
    const latest = events.reduce((a, b) => (a.receivedAtUtc > b.receivedAtUtc ? a : b));
    const freshnessHours =
      (Date.parse(state.clockUtc) - Date.parse(latest.receivedAtUtc)) / 3_600_000;
    metrics.push({
      key: 'integration_freshness',
      label: 'Integration data freshness',
      value: Number.isFinite(freshnessHours) ? Math.max(0, freshnessHours) : null,
      unit: 'hours',
      definition: 'clockUtc − max(receivedAtUtc) in hours',
      denominator: 'Latest integration event',
      limitation: 'Simulated clock; not live connector heartbeat',
    });
  }

  return metrics;
}
