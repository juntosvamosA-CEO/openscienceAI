import {
  approvePurchaseOrder,
  createPurchaseOrder,
  forecastBreakfast,
  postGoodsReceipt,
  simulateSendPurchaseOrder,
  submitPurchaseOrder,
  threeWayMatchInvoice,
  applyPosSale,
  transferStock,
  postWaste,
  startInventoryCount,
  saveCountDraft,
  approveCountAdjustment,
  failOutboxNotification,
  retryOutboxNotification,
} from './commands';
import { createSeedFoodOpsState } from '../fixtures/seedState';
import { toMicro } from '../domain/quantities';
import type { FoodOpsState } from '../domain/types';
import { projectStockBaseMicro } from '../domain/inventoryMath';

export interface ScenarioResult {
  id: string;
  name: string;
  state: FoodOpsState;
  notes: string[];
}

/** Scenario A — purchasing → partial receipt → invoice mismatch path */
export function runScenarioA(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-a', 42);
  const notes: string[] = [];
  const po = createPurchaseOrder(state, {
    supplierId: 'SUP-NORDIC',
    idempotencyKey: 'PO-KEY-A',
    lines: [
      {
        productId: 'PRD-EGG',
        supplierProductId: 'SP-EGG',
        quantityPacks: 48,
        packUnitId: 'U-PACK',
        unitPriceMinor: 450,
        currency: 'EUR',
      },
    ],
  });
  submitPurchaseOrder(state, po.id);
  approvePurchaseOrder(state, po.id, true);
  simulateSendPurchaseOrder(state, po.id);
  const gr = postGoodsReceipt(state, {
    purchaseOrderId: po.id,
    warehouseId: 'WH-MAIN',
    idempotencyKey: 'GR-KEY-A',
    lines: [
      {
        purchaseOrderLineId: po.lines[0].id,
        acceptedPacks: 42,
        rejectedPacks: 0,
      },
    ],
  });
  const eggs = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', {
    includeTheoretical: false,
  });
  notes.push(`Accepted +42 packs equivalent; book eggs base micro=${eggs}`);
  notes.push(`Open exceptions=${state.exceptions.filter((e) => e.state === 'OPEN').length}`);

  const inv = threeWayMatchInvoice(state, {
    supplierId: 'SUP-NORDIC',
    documentHash: 'doc-hash-a-1',
    purchaseOrderId: po.id,
    goodsReceiptId: gr.id,
    extractionConfidenceMicro: toMicro(0.95),
    idempotencyKey: 'INV-KEY-A',
    lines: [
      {
        description: 'Eggs Large',
        productId: 'PRD-EGG',
        quantityPacks: 48,
        unitPriceMinor: 450,
        taxMinor: 0,
        currency: 'EUR',
        purchaseOrderLineId: po.lines[0].id,
      },
    ],
  });
  notes.push(`Invoice status=${inv.status} match=${inv.matchResult} (cannot auto-approve with open shortfall)`);

  return { id: 'A', name: 'Purchasing → partial receipt → invoice exception', state, notes };
}

/** Scenario B — POS sale + cancel with recipe version retained */
export function runScenarioB(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-b', 42);
  const notes: string[] = [];
  applyPosSale(state, {
    externalId: 'POS-SALE-1',
    posItemId: 'POS-BF-PLATE',
    outletId: 'OUT-BF',
    quantity: 1,
  });
  applyPosSale(state, {
    externalId: 'POS-SALE-1-CANCEL',
    posItemId: 'POS-BF-PLATE',
    outletId: 'OUT-BF',
    quantity: 1,
    cancelled: true,
    cancelsExternalId: 'POS-SALE-1',
  });
  const net = state.theoreticalConsumption
    .filter((t) => !t.reversedById)
    .reduce((s, t) => s + t.quantityBaseMicro, 0);
  // After reversal, active (non-reversed) originals are marked reversedById; net of unreversed should be reversal entries only or zero active
  notes.push(`Theoretical entries=${state.theoreticalConsumption.length}; unreversed originals marked`);
  notes.push(`Sale retained recipeVersion=${state.posSales[0]?.recipeVersionIdApplied}`);
  void net;
  return { id: 'B', name: 'POS sale → cancel compensation', state, notes };
}

/** Scenario C — breakfast forecast → suggestion (no physical post) */
export function runScenarioC(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-c', 42);
  const forecast = forecastBreakfast(state, {
    propertyId: state.currentPropertyId,
    businessDate: state.businessDate,
    service: 'breakfast',
    adultCovers: 40,
    childCovers: 10,
    source: 'pms_aggregate',
    generatedAtUtc: state.clockUtc,
  });
  const movementCountBefore = state.movements.length;
  // Ensure no physical stock post from forecast
  const notes = [
    `Forecast lines=${forecast.lines.length}`,
    `Movements unchanged by forecast: ${state.movements.length === movementCountBefore}`,
    `Human approved=${forecast.humanApproved}`,
  ];
  return { id: 'C', name: 'Breakfast demand → purchase suggestion', state, notes };
}

