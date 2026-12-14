import type {
  HubFulfillment,
  HubOrder,
  ReconciliationExceptionType,
} from './types.ts';

const ELIGIBLE_SHIPMENT_STATES = new Set(['shipped', 'delivered', 'partial']);
const PLACEHOLDER_STATES = new Set(['unfulfilled', 'cancelled']);

export interface ReconcileOrdersInput {
  /** Authoritative e-commerce export (system of record). */
  authoritativeOrders: HubOrder[];
  /** Rows upserted from Google Sheets manual/legacy imports. */
  sheetImportedOrders: HubOrder[];
  fulfillments: HubFulfillment[];
  fulfillmentRequiredStatuses?: HubOrder['order_status'][];
  /**
   * When sheet import is known incomplete (pagination truncated, CSV partial),
   * missing sheet rows are classified as incomplete_import rather than missing_order.
   */
  sheetImportComplete?: boolean;
}

export interface ReconcileFinding {
  exception_type: ReconciliationExceptionType;
  severity: 'low' | 'medium' | 'high';
  store_order_id: string;
  expected_value: string;
  actual_value: string;
}

export interface ReconcileOrdersResult {
  findings: ReconcileFinding[];
  duplicate_store_order_ids: string[];
  duplicate_authoritative_store_order_ids: string[];
  missing_from_authoritative: string[];
  missing_from_sheet: string[];
  missing_fulfillment_order_ids: string[];
  incomplete_import_store_order_ids: string[];
}

function indexByStoreId(orders: HubOrder[]): Map<string, HubOrder[]> {
  const map = new Map<string, HubOrder[]>();
  for (const o of orders.filter((x) => !x.is_deleted)) {
    const list = map.get(o.store_order_id) ?? [];
    list.push(o);
    map.set(o.store_order_id, list);
  }
  return map;
}

function pushDuplicateFindings(
  byStore: Map<string, HubOrder[]>,
  sourceLabel: string,
  findings: ReconcileFinding[],
  duplicateIds: string[]
): void {
  for (const [storeId, rows] of byStore) {
    if (rows.length <= 1) continue;
    duplicateIds.push(storeId);
    findings.push({
      exception_type: 'duplicate_order',
      severity: 'high',
      store_order_id: storeId,
      expected_value: `single ${sourceLabel} row per store_order_id`,
      actual_value: `${rows.length} rows (${rows.map((r) => r.record_id).join(', ')})`,
    });
  }
}

function hasEligibleShipment(fulfillments: HubFulfillment[], orderId: string): boolean {
  const rows = fulfillments.filter((f) => f.order_id === orderId);
  if (!rows.length) return false;
  return rows.some((f) => ELIGIBLE_SHIPMENT_STATES.has(f.fulfillment_status));
}

function describeFulfillment(fulfillments: HubFulfillment[], orderId: string): string {
  const rows = fulfillments.filter((f) => f.order_id === orderId);
  if (!rows.length) return 'no fulfillment row';
  const statuses = rows.map((f) => f.fulfillment_status).join(', ');
  if (rows.every((f) => PLACEHOLDER_STATES.has(f.fulfillment_status))) {
    return `placeholder only (${statuses})`;
  }
  return statuses;
}

export function reconcileOrders(input: ReconcileOrdersInput): ReconcileOrdersResult {
  const {
    authoritativeOrders,
    sheetImportedOrders,
    fulfillments,
    fulfillmentRequiredStatuses = ['completed'],
    sheetImportComplete = true,
  } = input;

  const findings: ReconcileFinding[] = [];
  const duplicate_store_order_ids: string[] = [];
  const duplicate_authoritative_store_order_ids: string[] = [];
  const missing_from_authoritative: string[] = [];
  const missing_from_sheet: string[] = [];
  const incomplete_import_store_order_ids: string[] = [];
  const missing_fulfillment_order_ids: string[] = [];

  const sheetByStore = indexByStoreId(sheetImportedOrders);
  const authByStore = indexByStoreId(authoritativeOrders);

  pushDuplicateFindings(sheetByStore, 'sheet', findings, duplicate_store_order_ids);
  pushDuplicateFindings(
    authByStore,
    'authoritative',
    findings,
    duplicate_authoritative_store_order_ids
  );

  for (const [storeId, sheetRows] of sheetByStore) {
    const authRows = authByStore.get(storeId);
    if (!authRows?.length) {
      missing_from_authoritative.push(storeId);
      findings.push({
        exception_type: 'missing_order',
        severity: 'high',
        store_order_id: storeId,
        expected_value: 'authoritative order present',
        actual_value: 'present in sheet import only',
      });
      continue;
    }
    const auth = authRows[0];
    for (const sheet of sheetRows) {
      if (sheet.net_revenue_cents !== auth.net_revenue_cents) {
        findings.push({
          exception_type: 'amount_mismatch',
          severity: 'medium',
          store_order_id: storeId,
          expected_value: `net_revenue_cents=${auth.net_revenue_cents}`,
          actual_value: `net_revenue_cents=${sheet.net_revenue_cents}`,
        });
      }
      if (sheet.refund_cents !== auth.refund_cents) {
        findings.push({
          exception_type: 'refund_mismatch',
          severity: 'medium',
          store_order_id: storeId,
          expected_value: `refund_cents=${auth.refund_cents}`,
          actual_value: `refund_cents=${sheet.refund_cents}`,
        });
      }
    }
  }

  for (const [storeId] of authByStore) {
    if (sheetByStore.has(storeId)) continue;
    if (!sheetImportComplete) {
      incomplete_import_store_order_ids.push(storeId);
      findings.push({
        exception_type: 'incomplete_import',
        severity: 'medium',
        store_order_id: storeId,
        expected_value: 'sheet import may still be loading',
        actual_value: 'authoritative present; sheet row absent (import incomplete)',
      });
      continue;
    }
    missing_from_sheet.push(storeId);
    findings.push({
      exception_type: 'missing_order',
      severity: 'medium',
      store_order_id: storeId,
      expected_value: 'sheet import row present',
      actual_value: 'present in authoritative export only',
    });
  }

  for (const order of authoritativeOrders) {
    if (order.is_deleted) continue;
    if (!fulfillmentRequiredStatuses.includes(order.order_status)) continue;
    if (hasEligibleShipment(fulfillments, order.record_id)) continue;
    missing_fulfillment_order_ids.push(order.record_id);
    findings.push({
      exception_type: 'fulfillment_gap',
      severity: 'high',
      store_order_id: order.store_order_id,
      expected_value: 'shipped, delivered, or partial fulfillment',
      actual_value: describeFulfillment(fulfillments, order.record_id),
    });
  }

  return {
    findings,
    duplicate_store_order_ids,
    duplicate_authoritative_store_order_ids,
    missing_from_authoritative,
    missing_from_sheet,
    missing_fulfillment_order_ids,
    incomplete_import_store_order_ids,
  };
}

/** Split fixture orders into authoritative SoR rows vs deliberate sheet-import anomalies. */
export function splitAuthoritativeAndSheetOrders(allOrders: HubOrder[]): {
  authoritative: HubOrder[];
  sheetImports: HubOrder[];
} {
  const sheetImports = allOrders.filter(
    (o) => o.record_id === 'HEL-ORD-017' || o.record_id === 'HEL-ORD-018'
  );
  const authoritative = allOrders.filter(
    (o) => o.record_id !== 'HEL-ORD-017' && o.record_id !== 'HEL-ORD-018'
  );
  return { authoritative, sheetImports };
}
