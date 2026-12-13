import { projectStockBaseMicro } from '../domain/inventoryMath';
import type { FoodOpsState } from '../domain/types';

export type MetricValue = {
  key: string;
  label: string;
  value: number | null;
  unit: string;
  definition: string;
  denominator: string;
  limitation: string;
  /** Explicit classification when the metric cannot be computed honestly. */
  availability: 'available' | 'unavailable' | 'proxy';
};

function pct(numerator: number, denominator: number): number | null {
  if (denominator <= 0) return null;
  return numerator / denominator;
}

/**
 * F12 metrics from synthetic records.
 * Never returns 0 when the metric is undefined.
 * Never aggregates incompatible physical units into a single quantity total.
 */
export function computeFoodOpsAnalytics(state: FoodOpsState): MetricValue[] {
  const metrics: MetricValue[] = [];

  const postedCounts = state.counts.filter((c) => c.status === 'approved_posted');
  if (postedCounts.length === 0) {
    metrics.push({
      key: 'inventory_accuracy',
      label: 'Inventory accuracy',
      value: null,
      unit: 'ratio',
      definition: '1 − Σ|counted−expected| / Σ|expected| on posted count lines (same base micro-units)',
      denominator: 'Σ|expected| on posted counts',
      limitation: 'Undefined until at least one count is approved and posted',
      availability: 'unavailable',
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
      availability: 'available',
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
    label: 'Stockout rate (SKU point-in-time)',
    value: skus.length ? stockoutSkus.length / skus.length : null,
    unit: 'ratio',
    definition: 'Active SKUs with ≤0 physical balance across locations / active SKUs',
    denominator: 'Count of active products',
    limitation:
      'Proxy: not a service-period stockout rate; does not measure guest-facing shortage events',
    availability: skus.length ? 'proxy' : 'unavailable',
  });

  // Waste value (currency) is aggregable; mixed base-unit quantities are not.
  const wasteWithCost = state.wasteEvents.filter((w) => w.costMinor !== undefined);
  metrics.push({
    key: 'waste_quantity',
    label: 'Waste quantity (mixed units)',
    value: null,
    unit: 'n/a',
    definition:
      'Not reported as a single total — waste events use product-specific base units that must not be summed across SKUs',
    denominator: 'Per-product waste events only',
    limitation:
      state.wasteEvents.length === 0
        ? 'No waste events; see waste_value for currency totals when costMinor is present'
        : `Reference has ${state.wasteEvents.length} waste event(s); inspect F07 per product — no cross-SKU quantity total`,
    availability: 'unavailable',
  });

  metrics.push({
    key: 'waste_value',
    label: 'Waste value',
    value:
      wasteWithCost.length > 0
        ? wasteWithCost.reduce((s, w) => s + (w.costMinor ?? 0), 0)
        : state.wasteEvents.length === 0
          ? 0
          : null,
    unit: 'minor currency',
    definition: 'Sum of costMinor on waste events that carry cost attribution',
    denominator: 'Waste events with costMinor',
    limitation:
      wasteWithCost.length === 0 && state.wasteEvents.length > 0
        ? 'Waste exists without cost fields — value unavailable'
        : 'Currency-only total; does not imply quantity accuracy',
    availability:
      wasteWithCost.length > 0 || state.wasteEvents.length === 0 ? 'available' : 'unavailable',
  });

  const mapped = state.posItems.filter((item) =>
    state.posMappings.some((m) => m.posItemId === item.id)
  );
  metrics.push({
    key: 'pos_mapping_coverage',
    label: 'POS mapping coverage',
    value: state.posItems.length ? mapped.length / state.posItems.length : null,
    unit: 'ratio',
    definition: 'POS items with ≥1 recipe mapping / POS items',
    denominator: 'POS item count',
    limitation: 'Catalog coverage only — not effective-dated coverage for every sale day',
    availability: state.posItems.length ? 'available' : 'unavailable',
  });

  const pricedInvoices = state.invoices.filter((i) => i.matchResult !== 'duplicate');
  const varianceInvoices = pricedInvoices.filter((i) =>
    ['quantity_mismatch', 'price_mismatch', 'tax_mismatch', 'currency_mismatch'].includes(
      i.matchResult
    )
  );
  metrics.push({
    key: 'supplier_variance',
    label: 'Supplier document variance rate',
    value: pricedInvoices.length ? varianceInvoices.length / pricedInvoices.length : null,
    unit: 'ratio',
    definition:
      'Invoices with qty/price/tax/currency mismatch / non-duplicate invoices (document-level)',
    denominator: 'Non-duplicate invoices',
    limitation: 'Undefined when no invoices staged; not a supplier performance KPI',
    availability: pricedInvoices.length ? 'available' : 'unavailable',
  });

  /**
   * Breakfast cost / served cover requires:
   * - served-cover records (not forecast projections), and
   * - complete breakfast COGS attribution (not egg waste alone).
   * Reference currently has forecast aggregates only → metric unavailable.
   */
  const hasServedCoverRecords = state.integrationEvents.some(
    (e) => e.eventType === 'breakfast_served_covers' && e.state === 'applied'
  );
  metrics.push({
    key: 'breakfast_cost_per_cover',
    label: 'Breakfast cost per served cover',
    value: null,
    unit: 'minor / served cover',
    definition:
      'Σ attributed breakfast ingredient COGS for service date / served covers (adult-equivalent)',
    denominator: 'Served-cover records for the service date',
    limitation: hasServedCoverRecords
      ? 'Served-cover events present but full breakfast COGS attribution is not implemented in reference — unavailable'
      : 'Forecast covers ≠ served covers; egg waste ≠ breakfast COGS. Metric classified unavailable until served-cover + COGS records exist',
    availability: 'unavailable',
  });

  const closed = state.exceptions.filter((e) => e.state === 'CLOSED');
  const withDue = state.exceptions.filter((e) => e.dueAtUtc);
  metrics.push({
    key: 'exception_closure_ratio',
    label: 'Exception closure ratio (proxy)',
    value: withDue.length ? closed.length / withDue.length : null,
    unit: 'ratio',
    definition: 'CLOSED exceptions / exceptions with dueAtUtc (count ratio — not timed SLA)',
    denominator: 'Exceptions with dueAtUtc',
    limitation:
      'Proxy only: does not measure hours-to-close or contractual SLA; label must not imply timed SLA',
    availability: withDue.length ? 'proxy' : 'unavailable',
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
    definition: 'Currently REOPENED / (RESOLVED + CLOSED + REOPENED)',
    denominator: 'Exceptions that reached resolution lifecycle',
    limitation: 'Point-in-time reopen share; undefined when none resolved',
    availability: resolvedOrClosed ? 'available' : 'unavailable',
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
      availability: 'unavailable',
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
      limitation: 'Simulated clock; not a live connector heartbeat',
      availability: 'proxy',
    });
  }

  return metrics;
}
