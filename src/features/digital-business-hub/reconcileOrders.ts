import type {
  HubFulfillment,
  HubOrder,
  ReconciliationExceptionType,
} from './types.ts';

export interface ReconcileOrdersInput {
  /** Authoritative e-commerce export (system of record). */
  authoritativeOrders: HubOrder[];
  /** Rows upserted from Google Sheets manual/legacy imports. */
  sheetImportedOrders: HubOrder[];
  fulfillments: HubFulfillment[];
  fulfillmentRequiredStatuses?: HubOrder['order_status'][];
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
  missing_fulfillment_order_ids: string[];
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

export function reconcileOrders(input: ReconcileOrdersInput): ReconcileOrdersResult {
  const {
    authoritativeOrders,
    sheetImportedOrders,
    fulfillments,
    fulfillmentRequiredStatuses = ['completed'],
  } = input;

  const findings: ReconcileFinding[] = [];
  const duplicate_store_order_ids: string[] = [];
  const fulfillmentByOrder = new Set(fulfillments.map((f) => f.order_id));

  const sheetByStore = indexByStoreId(sheetImportedOrders);
  const authByStore = indexByStoreId(authoritativeOrders);

  for (const [storeId, rows] of sheetByStore) {
    if (rows.length > 1) {
      duplicate_store_order_ids.push(storeId);
      findings.push({
        exception_type: 'duplicate_order',
        severity: 'high',
        store_order_id: storeId,
        expected_value: 'single sheet row per store_order_id',
        actual_value: `${rows.length} rows (${rows.map((r) => r.record_id).join(', ')})`,
      });
    }
  }

  for (const [storeId, sheetRows] of sheetByStore) {
    const authRows = authByStore.get(storeId);
    if (!authRows?.length) {
      findings.push({
        exception_type: 'missing_order',
        severity: 'high',
        store_order_id: storeId,
        expected_value: 'authoritative order present',
        actual_value: 'missing in SoR export',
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

  const missing_fulfillment_order_ids: string[] = [];
  for (const order of authoritativeOrders) {
    if (order.is_deleted) continue;
    if (!fulfillmentRequiredStatuses.includes(order.order_status)) continue;
    const hasFulfillment = fulfillmentByOrder.has(order.record_id);
    const isUnfulfilledOnly =
      fulfillments.find((f) => f.order_id === order.record_id)?.fulfillment_status ===
      'unfulfilled';
    if (!hasFulfillment || isUnfulfilledOnly) {
      missing_fulfillment_order_ids.push(order.record_id);
      findings.push({
        exception_type: 'fulfillment_gap',
        severity: 'high',
        store_order_id: order.store_order_id,
        expected_value: 'shipped or delivered fulfillment row',
        actual_value: hasFulfillment ? 'unfulfilled placeholder' : 'no fulfillment row',
      });
    }
  }

  return { findings, duplicate_store_order_ids, missing_fulfillment_order_ids };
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