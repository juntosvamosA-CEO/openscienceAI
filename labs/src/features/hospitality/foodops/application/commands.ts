import { hashPayload, nextId } from '../domain/ids';
import { projectStockBaseMicro } from '../domain/inventoryMath';
import { max0, packsToBaseMicro, roundUpToPacks, toMicro } from '../domain/quantities';
import {
  assertNonNegativePacks,
  assertPositiveFiniteQuantity,
  cumulativeAcceptedPacks,
  findIdempotency,
  inboundOutstandingBaseMicro,
  outstandingPacks,
  rememberIdempotency,
  requireLocation,
  requireProduct,
  requireSupplier,
  requireUnit,
} from '../domain/validation';
import type {
  BreakfastConsumptionStandard,
  BreakfastCoverAggregate,
  BreakfastForecast,
  FoodOpsException,
  FoodOpsRole,
  FoodOpsState,
  GoodsReceipt,
  InventoryCount,
  InventoryMovement,
  PosRecipeMapping,
  PriceHistoryEntry,
  Product,
  PurchaseOrder,
  Recipe,
  RecipeVersion,
  Supplier,
  SupplierInvoice,
  SupplierProduct,
  TheoreticalConsumptionEntry,
} from '../domain/types';
import { FoodOpsCommandError } from './commandErrors';

export { FoodOpsCommandError };

function audit(
  state: FoodOpsState,
  action: string,
  entityType: string,
  entityId: string,
  detail: string,
  correlationId: string
): void {
  state.auditTrail.push({
    id: nextId('AUD'),
    atUtc: state.clockUtc,
    actorRole: state.currentRole,
    action,
    entityType,
    entityId,
    detail,
    correlationId,
  });
}

function requireRole(state: FoodOpsState, allowed: FoodOpsRole[]): void {
  if (!allowed.includes(state.currentRole) && state.currentRole !== 'platform_admin') {
    throw new FoodOpsCommandError(
      `Role ${state.currentRole} is not authorized for this command (simulation only)`
    );
  }
}

function requireProperty(state: FoodOpsState, propertyId: string): void {
  if (propertyId !== state.currentPropertyId) {
    throw new FoodOpsCommandError('Cross-property access denied in simulation');
  }
}

function findPoByIdempotency(state: FoodOpsState, key: string): PurchaseOrder | undefined {
  return state.purchaseOrders.find((p) => p.idempotencyKey === key);
}

export function createPurchaseOrder(
  state: FoodOpsState,
  input: {
    supplierId: string;
    lines: Array<{
      productId: string;
      supplierProductId: string;
      quantityPacks: number;
      packUnitId: string;
      unitPriceMinor: number;
      currency: string;
    }>;
    idempotencyKey: string;
  }
): PurchaseOrder {
  requireRole(state, ['procurement', 'manager']);
  requireSupplier(state, input.supplierId);
  if (!input.lines.length) throw new FoodOpsCommandError('Purchase order requires at least one line');

  for (const line of input.lines) {
    requireProduct(state, line.productId);
    requireUnit(state, line.packUnitId);
    assertPositiveFiniteQuantity(line.quantityPacks, 'quantityPacks');
    if (!Number.isInteger(line.quantityPacks)) {
      throw new FoodOpsCommandError('quantityPacks must be an integer');
    }
    const sp = state.supplierProducts.find((s) => s.id === line.supplierProductId);
    if (!sp || sp.status !== 'active') throw new FoodOpsCommandError('Supplier product missing or inactive');
    if (sp.supplierId !== input.supplierId) throw new FoodOpsCommandError('Supplier product mismatch');
    if (sp.productId !== line.productId) throw new FoodOpsCommandError('Supplier product/product mismatch');
    if (line.quantityPacks < sp.moqPacks) {
      throw new FoodOpsCommandError(`Quantity below MOQ (${sp.moqPacks})`);
    }
    if (!Number.isFinite(line.unitPriceMinor) || line.unitPriceMinor < 0 || !Number.isInteger(line.unitPriceMinor)) {
      throw new FoodOpsCommandError('Invalid unit price');
    }
  }

  const existing = findPoByIdempotency(state, input.idempotencyKey);
  if (existing) {
    const normalize = (
      lines: Array<{
        productId: string;
        supplierProductId: string;
        quantityPacks: number;
        unitPriceMinor: number;
        currency: string;
      }>
    ) =>
      lines.map((l) => ({
        productId: l.productId,
        supplierProductId: l.supplierProductId,
        quantityPacks: l.quantityPacks,
        unitPriceMinor: l.unitPriceMinor,
        currency: l.currency,
      }));
    const same = hashPayload(normalize(existing.lines)) === hashPayload(normalize(input.lines));
    if (!same) {
      throw new FoodOpsCommandError('Idempotency key reuse with different payload rejected');
    }
    return existing;
  }

  const po: PurchaseOrder = {
    id: nextId('PO'),
    propertyId: state.currentPropertyId,
    supplierId: input.supplierId,
    status: 'draft',
    businessDate: state.businessDate,
    lines: input.lines.map((l) => ({ ...l, id: nextId('POL') })),
    idempotencyKey: input.idempotencyKey,
    createdAt: state.clockUtc,
    version: 1,
  };
  state.purchaseOrders.push(po);
  rememberIdempotency(state, input.idempotencyKey, hashPayload(input.lines), 'PurchaseOrder', po.id);
  audit(state, 'create', 'PurchaseOrder', po.id, `Draft PO ${po.id}`, po.idempotencyKey);
  return po;
}

export function submitPurchaseOrder(state: FoodOpsState, poId: string): PurchaseOrder {
  requireRole(state, ['procurement', 'manager']);
  const po = state.purchaseOrders.find((p) => p.id === poId);
  if (!po) throw new FoodOpsCommandError('PO not found');
  requireProperty(state, po.propertyId);
  if (po.status !== 'draft') throw new FoodOpsCommandError(`Cannot submit PO in status ${po.status}`);
  po.status = 'submitted';
  po.version += 1;
  audit(state, 'submit', 'PurchaseOrder', po.id, 'Submitted for approval', po.idempotencyKey);
  state.outbox.push({
    id: nextId('OUT'),
    channel: 'internal',
    payload: { type: 'PO_SUBMITTED', poId: po.id },
    state: 'pending',
    correlationId: po.idempotencyKey,
    createdAtUtc: state.clockUtc,
  });
  return po;
}

