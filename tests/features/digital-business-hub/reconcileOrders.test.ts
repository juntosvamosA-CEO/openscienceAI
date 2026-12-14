import { describe, it, expect, beforeAll } from 'vitest';
import {
  reconcileOrders,
  splitAuthoritativeAndSheetOrders,
} from '../../../src/features/digital-business-hub/reconcileOrders.ts';
import { loadSyntheticHubFromCsv } from '../../../src/features/digital-business-hub/fixtures/loadSynthetic.ts';
import type { HubOrder, HubSyntheticBundle } from '../../../src/features/digital-business-hub/types.ts';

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
      sheetImportComplete: false,
    });
    expect(result.missing_fulfillment_order_ids).toContain('HEL-ORD-012');
  });

  it('detects duplicate authoritative store_order_id', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const base = authoritative[0];
    const dup: HubOrder = { ...base, record_id: 'HEL-ORD-AUTH-DUP' };
    const result = reconcileOrders({
      authoritativeOrders: [...authoritative, dup],
      sheetImportedOrders: [],
      fulfillments: bundle.fulfillments,
      sheetImportComplete: false,
    });
    expect(result.duplicate_authoritative_store_order_ids).toContain(base.store_order_id);
  });

  it('classifies sheet gaps as incomplete_import when import is not complete', () => {
    const { authoritative } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const result = reconcileOrders({
      authoritativeOrders: authoritative,
      sheetImportedOrders: [],
      fulfillments: bundle.fulfillments,
      sheetImportComplete: false,
    });
    expect(result.incomplete_import_store_order_ids.length).toBeGreaterThan(0);
    expect(result.missing_from_sheet).toHaveLength(0);
    expect(result.findings.every((f) => f.exception_type !== 'missing_order' || f.actual_value.includes('sheet'))).toBe(
      true
    );
  });

  it('detects orders missing from either source when import is complete', () => {
    const { authoritative, sheetImports } = splitAuthoritativeAndSheetOrders(bundle.orders);
    const result = reconcileOrders({
      authoritativeOrders: authoritative.slice(0, 3),
      sheetImportedOrders: sheetImports,
      fulfillments: bundle.fulfillments,
      sheetImportComplete: true,
    });
    expect(result.missing_from_authoritative).toContain('SHOP-2025-11008');
    expect(result.missing_from_sheet.length).toBeGreaterThan(0);
  });
});
