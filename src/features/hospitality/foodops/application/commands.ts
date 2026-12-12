import { hashPayload, nextId } from '../domain/ids';
import { projectStockBaseMicro } from '../domain/inventoryMath';
import {
  max0,
  packsToBaseMicro,
  roundUpToPacks,
  toMicro,
} from '../domain/quantities';
import type {
  BreakfastCoverAggregate,
  BreakfastForecast,
  FoodOpsException,
  FoodOpsRole,
  FoodOpsState,
  GoodsReceipt,
  InventoryCount,
  InventoryMovement,
  PurchaseOrder,
  SupplierInvoice,
  TheoreticalConsumptionEntry,
} from '../domain/types';

export class FoodOpsCommandError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FoodOpsCommandError';
  }
}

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

/** Create draft purchase order. */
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
  const existing = findPoByIdempotency(state, input.idempotencyKey);
  if (existing) {
    const normalize = (lines: Array<{ productId: string; supplierProductId: string; quantityPacks: number; unitPriceMinor: number; currency: string }>) =>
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
  // FL-04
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

/**
 * Atomic goods receipt. On failure mid-way, no movements/receipt persist.
 * T01: order 48 accept 42 → +42 only; exception for 6.
 * T03: failure on third line → zero partial postings.
 */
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
    /** Inject failure after N successful line applications (0-based). */
    failAfterLineIndex?: number;
  }
): GoodsReceipt {
  requireRole(state, ['crew', 'manager', 'procurement']);

  const existing = state.goodsReceipts.find((g) => g.idempotencyKey === input.idempotencyKey);
  if (existing) {
    return existing;
  }

  const po = state.purchaseOrders.find((p) => p.id === input.purchaseOrderId);
  if (!po) throw new FoodOpsCommandError('PO not found');
  requireProperty(state, po.propertyId);
  if (!['approved', 'sent_simulated', 'partially_received'].includes(po.status)) {
    throw new FoodOpsCommandError('PO not receivable');
  }

  // Work on a clone of movement/exception arrays for atomicity simulation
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

      const shortfall = poLine.quantityPacks - lineIn.acceptedPacks;
      if (shortfall > 0) {
        pendingExceptions.push({
          id: nextId('EXC'),
          type: 'RECEIPT_QTY_MISMATCH',
          severity: 'medium',
          ownerRole: 'procurement',
          dueAtUtc: state.clockUtc,
          state: 'OPEN',
          cause: `Ordered ${poLine.quantityPacks}, accepted ${lineIn.acceptedPacks}, shortfall ${shortfall}`,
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

    // Commit atomically
    state.movements.push(...pendingMovements);
    state.exceptions.push(...pendingExceptions);
    state.goodsReceipts.push(receipt);

    const anyShort = receiptLines.some((l) => l.acceptedPacks < l.orderedPacks);
    po.status = anyShort ? 'partially_received' : 'closed';
    po.version += 1;

    audit(state, 'post', 'GoodsReceipt', receipt.id, 'Receipt posted', input.idempotencyKey);
    return receipt;
  } catch (err) {
    // Rollback: nothing committed above on throw before push — ensure no partial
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
  }
): void {
  requireRole(state, ['crew', 'manager']);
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
  if (input.fromLocationId === input.toLocationId) {
    throw new FoodOpsCommandError('Transfer source and destination must differ');
  }
  const onHand = projectStockBaseMicro(state.movements, input.productId, input.fromLocationId);
  if (onHand < input.quantityBaseMicro) {
    throw new FoodOpsCommandError('Insufficient stock for transfer');
  }
  const corr = input.idempotencyKey;
  state.movements.push({
    id: nextId('MOV'),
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
    id: nextId('MOV'),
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

  if (state.posSales.some((s) => s.externalId === input.externalId)) {
    // idempotent replay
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
    if (original) {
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
    }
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
    if (grLine.acceptedPacks < poLine.quantityPacks && matchResult === 'matched') {
      matchResult = 'partial_receipt_pending';
    }
  }

  // Open receipt exceptions block auto-approval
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
  for (const product of state.products) {
    // per-cover coefficients from scenario defaults (documented as synthetic params, not operational standards)
    const perCover =
      product.id === 'PRD-EGG' ? toMicro(2) : product.id === 'PRD-BREAD' ? toMicro(1) : product.id === 'PRD-MILK' ? toMicro(0.2) : 0;
    if (perCover === 0) continue;
    const need = Math.round((eligible * perCover * safetyFactorMicro) / toMicro(1));
    const onHand = projectStockBaseMicro(state.movements, product.id, 'WH-MAIN', {
      includeTheoretical: true,
    });
    const inbound = state.purchaseOrders
      .filter((p) => ['approved', 'sent_simulated'].includes(p.status))
      .flatMap((p) => p.lines)
      .filter((l) => l.productId === product.id)
      .reduce((sum, l) => {
        const sp = state.supplierProducts.find((s) => s.id === l.supplierProductId);
        return sum + (sp ? packsToBaseMicro(l.quantityPacks, sp.packSizeInBaseMicro) : 0);
      }, 0);
    const suggestedNet = max0(need - onHand - inbound);
    const sp = state.supplierProducts.find((s) => s.productId === product.id);
    const suggestedPacks = sp
      ? roundUpToPacks(suggestedNet, sp.packSizeInBaseMicro, sp.moqPacks)
      : 0;
    lines.push({
      productId: product.id,
      needBaseMicro: need,
      projectedOnHandBaseMicro: onHand,
      inboundBaseMicro: inbound,
      suggestedNetBaseMicro: suggestedNet,
      suggestedPacks: suggestedNet > 0 ? suggestedPacks : 0,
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
  // Reservations never post physical stock
  audit(state, 'forecast', 'BreakfastForecast', forecast.id, `covers=${eligible}`, forecast.id);
  return forecast;
}

export function startInventoryCount(
  state: FoodOpsState,
  locationId: string,
  productIds: string[]
): InventoryCount {
  requireRole(state, ['crew', 'manager']);
  const lines = productIds.map((productId) => ({
    id: nextId('ICL'),
    productId,
    expectedBaseMicro: projectStockBaseMicro(state.movements, productId, locationId, {
      includeTheoretical: false,
    }),
    countedBaseMicro: 0,
    unitId: 'U-EA',
  }));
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
  for (const c of counted) {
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
  if (count.status === 'offline_unsynced') {
    count.status = 'conflict';
    count.conflictNotes = 'Offline draft must sync/validate before approval';
    throw new FoodOpsCommandError(count.conflictNotes);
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

export function resolveException(
  state: FoodOpsState,
  exceptionId: string,
  cause: string,
  resolution: string
): FoodOpsException {
  requireRole(state, ['manager', 'finance', 'procurement']);
  const ex = state.exceptions.find((e) => e.id === exceptionId);
  if (!ex) throw new FoodOpsCommandError('Exception not found');
  ex.cause = cause;
  ex.resolution = resolution;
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

export function setRole(state: FoodOpsState, role: FoodOpsRole): void {
  state.currentRole = role;
  audit(state, 'switch_role', 'Session', role, `Simulation role=${role}`, 'ROLE');
}