export function approvePurchaseOrder(state: FoodOpsState, poId: string, approve: boolean): PurchaseOrder {
  requireRole(state, ['manager', 'finance']);
  const po = state.purchaseOrders.find((p) => p.id === poId);
  if (!po) throw new FoodOpsCommandError('PO not found');
  if (po.status !== 'submitted') throw new FoodOpsCommandError('PO must be submitted');
  po.status = approve ? 'approved' : 'rejected';
  po.approvedByRole = state.currentRole;
  po.version += 1;
  state.approvals.push({
    id: nextId('APR'),
    entityType: 'PurchaseOrder',
    entityId: po.id,
    action: approve ? 'approve' : 'reject',
    role: state.currentRole,
    atUtc: state.clockUtc,
  });
  audit(state, approve ? 'approve' : 'reject', 'PurchaseOrder', po.id, `Decision=${approve}`, po.idempotencyKey);
  return po;
}

export function simulateSendPurchaseOrder(state: FoodOpsState, poId: string): PurchaseOrder {
  requireRole(state, ['procurement', 'manager']);
  const po = state.purchaseOrders.find((p) => p.id === poId);
  if (!po) throw new FoodOpsCommandError('PO not found');
  if (po.status !== 'approved') throw new FoodOpsCommandError('PO must be approved before send');
  po.status = 'sent_simulated';
  po.sentAt = state.clockUtc;
  po.version += 1;
  audit(state, 'send_simulated', 'PurchaseOrder', po.id, 'No real supplier contact', po.idempotencyKey);
  return po;
}

export function postGoodsReceipt(
  state: FoodOpsState,
  input: {
    purchaseOrderId: string;
    warehouseId: string;
    lines: Array<{
      purchaseOrderLineId: string;
      acceptedPacks: number;
      rejectedPacks: number;
    }>;
    idempotencyKey: string;
    failAfterLineIndex?: number;
    allowOverReceive?: boolean;
  }
): GoodsReceipt {
  requireRole(state, ['crew', 'manager', 'procurement']);

  const payloadHash = hashPayload({
    purchaseOrderId: input.purchaseOrderId,
    warehouseId: input.warehouseId,
    lines: input.lines,
  });
  const prior = findIdempotency(state, input.idempotencyKey);
  if (prior) {
    if (prior.payloadHash !== payloadHash) {
      throw new FoodOpsCommandError('Idempotency key reuse with different payload rejected');
    }
    const existing = state.goodsReceipts.find((g) => g.idempotencyKey === input.idempotencyKey);
    if (existing) return existing;
  }

  const po = state.purchaseOrders.find((p) => p.id === input.purchaseOrderId);
  if (!po) throw new FoodOpsCommandError('PO not found');
  requireProperty(state, po.propertyId);
  requireLocation(state, input.warehouseId, po.propertyId);
  if (!['approved', 'sent_simulated', 'partially_received'].includes(po.status)) {
    throw new FoodOpsCommandError('PO not receivable');
  }
  if (!input.lines.length) throw new FoodOpsCommandError('Receipt requires lines');

  const pendingMovements: InventoryMovement[] = [];
  const pendingExceptions: FoodOpsException[] = [];
  const receiptLines: GoodsReceipt['lines'] = [];

  try {
    input.lines.forEach((lineIn, index) => {
      if (input.failAfterLineIndex !== undefined && index >= input.failAfterLineIndex) {
        throw new FoodOpsCommandError(`Injected failure at receipt line ${index}`);
      }
      const poLine = po.lines.find((l) => l.id === lineIn.purchaseOrderLineId);
      if (!poLine) throw new FoodOpsCommandError('PO line not found');
      assertNonNegativePacks(lineIn.acceptedPacks, 'acceptedPacks');
      assertNonNegativePacks(lineIn.rejectedPacks, 'rejectedPacks');

      const priorAccepted = cumulativeAcceptedPacks(state, po.id, poLine.id);
      const outstanding = outstandingPacks(state, po.id, poLine.id, poLine.quantityPacks);
      if (lineIn.acceptedPacks > outstanding && !input.allowOverReceive) {
        throw new FoodOpsCommandError(
          `Unauthorized over-receive: accepted ${lineIn.acceptedPacks} exceeds outstanding ${outstanding}`
        );
      }

      const sp = state.supplierProducts.find((s) => s.id === poLine.supplierProductId);
      if (!sp) throw new FoodOpsCommandError('Supplier product missing');

      const acceptedBase = packsToBaseMicro(lineIn.acceptedPacks, sp.packSizeInBaseMicro);
      receiptLines.push({
        id: nextId('GRL'),
        purchaseOrderLineId: poLine.id,
        productId: poLine.productId,
        orderedPacks: poLine.quantityPacks,
        acceptedPacks: lineIn.acceptedPacks,
        rejectedPacks: lineIn.rejectedPacks,
        unitId: poLine.packUnitId,
      });

      if (lineIn.acceptedPacks > 0) {
        pendingMovements.push({
          id: nextId('MOV'),
          propertyId: po.propertyId,
          locationId: input.warehouseId,
          productId: poLine.productId,
          type: 'receipt',
          quantityBaseMicro: acceptedBase,
          unitId: sp.packUnitId,
          businessDate: state.businessDate,
          occurredAtUtc: state.clockUtc,
          sourceDocumentId: po.id,
          correlationId: input.idempotencyKey,
          reason: 'Goods receipt accepted',
        });
      }

      const remainingAfter = Math.max(0, outstanding - lineIn.acceptedPacks);
      const shortfallFromOrder = poLine.quantityPacks - (priorAccepted + lineIn.acceptedPacks);
      if (shortfallFromOrder > 0 || lineIn.rejectedPacks > 0) {
        pendingExceptions.push({
          id: nextId('EXC'),
          type: 'RECEIPT_QTY_MISMATCH',
          severity: 'medium',
          ownerRole: 'procurement',
          dueAtUtc: state.clockUtc,
          state: 'OPEN',
          cause: `Ordered ${poLine.quantityPacks}, prior accepted ${priorAccepted}, this accepted ${lineIn.acceptedPacks}, rejected ${lineIn.rejectedPacks}, outstanding after ${remainingAfter}`,
          evidenceRefs: [],
          sourceDocumentIds: [po.id],
          propertyId: po.propertyId,
          businessDate: state.businessDate,
          createdAtUtc: state.clockUtc,
          escalated: false,
        });
      }
    });

    const receipt: GoodsReceipt = {
      id: nextId('GR'),
      purchaseOrderId: po.id,
      propertyId: po.propertyId,
      warehouseId: input.warehouseId,
      businessDate: state.businessDate,
      status: 'posted',
      lines: receiptLines,
      idempotencyKey: input.idempotencyKey,
      postedAt: state.clockUtc,
      version: 1,
    };

    state.movements.push(...pendingMovements);
    state.exceptions.push(...pendingExceptions);
    state.goodsReceipts.push(receipt);
    rememberIdempotency(state, input.idempotencyKey, payloadHash, 'GoodsReceipt', receipt.id);

    const anyOutstanding = po.lines.some(
      (l) => outstandingPacks(state, po.id, l.id, l.quantityPacks) > 0
    );
    po.status = anyOutstanding ? 'partially_received' : 'closed';
    po.version += 1;

    audit(state, 'post', 'GoodsReceipt', receipt.id, 'Receipt posted', input.idempotencyKey);
    return receipt;
  } catch (err) {
    audit(
      state,
      'rollback',
      'GoodsReceipt',
      'none',
      err instanceof Error ? err.message : 'receipt failed',
      input.idempotencyKey
    );
    throw err;
  }
}

