import { describe, it, expect, beforeAll } from 'vitest';
import {
  reconcileOrders,
  splitAuthoritativeAndSheetOrders,
} from '../../../src/features/digital-business-hub/reconcileOrders.ts';
import { loadSyntheticHubFromCsv } from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';
import type { HubSyntheticBundle } from '../../../src/features/digital-business-hub/types.ts';

describe('Order reconciliation', () => {
  let bundle: HubSyntheticBundle;

  beforeAll(async () => {
    bundle = await loadSyntheticHubFromCsv();
  });

  it('detects duplicate sheet imports and refund mismatch for SHOP-2025-11008', () => {
    const { authoritative, sheetImports } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const result = reconcileOrders({
      authoritativeOrders: authoritative,
      sheetImportedOrders: sheetImports,
      fulfillments: bundle.fulfillments,
    });

    expect(result.duplicate_store_order_ids).toContain('SHOP-2025-11008');
    expect(
      result.findings.some(
        (f) => f.exception_type === 'refund_mismatch' && f.store_order_id === 'SHOP-2025-11008'
      )
    ).toBe(true);
  });

  it('flags completed HEL-ORD-012 fulfillment gap', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const result = reconcileOrders({
      authoritativeOrders: authoritative,
      sheetImportedOrders: [],
      fulfillments: bundle.fulfillments,
    });
    expect(result.missing_fulfillment_order_ids).toContain('HEL-ORD-012');
  });
});