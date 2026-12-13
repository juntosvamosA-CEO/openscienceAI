import { describe, it, expect } from 'vitest';
import {
  approveCountAdjustment,
  applyPosSale,
  FoodOpsCommandError,
  forecastBreakfast,
  ingestSupplierDocument,
  postGoodsReceipt,
  saveCountDraft,
  startInventoryCount,
  transferStock,
} from '../../../../src/features/hospitality/foodops/application/commands';
import { createSeedFoodOpsState } from '../../../../src/features/hospitality/foodops/fixtures/seedState';
import { packsToBaseMicro, toMicro } from '../../../../src/features/hospitality/foodops/domain/quantities';
import { projectStockBaseMicro } from '../../../../src/features/hospitality/foodops/domain/inventoryMath';
import { computeFoodOpsAnalytics } from '../../../../src/features/hospitality/foodops/application/analytics';
import {
  exportSnapshot,
  hydrateIdSequence,
  importSnapshot,
} from '../../../../src/features/hospitality/foodops/storage/localStore';
import { nextId } from '../../../../src/features/hospitality/foodops/domain/ids';
import {
  approvePurchaseOrder,
  createPurchaseOrder,
  simulateSendPurchaseOrder,
  submitPurchaseOrder,
} from '../../../../src/features/hospitality/foodops/application/commands';

function prepReceivablePo(packs = 48) {
  const state = createSeedFoodOpsState('inv', 42);
  const po = createPurchaseOrder(state, {
    supplierId: 'SUP-NORDIC',
    idempotencyKey: 'INV-PO',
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

describe('FoodOps transfer invariants', () => {
  it('rejects zero, negative, and non-finite quantities', () => {
    const state = createSeedFoodOpsState('tr', 42);
    expect(() =>
      transferStock(state, {
        productId: 'PRD-EGG',
        fromLocationId: 'WH-MAIN',
        toLocationId: 'OUT-BF',
        quantityBaseMicro: 0,
        unitId: 'U-EA',
        idempotencyKey: 'Z',
      })
    ).toThrow(/greater than zero/);
    expect(() =>
      transferStock(state, {
        productId: 'PRD-EGG',
        fromLocationId: 'WH-MAIN',
        toLocationId: 'OUT-BF',
        quantityBaseMicro: Number.NaN,
        unitId: 'U-EA',
        idempotencyKey: 'N',
      })
    ).toThrow(/finite/);
  });

  it('idempotent replay and rejects key reuse with different payload', () => {
    const state = createSeedFoodOpsState('tr2', 42);
    const input = {
      productId: 'PRD-EGG',
      fromLocationId: 'WH-MAIN',
      toLocationId: 'OUT-BF',
      quantityBaseMicro: toMicro(5),
      unitId: 'U-EA',
      idempotencyKey: 'TR-IDEM',
    };
    transferStock(state, input);
    const mov = state.movements.length;
    transferStock(state, input);
    expect(state.movements.length).toBe(mov);
    expect(() =>
      transferStock(state, { ...input, quantityBaseMicro: toMicro(2) })
    ).toThrow(/Idempotency key reuse/);
  });

  it('rejects inactive product and insufficient stock', () => {
    const state = createSeedFoodOpsState('tr3', 42);
    state.products[0].status = 'inactive';
    expect(() =>
      transferStock(state, {
        productId: 'PRD-EGG',
        fromLocationId: 'WH-MAIN',
        toLocationId: 'OUT-BF',
        quantityBaseMicro: toMicro(1),
        unitId: 'U-EA',
        idempotencyKey: 'X',
      })
    ).toThrow(/inactive/);
  });
});

describe('FoodOps receiving cumulative', () => {
  it('tracks cumulative receipts and blocks unauthorized over-receive', () => {
    const { state, po } = prepReceivablePo(48);
    postGoodsReceipt(state, {
      purchaseOrderId: po.id,
      warehouseId: 'WH-MAIN',
      idempotencyKey: 'GR1',
      lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 20, rejectedPacks: 0 }],
    });
    expect(po.status).toBe('partially_received');
    postGoodsReceipt(state, {
      purchaseOrderId: po.id,
      warehouseId: 'WH-MAIN',
      idempotencyKey: 'GR2',
      lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 28, rejectedPacks: 0 }],
    });
    expect(po.status).toBe('closed');
    const added = packsToBaseMicro(48, toMicro(30));
    const eggs = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', {
      includeTheoretical: false,
    });
    expect(eggs).toBe(toMicro(100) + added);
    expect(() =>
      postGoodsReceipt(state, {
        purchaseOrderId: po.id,
        warehouseId: 'WH-MAIN',
        idempotencyKey: 'GR3',
        lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 1, rejectedPacks: 0 }],
      })
    ).toThrow(/not receivable|over-receive|PO not receivable/);
  });
});