export function postWaste(
  state: FoodOpsState,
  input: {
    locationId: string;
    productId: string;
    quantityBaseMicro: number;
    unitId: string;
    reason: string;
    idempotencyKey: string;
    evidenceRef?: string;
    costMinor?: number;
    currency?: string;
  }
): void {
  requireRole(state, ['crew', 'manager']);
  requireProduct(state, input.productId);
  requireUnit(state, input.unitId);
  requireLocation(state, input.locationId, state.currentPropertyId);
  assertPositiveFiniteQuantity(input.quantityBaseMicro, 'quantityBaseMicro');
  if (!input.reason.trim()) throw new FoodOpsCommandError('Waste reason required');

  if (state.wasteEvents.some((w) => w.idempotencyKey === input.idempotencyKey)) return;

  const waste = {
    id: nextId('WST'),
    propertyId: state.currentPropertyId,
    locationId: input.locationId,
    productId: input.productId,
    quantityBaseMicro: input.quantityBaseMicro,
    unitId: input.unitId,
    reason: input.reason,
    businessDate: state.businessDate,
    evidenceRef: input.evidenceRef,
    costMinor: input.costMinor,
    currency: input.currency,
    postedAt: state.clockUtc,
    idempotencyKey: input.idempotencyKey,
  };
  state.wasteEvents.push(waste);
  state.movements.push({
    id: nextId('MOV'),
    propertyId: state.currentPropertyId,
    locationId: input.locationId,
    productId: input.productId,
    type: 'waste',
    quantityBaseMicro: input.quantityBaseMicro,
    unitId: input.unitId,
    businessDate: state.businessDate,
    occurredAtUtc: state.clockUtc,
    sourceDocumentId: waste.id,
    correlationId: input.idempotencyKey,
    reason: input.reason,
  });
  audit(state, 'post', 'WasteEvent', waste.id, input.reason, input.idempotencyKey);
}

export function transferStock(
  state: FoodOpsState,
  input: {
    productId: string;
    fromLocationId: string;
    toLocationId: string;
    quantityBaseMicro: number;
    unitId: string;
    idempotencyKey: string;
  }
): void {
  requireRole(state, ['crew', 'manager']);
  requireProduct(state, input.productId);
  requireUnit(state, input.unitId);
  requireLocation(state, input.fromLocationId, state.currentPropertyId);
  requireLocation(state, input.toLocationId, state.currentPropertyId);
  assertPositiveFiniteQuantity(input.quantityBaseMicro, 'quantityBaseMicro');

  if (input.fromLocationId === input.toLocationId) {
    throw new FoodOpsCommandError('Transfer source and destination must differ');
  }

  const payloadHash = hashPayload({
    productId: input.productId,
    fromLocationId: input.fromLocationId,
    toLocationId: input.toLocationId,
    quantityBaseMicro: input.quantityBaseMicro,
    unitId: input.unitId,
  });
  const prior = findIdempotency(state, input.idempotencyKey);
  if (prior) {
    if (prior.payloadHash !== payloadHash) {
      throw new FoodOpsCommandError('Idempotency key reuse with different payload rejected');
    }
    return;
  }

  const onHand = projectStockBaseMicro(state.movements, input.productId, input.fromLocationId, {
    includeTheoretical: false,
  });
  if (onHand < input.quantityBaseMicro) {
    throw new FoodOpsCommandError('Insufficient stock for transfer');
  }

  const corr = input.idempotencyKey;
  const outId = nextId('MOV');
  const inId = nextId('MOV');
  state.movements.push({
    id: outId,
    propertyId: state.currentPropertyId,
    locationId: input.fromLocationId,
    productId: input.productId,
    type: 'transfer_out',
    quantityBaseMicro: input.quantityBaseMicro,
    unitId: input.unitId,
    businessDate: state.businessDate,
    occurredAtUtc: state.clockUtc,
    correlationId: corr,
  });
  state.movements.push({
    id: inId,
    propertyId: state.currentPropertyId,
    locationId: input.toLocationId,
    productId: input.productId,
    type: 'transfer_in',
    quantityBaseMicro: input.quantityBaseMicro,
    unitId: input.unitId,
    businessDate: state.businessDate,
    occurredAtUtc: state.clockUtc,
    correlationId: corr,
  });
  rememberIdempotency(state, input.idempotencyKey, payloadHash, 'InventoryTransfer', corr);
  audit(state, 'transfer', 'InventoryMovement', corr, 'Paired transfer', corr);
}

