import { resetIdSequence } from '../domain/ids';
import { toMicro } from '../domain/quantities';
import type { FoodOpsState } from '../domain/types';

export const FOODOPS_SCHEMA_VERSION = '1.0.0';
export const FOODOPS_DEFAULT_SEED = 42;

/**
 * Deterministic synthetic FoodOps dataset (SEED=42 semantics).
 * Property PROP-EU-001 — anonymized European hospitality property.
 */
export function createSeedFoodOpsState(
  scenario: string = 'balanced',
  seed: number = FOODOPS_DEFAULT_SEED
): FoodOpsState {
  resetIdSequence(0);
  const businessDate = '2026-10-15';
  const now = '2026-10-15T08:00:00.000Z';

  const propertyId = 'PROP-EU-001';
  const warehouseId = 'WH-MAIN';
  const outletId = 'OUT-BF';
  const unitKg = 'U-KG';
  const unitPack = 'U-PACK';
  const unitEa = 'U-EA';

  const productEgg = 'PRD-EGG';
  const productBread = 'PRD-BREAD';
  const productMilk = 'PRD-MILK';
  const supplierId = 'SUP-NORDIC';

  const recipeBreakfast = 'RCP-BF-STD';
  const recipeVersionId = 'RCPV-BF-1';
  const posItemId = 'POS-BF-PLATE';

  const state: FoodOpsState = {
    meta: {
      schemaVersion: FOODOPS_SCHEMA_VERSION,
      seed,
      scenario,
      createdAtUtc: now,
      simulationLabel: 'F&B Operations Intelligence — LOCAL SYNTHETIC REFERENCE (not live Microsoft tenant)',
    },
    currentRole: 'manager',
    currentPropertyId: propertyId,
    businessDate,
    clockUtc: now,
    properties: [
      {
        id: propertyId,
        code: 'PROP-EU-001',
        name: 'Anonymized European Property',
        timezone: 'Europe/Berlin',
        currency: 'EUR',
      },
    ],
    costCenters: [
      { id: 'CC-FB', propertyId, code: 'FB', name: 'Food & Beverage' },
    ],
    locations: [
      { id: warehouseId, propertyId, code: 'WH1', name: 'Main Dry Store', kind: 'warehouse' },
      { id: outletId, propertyId, code: 'BF', name: 'Breakfast Outlet', kind: 'outlet' },
    ],
    units: [
      { id: unitKg, code: 'KG', name: 'Kilogram', dimension: 'mass' },
      { id: unitPack, code: 'PACK', name: 'Supplier Pack', dimension: 'pack' },
      { id: unitEa, code: 'EA', name: 'Each', dimension: 'count' },
    ],
    conversions: [
      {
        id: 'CONV-EGG-PACK',
        fromUnitId: unitPack,
        toUnitId: unitEa,
        factorMicro: toMicro(30), // 30 eggs per pack
      },
    ],
    products: [
      {
        id: productEgg,
        sku: 'EGG-L',
        name: 'Eggs Large',
        category: 'Dairy-Alt',
        baseUnitId: unitEa,
        status: 'active',
      },
      {
        id: productBread,
        sku: 'BRD-W',
        name: 'White Bread Loaf',
        category: 'Bakery',
        baseUnitId: unitEa,
        status: 'active',
      },
      {
        id: productMilk,
        sku: 'MLK-1L',
        name: 'Milk 1L',
        category: 'Dairy',
        baseUnitId: unitEa,
        status: 'active',
      },
    ],
    suppliers: [
      {
        id: supplierId,
        code: 'SUP-01',
        name: 'Synthetic Nordic Foods GmbH',
        status: 'active',
        defaultLeadTimeDays: 1,
      },
    ],
    supplierProducts: [
      {
        id: 'SP-EGG',
        supplierId,
        productId: productEgg,
        packUnitId: unitPack,
        packSizeInBaseMicro: toMicro(30),
        moqPacks: 1,
        cutoffHourLocal: 14,
        leadTimeDays: 1,
        status: 'active',
      },
      {
        id: 'SP-BREAD',
        supplierId,
        productId: productBread,
        packUnitId: unitPack,
        packSizeInBaseMicro: toMicro(10),
        moqPacks: 1,
        cutoffHourLocal: 14,
        leadTimeDays: 1,
        status: 'active',
      },
      {
        id: 'SP-MILK',
        supplierId,
        productId: productMilk,
        packUnitId: unitPack,
        packSizeInBaseMicro: toMicro(12),
        moqPacks: 1,
        cutoffHourLocal: 14,
        leadTimeDays: 1,
        status: 'active',
      },
    ],
    prices: [
      {
        id: 'PRC-EGG',
        supplierProductId: 'SP-EGG',
        currency: 'EUR',
        netPriceMinor: 450, // €4.50 / pack
        taxCategory: 'reduced',
        validFrom: '2026-01-01',
      },
    ],
    recipes: [
      {
        id: recipeBreakfast,
        code: 'BF-STD',
        name: 'Standard Breakfast Plate',
        status: 'active',
      },
    ],
    recipeVersions: [
      {
        id: recipeVersionId,
        recipeId: recipeBreakfast,
        version: 1,
        effectiveFrom: '2026-01-01',
        ingredients: [
          {
            productId: productEgg,
            quantityBaseMicro: toMicro(2),
            yieldFactorMicro: toMicro(1),
            lossFactorMicro: 0,
          },
          {
            productId: productBread,
            quantityBaseMicro: toMicro(1),
            yieldFactorMicro: toMicro(1),
            lossFactorMicro: 0,
          },
        ],
      },
    ],
    posItems: [
      {
        id: posItemId,
        externalId: 'POS-EXT-BF-01',
        name: 'Breakfast Plate',
        outletId,
        status: 'active',
      },
    ],
    posMappings: [
      {
        id: 'MAP-BF',
        posItemId,
        recipeId: recipeBreakfast,
        recipeVersionId,
        effectiveFrom: '2026-01-01',
      },
    ],
    purchaseOrders: [],
    goodsReceipts: [],
    movements: [
      {
        id: 'MOV-OPEN-EGG',
        propertyId,
        locationId: warehouseId,
        productId: productEgg,
        type: 'opening',
        quantityBaseMicro: toMicro(100),
        unitId: unitEa,
        businessDate,
        occurredAtUtc: now,
        correlationId: 'CORR-OPEN',
        reason: 'Opening balance (synthetic)',
      },
      {
        id: 'MOV-OPEN-BREAD',
        propertyId,
        locationId: warehouseId,
        productId: productBread,
        type: 'opening',
        quantityBaseMicro: toMicro(50),
        unitId: unitEa,
        businessDate,
        occurredAtUtc: now,
        correlationId: 'CORR-OPEN',
      },
      {
        id: 'MOV-OPEN-MILK',
        propertyId,
        locationId: warehouseId,
        productId: productMilk,
        type: 'opening',
        quantityBaseMicro: toMicro(40),
        unitId: unitEa,
        businessDate,
        occurredAtUtc: now,
        correlationId: 'CORR-OPEN',
      },
    ],
    counts: [],
    wasteEvents: [],
    integrationEvents: [],
    exceptions: [],
    invoices: [],
    posSales: [],
    theoreticalConsumption: [],
    breakfastForecasts: [],
    breakfastStandards: [
      {
        id: 'BCS-EGG-1',
        productId: productEgg,
        perCoverBaseMicro: toMicro(2),
        version: 1,
        effectiveFrom: '2026-01-01',
        status: 'active',
      },
      {
        id: 'BCS-BREAD-1',
        productId: productBread,
        perCoverBaseMicro: toMicro(1),
        version: 1,
        effectiveFrom: '2026-01-01',
        status: 'active',
      },
      {
        id: 'BCS-MILK-1',
        productId: productMilk,
        perCoverBaseMicro: toMicro(0.2),
        version: 1,
        effectiveFrom: '2026-01-01',
        status: 'active',
      },
    ],
    idempotencyRecords: [],
    approvals: [],
    auditTrail: [
      {
        id: 'AUD-INIT',
        atUtc: now,
        actorRole: 'platform_admin',
        action: 'seed',
        entityType: 'FoodOpsState',
        entityId: 'root',
        detail: `Seeded scenario=${scenario} seed=${seed}`,
        correlationId: 'CORR-OPEN',
      },
    ],
    outbox: [],
    rules: [
      {
        id: 'RULE-UNMAPPED',
        code: 'UNMAPPED_POS',
        description: 'POS sale without recipe mapping',
        severity: 'high',
        enabled: true,
      },
      {
        id: 'RULE-RCV-MISMATCH',
        code: 'RECEIPT_QTY_MISMATCH',
        description: 'Accepted quantity differs from ordered',
        severity: 'medium',
        enabled: true,
      },
      {
        id: 'RULE-INV-MISMATCH',
        code: 'INVOICE_MATCH_FAIL',
        description: 'Three-way match failed',
        severity: 'high',
        enabled: true,
      },
    ],
  };

  if (scenario === 'discrepant') {
    // Leave room for scenario runners to inject mismatches.
  }

  return state;
}
