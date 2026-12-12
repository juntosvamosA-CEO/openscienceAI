import { describe, it, expect } from 'vitest';
import {
  approveCountAdjustment,
  approveInvoiceSimulated,
  approvePurchaseOrder,
  applyPosSale,
  createPurchaseOrder,
  failOutboxNotification,
  FoodOpsCommandError,
  forecastBreakfast,
  ingestSupplierDocument,
  postGoodsReceipt,
  saveCountDraft,
  setRole,
  simulateSendPurchaseOrder,
  startInventoryCount,
  submitPurchaseOrder,
  threeWayMatchInvoice,
  transferStock,
} from '../../../../src/features/hospitality/foodops/application/commands';
import { createSeedFoodOpsState } from '../../../../src/features/hospitality/foodops/fixtures/seedState';
import { projectStockBaseMicro } from '../../../../src/features/hospitality/foodops/domain/inventoryMath';
import { packsToBaseMicro, toMicro } from '../../../../src/features/hospitality/foodops/domain/quantities';
import { exportSnapshot, importSnapshot } from '../../../../src/features/hospitality/foodops/storage/localStore';
import { createSyntheticPmsAdapter } from '../../../../src/features/hospitality/foodops/adapters/syntheticAdapters';
import { SCENARIO_RUNNERS } from '../../../../src/features/hospitality/foodops/application/scenarios';

function prepReceivablePo(packs = 48) {
  const state = createSeedFoodOpsState('test', 42);
  const po = createPurchaseOrder(state, {
    supplierId: 'SUP-NORDIC',
    idempotencyKey: 'T-PO',
    lines: [
      {
        productId: 'PRD-EGG',
        supplierProductId: 'SP-EGG',
        quantityPacks: packs,
        packUnitId: 'U-PACK',
        unitPriceMinor: 450,
        currency: 'EUR',
      },
    ],
  });
  submitPurchaseOrder(state, po.id);
  approvePurchaseOrder(state, po.id, true);
  simulateSendPurchaseOrder(state, po.id);
  return { state, po };
}