export function applyPosSale(
  state: FoodOpsState,
  input: {
    externalId: string;
    posItemId: string;
    outletId: string;
    quantity: number;
    cancelled?: boolean;
    cancelsExternalId?: string;
  }
): TheoreticalConsumptionEntry[] {
  requireRole(state, ['crew', 'manager', 'platform_admin']);
  assertPositiveFiniteQuantity(input.quantity, 'POS quantity');
  requireLocation(state, input.outletId, state.currentPropertyId);

  if (state.posSales.some((s) => s.externalId === input.externalId)) {
    return state.theoreticalConsumption.filter((t) =>
      state.posSales.find((s) => s.externalId === input.externalId && s.id === t.sourceSaleEventId)
    );
  }

  const mapping = state.posMappings.find(
    (m) =>
      m.posItemId === input.posItemId &&
      m.effectiveFrom <= state.businessDate &&
      (!m.effectiveTo || m.effectiveTo >= state.businessDate)
  );

  if (!mapping) {
    state.exceptions.push({
      id: nextId('EXC'),
      type: 'UNMAPPED_POS',
      severity: 'high',
      ownerRole: 'manager',
      dueAtUtc: state.clockUtc,
      state: 'OPEN',
      cause: `Missing recipe mapping for POS item ${input.posItemId}`,
      evidenceRefs: [],
      sourceDocumentIds: [input.externalId],
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      createdAtUtc: state.clockUtc,
      escalated: false,
    });
    state.integrationEvents.push({
      id: nextId('IE'),
      source: 'pos',
      eventType: input.cancelled ? 'sale_cancelled' : 'item_booked',
      externalId: input.externalId,
      payloadHash: hashPayload(input),
      payload: { ...input },
      state: 'quarantined',
      retryCount: 0,
      correlationId: input.externalId,
      businessDate: state.businessDate,
      receivedAtUtc: state.clockUtc,
      lastError: 'Missing recipe mapping',
    });
    return [];
  }

  const version = state.recipeVersions.find((v) => v.id === mapping.recipeVersionId);
  if (!version) throw new FoodOpsCommandError('Recipe version missing');

  const saleId = nextId('POS');
  state.posSales.push({
    id: saleId,
    externalId: input.externalId,
    posItemId: input.posItemId,
    outletId: input.outletId,
    quantity: input.quantity,
    businessDate: state.businessDate,
    occurredAtUtc: state.clockUtc,
    cancelled: !!input.cancelled,
    cancelsExternalId: input.cancelsExternalId,
    recipeVersionIdApplied: version.id,
  });

  const created: TheoreticalConsumptionEntry[] = [];

  if (input.cancelled && input.cancelsExternalId) {
    const original = state.posSales.find((s) => s.externalId === input.cancelsExternalId);
    if (!original) {
      state.integrationEvents.push({
        id: nextId('IE'),
        source: 'pos',
        eventType: 'sale_cancelled',
        externalId: input.externalId,
        payloadHash: hashPayload(input),
        payload: { ...input },
        state: 'quarantined',
        retryCount: 0,
        correlationId: input.externalId,
        businessDate: state.businessDate,
        receivedAtUtc: state.clockUtc,
        lastError: 'Original sale not found for cancellation',
      });
      return [];
    }
    if (original.outletId !== input.outletId) {
      throw new FoodOpsCommandError('Cancellation outlet must match original sale outlet');
    }
    const originals = state.theoreticalConsumption.filter(
      (t) => t.sourceSaleEventId === original.id && !t.reversedById
    );
    for (const entry of originals) {
      const reversal: TheoreticalConsumptionEntry = {
        id: nextId('THC'),
        productId: entry.productId,
        quantityBaseMicro: entry.quantityBaseMicro,
        sourceSaleEventId: saleId,
        recipeVersionId: entry.recipeVersionId,
        businessDate: state.businessDate,
      };
      state.theoreticalConsumption.push(reversal);
      entry.reversedById = reversal.id;
      state.movements.push({
        id: nextId('MOV'),
        propertyId: state.currentPropertyId,
        locationId: input.outletId,
        productId: entry.productId,
        type: 'consumption_reversal',
        quantityBaseMicro: entry.quantityBaseMicro,
        unitId: 'U-EA',
        businessDate: state.businessDate,
        occurredAtUtc: state.clockUtc,
        correlationId: input.externalId,
        sourceDocumentId: saleId,
        compensatingForId: entry.id,
      });
      created.push(reversal);
    }
    state.integrationEvents.push({
      id: nextId('IE'),
      source: 'pos',
      eventType: 'sale_cancelled',
      externalId: input.externalId,
      payloadHash: hashPayload(input),
      payload: { ...input },
      state: 'applied',
      retryCount: 0,
      correlationId: input.externalId,
      businessDate: state.businessDate,
      receivedAtUtc: state.clockUtc,
    });
    return created;
  }

  for (const ing of version.ingredients) {
    const qty = ing.quantityBaseMicro * input.quantity;
    const entry: TheoreticalConsumptionEntry = {
      id: nextId('THC'),
      productId: ing.productId,
      quantityBaseMicro: qty,
      sourceSaleEventId: saleId,
      recipeVersionId: version.id,
      businessDate: state.businessDate,
    };
    state.theoreticalConsumption.push(entry);
    state.movements.push({
      id: nextId('MOV'),
      propertyId: state.currentPropertyId,
      locationId: input.outletId,
      productId: ing.productId,
      type: 'theoretical_consumption',
      quantityBaseMicro: qty,
      unitId: 'U-EA',
      businessDate: state.businessDate,
      occurredAtUtc: state.clockUtc,
      correlationId: input.externalId,
      sourceDocumentId: saleId,
    });
    created.push(entry);
  }

  state.integrationEvents.push({
    id: nextId('IE'),
    source: 'pos',
    eventType: 'item_booked',
    externalId: input.externalId,
    payloadHash: hashPayload(input),
    payload: { ...input },
    state: 'applied',
    retryCount: 0,
    correlationId: input.externalId,
    businessDate: state.businessDate,
    receivedAtUtc: state.clockUtc,
  });

  return created;
}