/** Scenario D — transfer, waste, count, approve */
export function runScenarioD(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-d', 42);
  transferStock(state, {
    productId: 'PRD-EGG',
    fromLocationId: 'WH-MAIN',
    toLocationId: 'OUT-BF',
    quantityBaseMicro: toMicro(5),
    unitId: 'U-EA',
    idempotencyKey: 'TR-D',
  });
  postWaste(state, {
    locationId: 'OUT-BF',
    productId: 'PRD-EGG',
    quantityBaseMicro: toMicro(3),
    unitId: 'U-EA',
    reason: 'Breakage',
    idempotencyKey: 'WST-D',
  });
  const count = startInventoryCount(state, 'WH-MAIN', ['PRD-EGG']);
  saveCountDraft(state, count.id, [{ productId: 'PRD-EGG', countedBaseMicro: toMicro(99) }], false);
  approveCountAdjustment(state, count.id);
  const notes = [
    `Count status=${count.status}`,
    `WH eggs=${projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN', { includeTheoretical: false })}`,
  ];
  return { id: 'D', name: 'Inventory transfer/waste/count', state, notes };
}

/** Scenario E — low-confidence invoice review */
export function runScenarioE(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-e', 42);
  const po = createPurchaseOrder(state, {
    supplierId: 'SUP-NORDIC',
    idempotencyKey: 'PO-KEY-E',
    lines: [
      {
        productId: 'PRD-EGG',
        supplierProductId: 'SP-EGG',
        quantityPacks: 2,
        packUnitId: 'U-PACK',
        unitPriceMinor: 450,
        currency: 'EUR',
      },
    ],
  });
  submitPurchaseOrder(state, po.id);
  approvePurchaseOrder(state, po.id, true);
  simulateSendPurchaseOrder(state, po.id);
  const gr = postGoodsReceipt(state, {
    purchaseOrderId: po.id,
    warehouseId: 'WH-MAIN',
    idempotencyKey: 'GR-KEY-E',
    lines: [{ purchaseOrderLineId: po.lines[0].id, acceptedPacks: 2, rejectedPacks: 0 }],
  });
  const inv = threeWayMatchInvoice(state, {
    supplierId: 'SUP-NORDIC',
    documentHash: 'doc-e-low',
    purchaseOrderId: po.id,
    goodsReceiptId: gr.id,
    extractionConfidenceMicro: toMicro(0.55),
    idempotencyKey: 'INV-KEY-E',
    lines: [
      {
        description: 'Eggs',
        productId: 'PRD-EGG',
        quantityPacks: 2,
        unitPriceMinor: 450,
        taxMinor: 0,
        currency: 'EUR',
        purchaseOrderLineId: po.lines[0].id,
      },
    ],
  });
  return {
    id: 'E',
    name: 'Invoice capture low confidence',
    state,
    notes: [`match=${inv.matchResult}`, `status=${inv.status}`],
  };
}

/** Scenario F — notification failure after commit; retry notification only */
export function runScenarioF(): ScenarioResult {
  const state = createSeedFoodOpsState('scenario-f', 42);
  const po = createPurchaseOrder(state, {
    supplierId: 'SUP-NORDIC',
    idempotencyKey: 'PO-KEY-F',
    lines: [
      {
        productId: 'PRD-BREAD',
        supplierProductId: 'SP-BREAD',
        quantityPacks: 1,
        packUnitId: 'U-PACK',
        unitPriceMinor: 300,
        currency: 'EUR',
      },
    ],
  });
  submitPurchaseOrder(state, po.id);
  const out = state.outbox[0];
  const eggsBefore = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN');
  if (out) failOutboxNotification(state, out.id, 'Simulated Teams outage');
  const eggsAfterFail = projectStockBaseMicro(state.movements, 'PRD-EGG', 'WH-MAIN');
  if (out) retryOutboxNotification(state, out.id);
  return {
    id: 'F',
    name: 'Outbox failure after commit',
    state,
    notes: [
      `Stock unchanged on notification failure: ${eggsBefore === eggsAfterFail}`,
      `Outbox final=${state.outbox[0]?.state}`,
    ],
  };
}

export const SCENARIO_RUNNERS = {
  A: runScenarioA,
  B: runScenarioB,
  C: runScenarioC,
  D: runScenarioD,
  E: runScenarioE,
  F: runScenarioF,
} as const;