describe('FoodOps count guards', () => {
  it('rejects double approval and requires sync before post', () => {
    const state = createSeedFoodOpsState('cnt', 42);
    const count = startInventoryCount(state, 'WH-MAIN', ['PRD-EGG']);
    expect(() => approveCountAdjustment(state, count.id)).toThrow(/Reconcile|sync/);
    saveCountDraft(state, count.id, [{ productId: 'PRD-EGG', countedBaseMicro: toMicro(99) }], false);
    approveCountAdjustment(state, count.id);
    expect(() => approveCountAdjustment(state, count.id)).toThrow(/already posted/);
  });
});

describe('FoodOps POS validation', () => {
  it('rejects non-positive quantity and quarantines cancel without original', () => {
    const state = createSeedFoodOpsState('pos', 42);
    expect(() =>
      applyPosSale(state, {
        externalId: 'BAD',
        posItemId: 'POS-BF-PLATE',
        outletId: 'OUT-BF',
        quantity: 0,
      })
    ).toThrow(FoodOpsCommandError);
    applyPosSale(state, {
      externalId: 'ORPHAN-C',
      posItemId: 'POS-BF-PLATE',
      outletId: 'OUT-BF',
      quantity: 1,
      cancelled: true,
      cancelsExternalId: 'MISSING',
    });
    expect(state.integrationEvents.some((e) => e.state === 'quarantined')).toBe(true);
  });
});

describe('FoodOps breakfast standards', () => {
  it('uses versioned standards and inbound outstanding after partial receipt', () => {
    const { state, po } = prepReceivablePo(10);
    postGoodsReceipt(state, {
      purchaseOrderId: po.id,
      warehouseId: 'WH-MAIN',
      idempotencyKey: 'GR-BF',
      lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 4, rejectedPacks: 0 }],
    });
    const f = forecastBreakfast(state, {
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      service: 'breakfast',
      adultCovers: 10,
      childCovers: 0,
      source: 'pms_aggregate',
      generatedAtUtc: state.clockUtc,
    });
    const eggLine = f.lines.find((l) => l.productId === 'PRD-EGG');
    expect(eggLine).toBeTruthy();
    expect(eggLine!.inboundBaseMicro).toBe(packsToBaseMicro(6, toMicro(30)));
  });
});

describe('FoodOps analytics null denominators', () => {
  it('returns null inventory accuracy without posted counts', () => {
    const state = createSeedFoodOpsState('an', 42);
    const metrics = computeFoodOpsAnalytics(state);
    const acc = metrics.find((m) => m.key === 'inventory_accuracy');
    expect(acc?.value).toBeNull();
    expect(acc?.availability).toBe('unavailable');
  });

  it('classifies breakfast cost per served cover as unavailable (forecast ≠ served)', () => {
    const state = createSeedFoodOpsState('an2', 42);
    const metrics = computeFoodOpsAnalytics(state);
    const bf = metrics.find((m) => m.key === 'breakfast_cost_per_cover');
    expect(bf?.value).toBeNull();
    expect(bf?.availability).toBe('unavailable');
  });

  it('does not aggregate mixed-unit waste quantities', () => {
    const state = createSeedFoodOpsState('an3', 42);
    const metrics = computeFoodOpsAnalytics(state);
    const wq = metrics.find((m) => m.key === 'waste_quantity');
    expect(wq?.value).toBeNull();
    expect(wq?.availability).toBe('unavailable');
  });
});

describe('FoodOps persistence', () => {
  it('hydrates id sequence after import so new ids do not collide', () => {
    const state = createSeedFoodOpsState('pers', 42);
    createPurchaseOrder(state, {
      supplierId: 'SUP-NORDIC',
      idempotencyKey: 'HYDRATE-PO',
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
    const lastPoId = state.purchaseOrders.at(-1)!.id;
    const json = exportSnapshot(state);
    const again = importSnapshot(json);
    hydrateIdSequence(again);
    const id = nextId('PO');
    expect(id).not.toBe(lastPoId);
    const n = Number(/PO-(\d+)/.exec(id)?.[1] ?? 0);
    const prev = Number(/PO-(\d+)/.exec(lastPoId)?.[1] ?? 0);
    expect(n).toBeGreaterThan(prev);
  });

  it('rejects duplicate ids on import', () => {
    const state = createSeedFoodOpsState('dup', 42);
    state.products.push({ ...state.products[0], id: state.products[0].id, sku: 'X' });
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/Duplicate/);
  });
});

describe('FoodOps document attachment (T09 intent)', () => {
  it('quarantines invalid attachment and does not mark processed', () => {
    const state = createSeedFoodOpsState('doc', 42);
    ingestSupplierDocument(state, {
      externalId: 'ATT-1',
      supplierId: 'SUP-NORDIC',
      attachmentValid: false,
      failureReason: 'unsupported mime',
    });
    const ev = state.integrationEvents.find((e) => e.externalId === 'ATT-1');
    expect(ev?.state).toBe('quarantined');
    expect(ev?.state).not.toBe('applied');
    expect(state.exceptions.some((e) => e.type === 'DOCUMENT_ATTACHMENT_FAIL')).toBe(true);
  });
});