/** Stage a supplier document; attachment/schema failures quarantine without marking processed. */
export function ingestSupplierDocument(
  state: FoodOpsState,
  input: {
    externalId: string;
    supplierId: string;
    documentHash?: string;
    attachmentValid: boolean;
    failureReason?: string;
  }
): void {
  requireRole(state, ['finance', 'manager', 'procurement', 'platform_admin']);
  if (state.integrationEvents.some((e) => e.externalId === input.externalId && e.source === 'document')) {
    return;
  }
  if (!input.attachmentValid || !input.documentHash) {
    state.integrationEvents.push({
      id: nextId('IE'),
      source: 'document',
      eventType: 'supplier_invoice_attachment',
      externalId: input.externalId,
      payloadHash: hashPayload(input),
      payload: { ...input },
      state: 'quarantined',
      retryCount: 0,
      correlationId: input.externalId,
      businessDate: state.businessDate,
      receivedAtUtc: state.clockUtc,
      lastError: input.failureReason ?? 'Invalid or missing supplier document attachment',
    });
    state.exceptions.push({
      id: nextId('EXC'),
      type: 'DOCUMENT_ATTACHMENT_FAIL',
      severity: 'high',
      ownerRole: 'finance',
      dueAtUtc: state.clockUtc,
      state: 'OPEN',
      cause: input.failureReason ?? 'Unsupported or corrupt supplier attachment',
      evidenceRefs: [],
      sourceDocumentIds: [input.externalId],
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      createdAtUtc: state.clockUtc,
      escalated: false,
    });
    return;
  }
  state.integrationEvents.push({
    id: nextId('IE'),
    source: 'document',
    eventType: 'supplier_invoice_attachment',
    externalId: input.externalId,
    payloadHash: hashPayload(input),
    payload: { ...input },
    state: 'validated',
    retryCount: 0,
    correlationId: input.externalId,
    businessDate: state.businessDate,
    receivedAtUtc: state.clockUtc,
  });
}

export function threeWayMatchInvoice(
  state: FoodOpsState,
  input: {
    supplierId: string;
    documentHash: string;
    purchaseOrderId: string;
    goodsReceiptId: string;
    lines: Array<{
      description: string;
      productId?: string;
      quantityPacks: number;
      unitPriceMinor: number;
      taxMinor: number;
      currency: string;
      purchaseOrderLineId?: string;
    }>;
    extractionConfidenceMicro: number;
    idempotencyKey: string;
    quantityTolerancePacks?: number;
  }
): SupplierInvoice {
  requireRole(state, ['finance', 'manager', 'procurement']);
  const existing = state.invoices.find((i) => i.idempotencyKey === input.idempotencyKey);
  if (existing) return existing;

  requireSupplier(state, input.supplierId);
  if (!input.lines.length) throw new FoodOpsCommandError('Invoice requires at least one line');
  const lineKeys = new Set<string>();
  for (const line of input.lines) {
    assertNonNegativePacks(line.quantityPacks, 'invoice quantityPacks');
    if (!Number.isFinite(line.unitPriceMinor) || line.unitPriceMinor < 0 || !Number.isInteger(line.unitPriceMinor)) {
      throw new FoodOpsCommandError('Invalid invoice unit price');
    }
    if (!Number.isFinite(line.taxMinor) || line.taxMinor < 0 || !Number.isInteger(line.taxMinor)) {
      throw new FoodOpsCommandError('Invalid invoice tax');
    }
    if (!line.currency) throw new FoodOpsCommandError('Invoice line currency required');
    const key = `${line.purchaseOrderLineId ?? ''}:${line.description}:${line.quantityPacks}`;
    if (lineKeys.has(key)) throw new FoodOpsCommandError('Duplicated invoice lines rejected');
    lineKeys.add(key);
  }

  if (state.invoices.some((i) => i.documentHash === input.documentHash)) {
    const dup: SupplierInvoice = {
      id: nextId('INV'),
      propertyId: state.currentPropertyId,
      supplierId: input.supplierId,
      documentHash: input.documentHash,
      currency: input.lines[0]?.currency ?? 'EUR',
      businessDate: state.businessDate,
      lines: input.lines.map((l) => ({ ...l, id: nextId('INVL') })),
      extractionConfidenceMicro: input.extractionConfidenceMicro,
      matchResult: 'duplicate',
      purchaseOrderId: input.purchaseOrderId,
      goodsReceiptId: input.goodsReceiptId,
      financeApproved: false,
      status: 'exception',
      idempotencyKey: input.idempotencyKey,
    };
    state.invoices.push(dup);
    return dup;
  }

  const po = state.purchaseOrders.find((p) => p.id === input.purchaseOrderId);
  const gr = state.goodsReceipts.find((g) => g.id === input.goodsReceiptId);
  if (!po || !gr) throw new FoodOpsCommandError('PO or receipt missing for match');
  requireProperty(state, po.propertyId);
  if (gr.purchaseOrderId !== po.id) throw new FoodOpsCommandError('Receipt is not linked to purchase order');
  if (po.supplierId !== input.supplierId) throw new FoodOpsCommandError('Invoice supplier does not match PO');

  let matchResult: SupplierInvoice['matchResult'] = 'matched';
  const tolerance = input.quantityTolerancePacks ?? 0;

  if (input.extractionConfidenceMicro < toMicro(0.8)) {
    matchResult = 'low_confidence_review';
  }

  for (const line of input.lines) {
    const poLine = po.lines.find((l) => l.id === line.purchaseOrderLineId);
    const grLine = gr.lines.find((l) => l.purchaseOrderLineId === line.purchaseOrderLineId);
    if (!poLine || !grLine) {
      matchResult = 'quantity_mismatch';
      break;
    }
    if (line.currency !== poLine.currency) {
      matchResult = 'currency_mismatch';
      break;
    }
    if (Math.abs(line.quantityPacks - grLine.acceptedPacks) > tolerance) {
      matchResult = 'quantity_mismatch';
      break;
    }
    if (line.unitPriceMinor !== poLine.unitPriceMinor) {
      matchResult = 'price_mismatch';
      break;
    }
    const cumulative = cumulativeAcceptedPacks(state, po.id, poLine.id);
    if (cumulative < poLine.quantityPacks && matchResult === 'matched') {
      matchResult = 'partial_receipt_pending';
    }
  }

  const openReceiptExc = state.exceptions.some(
    (e) =>
      e.sourceDocumentIds.includes(po.id) &&
      e.type === 'RECEIPT_QTY_MISMATCH' &&
      e.state !== 'CLOSED' &&
      e.state !== 'RESOLVED'
  );

  const invoice: SupplierInvoice = {
    id: nextId('INV'),
    propertyId: state.currentPropertyId,
    supplierId: input.supplierId,
    documentHash: input.documentHash,
    currency: input.lines[0]?.currency ?? 'EUR',
    businessDate: state.businessDate,
    lines: input.lines.map((l) => ({ ...l, id: nextId('INVL') })),
    extractionConfidenceMicro: input.extractionConfidenceMicro,
    matchResult,
    purchaseOrderId: po.id,
    goodsReceiptId: gr.id,
    financeApproved: false,
    status: matchResult === 'matched' && !openReceiptExc ? 'staged' : 'exception',
    idempotencyKey: input.idempotencyKey,
  };

  if (invoice.status === 'exception') {
    state.exceptions.push({
      id: nextId('EXC'),
      type: 'INVOICE_MATCH_FAIL',
      severity: 'high',
      ownerRole: 'finance',
      dueAtUtc: state.clockUtc,
      state: 'OPEN',
      cause: `Match result=${matchResult}; openReceiptException=${openReceiptExc}`,
      evidenceRefs: [invoice.documentHash],
      sourceDocumentIds: [invoice.id, po.id, gr.id],
      propertyId: state.currentPropertyId,
      businessDate: state.businessDate,
      createdAtUtc: state.clockUtc,
      escalated: false,
    });
  }

  state.invoices.push(invoice);
  audit(state, 'match', 'SupplierInvoice', invoice.id, invoice.matchResult, input.idempotencyKey);
  return invoice;
}