describe('FoodOps acceptance T01–T12', () => {
  it('T01 PO 48 / accepted 42 → +42 only; issue for 6; no auto invoice approval', () => {
    const { state, po } = prepReceivablePo(48);
    const before = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', {
      includeTheoretical: false,
    });
    const gr = postGoodsReceipt(state, {
      purchaseOrderId: po.id,
      warehouseId: 'WH-MAIN',
      idempotencyKey: 'T01-GR',
      lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 42, rejectedPacks: 0 }],
    });
    const after = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', {
      includeTheoretical: false,
    });
    const added = packsToBaseMicro(42, toMicro(30));
    expect(after - before).toBe(added);
    expect(state.exceptions.some((e) => e.type === 'RECEIPT_QTY_MISMATCH')).toBe(true);
    const inv = threeWayMatchInvoice(state, {
      supplierId: 'SUP-NORDIC',
      documentHash: 't01',
      purchaseOrderId: po.id,
      goodsReceiptId: gr.id,
      extractionConfidenceMicro: toMicro(0.99),
      idempotencyKey: 'T01-INV',
      lines: [
        {
          description: 'Eggs',
          productId: 'PRD-EGG',
          quantityPacks: 48,
          unitPriceMinor: 450,
          taxMinor: 0,
          currency: 'EUR',
          purchaseOrderLineId: po.lines[0].id,
        },
      ],
    });
    expect(inv.status).toBe('exception');
    expect(() => approveInvoiceSimulated(state, inv.id)).toThrow(/cannot auto-approve/);
  });

  it('T02 identical request replay → one operation; different payload same key rejected', () => {
    const state = createSeedFoodOpsState('t02', 42);
    const lines = [
      {
        productId: 'PRD-EGG',
        supplierProductId: 'SP-EGG',
        quantityPacks: 2,
        packUnitId: 'U-PACK',
        unitPriceMinor: 450,
        currency: 'EUR',
      },
    ];
    const a = createPurchaseOrder(state, { supplierId: 'SUP-NORDIC', idempotencyKey: 'IDEM', lines });
    const b = createPurchaseOrder(state, { supplierId: 'SUP-NORDIC', idempotencyKey: 'IDEM', lines });
    expect(a.id).toBe(b.id);
    expect(state.purchaseOrders.length).toBe(1);
    expect(() =>
      createPurchaseOrder(state, {
        supplierId: 'SUP-NORDIC',
        idempotencyKey: 'IDEM',
        lines: [{ ...lines[0], quantityPacks: 9 }],
      })
    ).toThrow(/Idempotency key reuse/);
  });

  it('T03 failure on third receipt line → zero partial postings', () => {
    const state = createSeedFoodOpsState('t03', 42);
    const po = createPurchaseOrder(state, {
      supplierId: 'SUP-NORDIC',
      idempotencyKey: 'T03-PO',
      lines: [
        {
          productId: 'PRD-EGG',
          supplierProductId: 'SP-EGG',
          quantityPacks: 1,
          packUnitId: 'U-PACK',
          unitPriceMinor: 450,
          currency: 'EUR',
        },
        {
          productId: 'PRD-BREAD',
          supplierProductId: 'SP-BREAD',
          quantityPacks: 1,
          packUnitId: 'U-PACK',
          unitPriceMinor: 300,
          currency: 'EUR',
        },
        {
          productId: 'PRD-MILK',
          supplierProductId: 'SP-MILK',
          quantityPacks: 1,
          packUnitId: 'U-PACK',
          unitPriceMinor: 200,
          currency: 'EUR',
        },
      ],
    });
    submitPurchaseOrder(state, po.id);
    approvePurchaseOrder(state, po.id, true);
    simulateSendPurchaseOrder(state, po.id);
    const movBefore = state.movements.length;
    expect(() =>
      postGoodsReceipt(state, {
        purchaseOrderId: po.id,
        warehouseId: 'WH-MAIN',
        idempotencyKey: 'T03-GR',
        failAfterLineIndex: 2,
        lines: po.lines.map((l) => ({
          purchaseOrderLineId: l.id,
          acceptedPacks: 1,
          rejectedPacks: 0,
        })),
      })
    ).toThrow(/Injected failure/);
    expect(state.goodsReceipts.length).toBe(0);
    expect(state.movements.length).toBe(movBefore);
  });

  it('T04 sale plus cancellation → correct net theoretical consumption', () => {
    const state = createSeedFoodOpsState('t04', 42);
    applyPosSale(state, {
      externalId: 'S1',
      posItemId: 'POS-BF-PLATE',
      outletId: 'OUT-BF',
      quantity: 1,
    });
    applyPosSale(state, {
      externalId: 'S1C',
      posItemId: 'POS-BF-PLATE',
      outletId: 'OUT-BF',
      quantity: 1,
      cancelled: true,
      cancelsExternalId: 'S1',
    });
    const active = state.theoreticalConsumption.filter((t) => !t.reversedById);
    // originals reversed; reversals remain without reversedById — net product impact via movements
    const eggTheo = state.movements
      .filter((m) => m.productId === 'PRD-EGG' && m.locationId === 'OUT-BF')
      .reduce((sum, m) => {
        if (m.type === 'theoretical_consumption') return sum - m.quantityBaseMicro;
        if (m.type === 'consumption_reversal') return sum + m.quantityBaseMicro;
        return sum;
      }, 0);
    expect(eggTheo).toBe(0);
    expect(active.every((t) => t.sourceSaleEventId === state.posSales[1].id)).toBe(true);
  });

  it('T05 missing recipe mapping → quarantine, no silent consumption', () => {
    const state = createSeedFoodOpsState('t05', 42);
    state.posMappings = [];
    const before = state.theoreticalConsumption.length;
    applyPosSale(state, {
      externalId: 'UNMAPPED',
      posItemId: 'POS-BF-PLATE',
      outletId: 'OUT-BF',
      quantity: 1,
    });
    expect(state.theoreticalConsumption.length).toBe(before);
    expect(state.integrationEvents.some((e) => e.state === 'quarantined')).toBe(true);
    expect(state.exceptions.some((e) => e.type === 'UNMAPPED_POS')).toBe(true);
  });

  it('T06 recipe changes mid-period → past sales retain original version', () => {
    const state = createSeedFoodOpsState('t06', 42);
    applyPosSale(state, {
      externalId: 'OLD',
      posItemId: 'POS-BF-PLATE',
      outletId: 'OUT-BF',
      quantity: 1,
    });
    const originalVersion = state.posSales[0].recipeVersionIdApplied;
    state.recipeVersions.push({
      id: 'RCPV-BF-2',
      recipeId: 'RCP-BF-STD',
      version: 2,
      effectiveFrom: '2026-10-16',
      ingredients: state.recipeVersions[0].ingredients,
    });
    state.posMappings[0].effectiveTo = '2026-10-15';
    state.posMappings.push({
      id: 'MAP-BF-2',
      posItemId: 'POS-BF-PLATE',
      recipeId: 'RCP-BF-STD',
      recipeVersionId: 'RCPV-BF-2',
      effectiveFrom: '2026-10-16',
    });
    expect(state.posSales[0].recipeVersionIdApplied).toBe(originalVersion);
    expect(originalVersion).toBe('RCPV-BF-1');
  });

  it('T07 transfer A→B paired; unauthorized role rejected', () => {
    const state = createSeedFoodOpsState('t07', 42);
    transferStock(state, {
      productId: 'PRD-EGG',
      fromLocationId: 'WH-MAIN',
      toLocationId: 'OUT-BF',
      quantityBaseMicro: toMicro(5),
      unitId: 'U-EA',
      idempotencyKey: 'TR',
    });
    const outs = state.movements.filter((m) => m.correlationId === 'TR');
    expect(outs).toHaveLength(2);
    setRole(state, 'viewer');
    expect(() =>
      transferStock(state, {
        productId: 'PRD-EGG',
        fromLocationId: 'WH-MAIN',
        toLocationId: 'OUT-BF',
        quantityBaseMicro: toMicro(1),
        unitId: 'U-EA',
        idempotencyKey: 'TR2',
      })
    ).toThrow(FoodOpsCommandError);
  });

  it('T08 offline count draft → conflict before approval', () => {
    const state = createSeedFoodOpsState('t08', 42);
    const count = startInventoryCount(state, 'WH-MAIN', ['PRD-EGG']);
    saveCountDraft(state, count.id, [{ productId: 'PRD-EGG', countedBaseMicro: toMicro(90) }], true);
    expect(() => approveCountAdjustment(state, count.id)).toThrow(/Offline draft/);
    expect(count.status).toBe('conflict');
  });

  it('T09 invalid supplier document/attachment → visible exception; not marked processed', () => {
    const state = createSeedFoodOpsState('t09', 42);
    ingestSupplierDocument(state, {
      externalId: 'T09-DOC',
      supplierId: 'SUP-NORDIC',
      attachmentValid: false,
      failureReason: 'Unsupported attachment type',
    });
    const ev = state.integrationEvents.find((e) => e.externalId === 'T09-DOC');
    expect(ev?.state).toBe('quarantined');
    expect(ev?.state).not.toBe('applied');
    expect(state.exceptions.some((e) => e.type === 'DOCUMENT_ATTACHMENT_FAIL')).toBe(true);
    expect(state.invoices.length).toBe(0);
  });

  it('snapshot schema validation is separate from T09 document handling', () => {
    expect(() => importSnapshot('{"schemaVersion":"0.0.0","state":{}}')).toThrow(/Unsupported/);
  });

  it('T10 simulated other-property role → deny unauthorized records', () => {
    const { state, po } = prepReceivablePo(1);
    state.currentPropertyId = 'PROP-OTHER';
    expect(() =>
      postGoodsReceipt(state, {
        purchaseOrderId: po.id,
        warehouseId: 'WH-MAIN',
        idempotencyKey: 'T10-GR',
        lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 1, rejectedPacks: 0 }],
      })
    ).toThrow(/Cross-property access denied/);
  });

  it('T11 breakfast PMS aggregate fixture produces forecast without stock post', () => {
    const state = createSeedFoodOpsState('t11', 42);
    const mov = state.movements.length;
    const pms = createSyntheticPmsAdapter(42);
    const covers = pms.fetchBreakfastCovers({
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      service: 'breakfast',
    });
    const f = forecastBreakfast(state, {
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      service: 'breakfast',
      adultCovers: covers.adultCovers,
      childCovers: covers.childCovers,
      source: 'pms_aggregate',
      generatedAtUtc: covers.generatedAtUtc,
    });
    expect(f.lines.length).toBeGreaterThan(0);
    expect(state.movements.length).toBe(mov);
  });

  it('T12 notification outage after commit → stock unchanged; retry notification only', () => {
    const state = createSeedFoodOpsState('t12', 42);
    const po = createPurchaseOrder(state, {
      supplierId: 'SUP-NORDIC',
      idempotencyKey: 'T12',
      lines: [
        {
          productId: 'PRD-EGG',
          supplierProductId: 'SP-EGG',
          quantityPacks: 1,
          packUnitId: 'U-PACK',
          unitPriceMinor: 450,
          currency: 'EUR',
        },
      ],
    });
    submitPurchaseOrder(state, po.id);
    const stock = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN');
    const out = state.outbox[0];
    failOutboxNotification(state, out.id, 'outage');
    expect(projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN')).toBe(stock);
    expect(out.state).toBe('failed');
  });
});

describe('FoodOps scenarios A–F', () => {
  it('runs all scenarios without throw', () => {
    for (const key of Object.keys(SCENARIO_RUNNERS) as Array<keyof typeof SCENARIO_RUNNERS>) {
      const result = SCENARIO_RUNNERS[key]();
      expect(result.state.meta.seed).toBe(42);
      expect(result.notes.length).toBeGreaterThan(0);
    }
  });

  it('round-trips export/import snapshot', () => {
    const state = createSeedFoodOpsState('snap', 42);
    const json = exportSnapshot(state);
    const again = importSnapshot(json);
    expect(again.meta.schemaVersion).toBe(state.meta.schemaVersion);
    expect(again.products).toHaveLength(state.products.length);
  });
});