export function approveInvoiceSimulated(state: FoodOpsState, invoiceId: string): SupplierInvoice {
  requireRole(state, ['finance', 'manager']);
  const inv = state.invoices.find((i) => i.id === invoiceId);
  if (!inv) throw new FoodOpsCommandError('Invoice not found');
  if (inv.status === 'exception' || inv.matchResult !== 'matched') {
    throw new FoodOpsCommandError('Unresolved invoice cannot auto-approve');
  }
  const openExc = state.exceptions.some(
    (e) =>
      e.sourceDocumentIds.includes(inv.id) &&
      e.state !== 'CLOSED' &&
      e.state !== 'RESOLVED'
  );
  if (openExc) throw new FoodOpsCommandError('Unresolved invoice cannot auto-approve');
  inv.financeApproved = true;
  inv.status = 'approved_simulated';
  state.approvals.push({
    id: nextId('APR'),
    entityType: 'SupplierInvoice',
    entityId: inv.id,
    action: 'finance_approve_simulated',
    role: state.currentRole,
    atUtc: state.clockUtc,
    notes: 'No bank payment executed',
  });
  return inv;
}

export function forecastBreakfast(
  state: FoodOpsState,
  covers: BreakfastCoverAggregate,
  safetyFactorMicro: number = toMicro(1.0)
): BreakfastForecast {
  const eligible = covers.adultCovers + Math.floor(covers.childCovers * 0.5);
  const lines = [];
  const standards = state.breakfastStandards.filter(
    (s) =>
      s.status === 'active' &&
      s.effectiveFrom <= covers.businessDate &&
      (!s.effectiveTo || s.effectiveTo >= covers.businessDate)
  );

  for (const standard of standards) {
    const product = state.products.find((p) => p.id === standard.productId);
    if (!product || product.status !== 'active') continue;

    const need = Math.round((eligible * standard.perCoverBaseMicro * safetyFactorMicro) / toMicro(1));
    const onHand = projectStockBaseMicro(state.movements, product.id, 'WH-MAIN', {
      includeTheoretical: true,
    });
    const inbound = inboundOutstandingBaseMicro(state, product.id);
    const suggestedNet = max0(need - onHand - inbound);
    const sp = state.supplierProducts.find(
      (s) => s.productId === product.id && s.status === 'active'
    );
    const supplierOk = sp
      ? state.suppliers.find((sup) => sup.id === sp.supplierId)?.status === 'active'
      : false;
    const suggestedPacks =
      sp && supplierOk && suggestedNet > 0
        ? roundUpToPacks(suggestedNet, sp.packSizeInBaseMicro, sp.moqPacks)
        : 0;
    lines.push({
      productId: product.id,
      needBaseMicro: need,
      projectedOnHandBaseMicro: onHand,
      inboundBaseMicro: inbound,
      suggestedNetBaseMicro: suggestedNet,
      suggestedPacks,
      packUnitId: sp?.packUnitId ?? 'U-PACK',
    });
  }

  const forecast: BreakfastForecast = {
    id: nextId('BF'),
    propertyId: covers.propertyId,
    businessDate: covers.businessDate,
    covers,
    lines,
    safetyFactorMicro,
    humanApproved: false,
  };
  state.breakfastForecasts.push(forecast);
  audit(state, 'forecast', 'BreakfastForecast', forecast.id, `covers=${eligible}`, forecast.id);
  return forecast;
}

/** Human approval of breakfast suggestions may create a draft PO — never auto-send. */
export function approveBreakfastSuggestionsAsDraftPo(
  state: FoodOpsState,
  forecastId: string,
  idempotencyKey: string
): PurchaseOrder | null {
  requireRole(state, ['procurement', 'manager']);
  const forecast = state.breakfastForecasts.find((f) => f.id === forecastId);
  if (!forecast) throw new FoodOpsCommandError('Forecast not found');
  forecast.humanApproved = true;
  const lines: Array<{
    productId: string;
    supplierProductId: string;
    quantityPacks: number;
    packUnitId: string;
    unitPriceMinor: number;
    currency: string;
  }> = [];
  for (const line of forecast.lines) {
    if (line.suggestedPacks <= 0) continue;
    const sp = state.supplierProducts.find(
      (s) => s.productId === line.productId && s.status === 'active'
    );
    if (!sp) continue;
    const price = state.prices.find((p) => p.supplierProductId === sp.id);
    lines.push({
      productId: line.productId,
      supplierProductId: sp.id,
      quantityPacks: line.suggestedPacks,
      packUnitId: sp.packUnitId,
      unitPriceMinor: price?.netPriceMinor ?? 0,
      currency: price?.currency ?? 'EUR',
    });
  }
  if (!lines.length) return null;
  const supplierId = state.supplierProducts.find((s) => s.id === lines[0].supplierProductId)!.supplierId;
  return createPurchaseOrder(state, { supplierId, lines, idempotencyKey });
}

export function startInventoryCount(
  state: FoodOpsState,
  locationId: string,
  productIds: string[]
): InventoryCount {
  requireRole(state, ['crew', 'manager']);
  requireLocation(state, locationId, state.currentPropertyId);
  const lines = productIds.map((productId) => {
    requireProduct(state, productId);
    return {
      id: nextId('ICL'),
      productId,
      expectedBaseMicro: projectStockBaseMicro(state.movements, productId, locationId, {
        includeTheoretical: false,
      }),
      countedBaseMicro: 0,
      unitId: 'U-EA',
    };
  });
  const count: InventoryCount = {
    id: nextId('IC'),
    propertyId: state.currentPropertyId,
    locationId,
    businessDate: state.businessDate,
    status: 'draft',
    lines,
  };
  state.counts.push(count);
  return count;
}

export function saveCountDraft(
  state: FoodOpsState,
  countId: string,
  counted: Array<{ productId: string; countedBaseMicro: number }>,
  offline = false
): InventoryCount {
  const count = state.counts.find((c) => c.id === countId);
  if (!count) throw new FoodOpsCommandError('Count not found');
  if (count.status === 'approved_posted') {
    throw new FoodOpsCommandError('Cannot edit posted count');
  }
  for (const c of counted) {
    if (!Number.isFinite(c.countedBaseMicro) || c.countedBaseMicro < 0 || !Number.isInteger(c.countedBaseMicro)) {
      throw new FoodOpsCommandError('countedBaseMicro must be a non-negative integer');
    }
    const line = count.lines.find((l) => l.productId === c.productId);
    if (line) line.countedBaseMicro = c.countedBaseMicro;
  }
  count.status = offline ? 'offline_unsynced' : 'synced_pending_approval';
  return count;
}

export function approveCountAdjustment(state: FoodOpsState, countId: string): InventoryCount {
  requireRole(state, ['manager']);
  const count = state.counts.find((c) => c.id === countId);
  if (!count) throw new FoodOpsCommandError('Count not found');
  if (count.status === 'approved_posted') {
    throw new FoodOpsCommandError('Count adjustments already posted');
  }
  if (count.status === 'offline_unsynced') {
    count.status = 'conflict';
    count.conflictNotes = 'Offline draft must sync/validate before approval';
    throw new FoodOpsCommandError(count.conflictNotes);
  }
  if (count.status !== 'synced_pending_approval' && count.status !== 'draft') {
    throw new FoodOpsCommandError(`Invalid count transition from ${count.status}`);
  }
  if (count.status === 'draft') {
    throw new FoodOpsCommandError('Reconcile/sync count before posting adjustments');
  }

  const adjustmentIds: string[] = [];
  for (const line of count.lines) {
    const variance = line.countedBaseMicro - line.expectedBaseMicro;
    if (variance === 0) continue;
    const movId = nextId('MOV');
    state.movements.push({
      id: movId,
      propertyId: count.propertyId,
      locationId: count.locationId,
      productId: line.productId,
      type: 'count_adjustment',
      quantityBaseMicro: variance,
      unitId: line.unitId,
      businessDate: count.businessDate,
      occurredAtUtc: state.clockUtc,
      correlationId: count.id,
      sourceDocumentId: count.id,
      reason: 'Manager-approved count adjustment',
    });
    adjustmentIds.push(movId);
  }
  count.status = 'approved_posted';
  count.approvedByRole = state.currentRole;
  count.postedAdjustmentIds = adjustmentIds;
  return count;
}

export function acknowledgeException(state: FoodOpsState, exceptionId: string): FoodOpsException {
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  if (ex.state === 'OPEN' || ex.state === 'REOPENED') ex.state = 'ACKNOWLEDGED';
  return ex;
}

export function startExceptionWork(state: FoodOpsState, exceptionId: string): FoodOpsException {
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  if (ex.state === 'ACKNOWLEDGED' || ex.state === 'REOPENED') ex.state = 'IN_PROGRESS';
  return ex;
}

export function resolveException(
  state: FoodOpsState,
  exceptionId: string,
  cause: string,
  resolution: string,
  evidenceRef?: string
): FoodOpsException {
  requireRole(state, ['manager', 'finance', 'procurement']);
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  ex.cause = cause;
  ex.resolution = resolution;
  if (evidenceRef) ex.evidenceRefs.push(evidenceRef);
  ex.state = 'RESOLVED';
  return ex;
}

export function closeException(state: FoodOpsState, exceptionId: string): FoodOpsException {
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  if (ex.state !== 'RESOLVED') throw new FoodOpsCommandError('Resolve before close');
  ex.state = 'CLOSED';
  return ex;
}

export function reopenException(state: FoodOpsState, exceptionId: string): FoodOpsException {
  requireRole(state, ['manager', 'finance', 'procurement']);
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  if (ex.state !== 'CLOSED' && ex.state !== 'RESOLVED') {
    throw new FoodOpsCommandError('Only resolved/closed exceptions can reopen');
  }
  ex.state = 'REOPENED';
  return ex;
}

export function escalateException(state: FoodOpsState, exceptionId: string): FoodOpsException {
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  ex.escalated = true;
  audit(state, 'escalate', 'Exception', ex.id, 'Escalation flag set (derived overdue simulation)', ex.id);
  return ex;
}

export function retryOutboxNotification(state: FoodOpsState, outboxId: string): void {
  const n = state.outbox.find((o) => o.id === outboxId);
  if (!n) throw new FoodOpsCommandError('Outbox item not found');
  if (n.state === 'failed' || n.state === 'pending') {
    n.state = 'sent_simulated';
    n.lastError = undefined;
  }
}

export function failOutboxNotification(state: FoodOpsState, outboxId: string, error: string): void {
  const n = state.outbox.find((o) => o.id === outboxId);
  if (!n) throw new FoodOpsCommandError('Outbox item not found');
  n.state = 'failed';
  n.lastError = error;
}

export function replayQuarantinedEvent(state: FoodOpsState, eventId: string): void {
  requireRole(state, ['manager', 'platform_admin']);
  const ev = state.integrationEvents.find((e) => e.id === eventId);
  if (!ev) throw new FoodOpsCommandError('Integration event not found');
  if (ev.state !== 'quarantined' && ev.state !== 'failed') {
    throw new FoodOpsCommandError('Only quarantined/failed events can replay');
  }
  ev.retryCount += 1;
  ev.state = 'retrying';
  audit(state, 'replay', 'IntegrationEvent', ev.id, 'Controlled replay requested', ev.correlationId);
}

export function setRole(state: FoodOpsState, role: FoodOpsRole): void {
  state.currentRole = role;
  audit(state, 'switch_role', 'Session', role, `Simulation role=${role}`, 'ROLE');
}

export function upsertProduct(
  state: FoodOpsState,
  input: { id?: string; sku: string; name: string; category: string; baseUnitId: string; status: 'active' | 'inactive' }
): Product {
  requireRole(state, ['manager', 'platform_admin', 'procurement']);
  requireUnit(state, input.baseUnitId);
  if (input.id) {
    const existing = state.products.find((p) => p.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Product not found');
    existing.sku = input.sku;
    existing.name = input.name;
    existing.category = input.category;
    existing.baseUnitId = input.baseUnitId;
    existing.status = input.status;
    return existing;
  }
  const product: Product = {
    id: nextId('PRD'),
    sku: input.sku,
    name: input.name,
    category: input.category,
    baseUnitId: input.baseUnitId,
    status: input.status,
  };
  state.products.push(product);
  return product;
}

export function upsertSupplier(
  state: FoodOpsState,
  input: {
    id?: string;
    code: string;
    name: string;
    status: 'active' | 'inactive';
    defaultLeadTimeDays: number;
  }
): Supplier {
  requireRole(state, ['manager', 'platform_admin', 'procurement']);
  if (input.defaultLeadTimeDays < 0 || !Number.isInteger(input.defaultLeadTimeDays)) {
    throw new FoodOpsCommandError('Lead time must be a non-negative integer');
  }
  if (input.id) {
    const existing = state.suppliers.find((s) => s.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Supplier not found');
    Object.assign(existing, {
      code: input.code,
      name: input.name,
      status: input.status,
      defaultLeadTimeDays: input.defaultLeadTimeDays,
    });
    return existing;
  }
  const supplier: Supplier = {
    id: nextId('SUP'),
    code: input.code,
    name: input.name,
    status: input.status,
    defaultLeadTimeDays: input.defaultLeadTimeDays,
  };
  state.suppliers.push(supplier);
  return supplier;
}

export function upsertSupplierProduct(
  state: FoodOpsState,
  input: Omit<SupplierProduct, 'id'> & { id?: string }
): SupplierProduct {
  requireRole(state, ['manager', 'platform_admin', 'procurement']);
  requireSupplier(state, input.supplierId);
  requireProduct(state, input.productId);
  requireUnit(state, input.packUnitId);
  if (input.id) {
    const existing = state.supplierProducts.find((s) => s.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Supplier product not found');
    Object.assign(existing, input);
    return existing;
  }
  const sp: SupplierProduct = { ...input, id: nextId('SP') };
  state.supplierProducts.push(sp);
  return sp;
}

export function addPriceHistory(
  state: FoodOpsState,
  input: Omit<PriceHistoryEntry, 'id'>
): PriceHistoryEntry {
  requireRole(state, ['manager', 'finance', 'procurement']);
  if (!state.supplierProducts.some((s) => s.id === input.supplierProductId)) {
    throw new FoodOpsCommandError('Supplier product missing for price');
  }
  const entry: PriceHistoryEntry = { ...input, id: nextId('PRC') };
  state.prices.push(entry);
  return entry;
}

export function upsertRecipe(
  state: FoodOpsState,
  input: { id?: string; code: string; name: string; status: 'active' | 'inactive' }
): Recipe {
  requireRole(state, ['manager', 'platform_admin']);
  if (input.id) {
    const existing = state.recipes.find((r) => r.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Recipe not found');
    Object.assign(existing, input);
    return existing;
  }
  const recipe: Recipe = { id: nextId('RCP'), ...input };
  state.recipes.push(recipe);
  return recipe;
}

export function addRecipeVersion(
  state: FoodOpsState,
  input: Omit<RecipeVersion, 'id'>
): RecipeVersion {
  requireRole(state, ['manager', 'platform_admin']);
  if (!state.recipes.some((r) => r.id === input.recipeId)) {
    throw new FoodOpsCommandError('Recipe missing');
  }
  for (const ing of input.ingredients) requireProduct(state, ing.productId);
  const version: RecipeVersion = { ...input, id: nextId('RCPV') };
  state.recipeVersions.push(version);
  return version;
}

export function upsertPosMapping(
  state: FoodOpsState,
  input: Omit<PosRecipeMapping, 'id'> & { id?: string }
): PosRecipeMapping {
  requireRole(state, ['manager', 'platform_admin']);
  if (!state.posItems.some((p) => p.id === input.posItemId)) {
    throw new FoodOpsCommandError('POS item missing');
  }
  if (!state.recipeVersions.some((v) => v.id === input.recipeVersionId)) {
    throw new FoodOpsCommandError('Recipe version missing');
  }
  if (input.id) {
    const existing = state.posMappings.find((m) => m.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Mapping not found');
    Object.assign(existing, input);
    return existing;
  }
  const mapping: PosRecipeMapping = { ...input, id: nextId('MAP') };
  state.posMappings.push(mapping);
  return mapping;
}

export function upsertBreakfastStandard(
  state: FoodOpsState,
  input: Omit<BreakfastConsumptionStandard, 'id'> & { id?: string }
): BreakfastConsumptionStandard {
  requireRole(state, ['manager', 'procurement', 'platform_admin']);
  requireProduct(state, input.productId);
  if (input.perCoverBaseMicro <= 0) {
    throw new FoodOpsCommandError('perCoverBaseMicro must be positive');
  }
  if (input.id) {
    const existing = state.breakfastStandards.find((b) => b.id === input.id);
    if (!existing) throw new FoodOpsCommandError('Standard not found');
    Object.assign(existing, input);
    return existing;
  }
  const standard: BreakfastConsumptionStandard = { ...input, id: nextId('BCS') };
  state.breakfastStandards.push(standard);
  return standard;
}

export function assignExceptionOwner(
  state: FoodOpsState,
  exceptionId: string,
  ownerRole: FoodOpsRole
): FoodOpsException {
  requireRole(state, ['manager', 'platform_admin']);
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  ex.ownerRole = ownerRole;
  audit(state, 'assign_owner', 'Exception', ex.id, `owner=${ownerRole}`, ex.id);
  return ex;
}

export function reconcileIntegrationEvent(state: FoodOpsState, eventId: string): void {
  requireRole(state, ['manager', 'platform_admin']);
  const ev = state.integrationEvents.find((e) => e.id === eventId);
  if (!ev) throw new FoodOpsCommandError('Integration event not found');
  if (ev.state !== 'retrying' && ev.state !== 'quarantined' && ev.state !== 'validated') {
    throw new FoodOpsCommandError('Event not eligible for reconciliation');
  }
  ev.state = 'applied';
  ev.lastError = undefined;
  audit(state, 'reconcile', 'IntegrationEvent', ev.id, 'Marked applied after controlled review', ev.correlationId);
}
