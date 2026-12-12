/**
 * FoodOps 365 — transactional domain types (reference implementation).
 * Synthetic / local only. Not a live Microsoft Dataverse schema.
 */

export type FoodOpsRole =
  | 'crew'
  | 'manager'
  | 'finance'
  | 'procurement'
  | 'platform_admin'
  | 'viewer';

export type EntityStatus = 'active' | 'inactive';

export interface Property {
  id: string;
  code: string;
  name: string;
  timezone: string;
  currency: string;
}

export interface CostCenter {
  id: string;
  propertyId: string;
  code: string;
  name: string;
}

export interface WarehouseOutlet {
  id: string;
  propertyId: string;
  code: string;
  name: string;
  kind: 'warehouse' | 'outlet';
}

export interface UnitOfMeasure {
  id: string;
  code: string;
  name: string;
  dimension: 'mass' | 'volume' | 'count' | 'pack';
}

export interface UnitConversion {
  id: string;
  fromUnitId: string;
  toUnitId: string;
  /** Multiply from → to using fixed-point micro-units (1e6). */
  factorMicro: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  baseUnitId: string;
  gtin?: string;
  status: EntityStatus;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  status: EntityStatus;
  defaultLeadTimeDays: number;
}

export interface SupplierProduct {
  id: string;
  supplierId: string;
  productId: string;
  packUnitId: string;
  packSizeInBaseMicro: number;
  moqPacks: number;
  cutoffHourLocal: number;
  leadTimeDays: number;
  status: EntityStatus;
}

export interface PriceHistoryEntry {
  id: string;
  supplierProductId: string;
  currency: string;
  /** Net price in minor currency units per pack. */
  netPriceMinor: number;
  taxCategory: string;
  validFrom: string;
  validTo?: string;
}

export interface Recipe {
  id: string;
  code: string;
  name: string;
  status: EntityStatus;
}

export interface RecipeIngredient {
  productId: string;
  quantityBaseMicro: number;
  yieldFactorMicro: number;
  lossFactorMicro: number;
}

export interface RecipeVersion {
  id: string;
  recipeId: string;
  version: number;
  effectiveFrom: string;
  effectiveTo?: string;
  ingredients: RecipeIngredient[];
}

export interface PosItem {
  id: string;
  externalId: string;
  name: string;
  outletId: string;
  status: EntityStatus;
}

export interface PosRecipeMapping {
  id: string;
  posItemId: string;
  recipeId: string;
  recipeVersionId: string;
  effectiveFrom: string;
  effectiveTo?: string;
}

export type PurchaseOrderStatus =
  | 'draft'
  | 'submitted'
  | 'approved'
  | 'rejected'
  | 'sent_simulated'
  | 'partially_received'
  | 'closed'
  | 'cancelled';

export interface PurchaseOrderLine {
  id: string;
  productId: string;
  supplierProductId: string;
  quantityPacks: number;
  packUnitId: string;
  unitPriceMinor: number;
  currency: string;
}

export interface PurchaseOrder {
  id: string;
  propertyId: string;
  supplierId: string;
  status: PurchaseOrderStatus;
  businessDate: string;
  lines: PurchaseOrderLine[];
  idempotencyKey: string;
  approvedByRole?: FoodOpsRole;
  sentAt?: string;
  createdAt: string;
  version: number;
}

export interface GoodsReceiptLine {
  id: string;
  purchaseOrderLineId: string;
  productId: string;
  orderedPacks: number;
  acceptedPacks: number;
  rejectedPacks: number;
  unitId: string;
}

export interface GoodsReceipt {
  id: string;
  purchaseOrderId: string;
  propertyId: string;
  warehouseId: string;
  businessDate: string;
  status: 'posted' | 'failed_rolled_back';
  lines: GoodsReceiptLine[];
  idempotencyKey: string;
  postedAt: string;
  version: number;
}

export type InventoryMovementType =
  | 'opening'
  | 'receipt'
  | 'transfer_out'
  | 'transfer_in'
  | 'waste'
  | 'count_adjustment'
  | 'theoretical_consumption'
  | 'consumption_reversal';

export interface InventoryMovement {
  id: string;
  propertyId: string;
  locationId: string;
  productId: string;
  type: InventoryMovementType;
  quantityBaseMicro: number;
  unitId: string;
  businessDate: string;
  occurredAtUtc: string;
  reason?: string;
  sourceDocumentId?: string;
  correlationId: string;
  compensatingForId?: string;
}

export interface InventoryCountLine {
  id: string;
  productId: string;
  expectedBaseMicro: number;
  countedBaseMicro: number;
  unitId: string;
}

export type InventoryCountStatus =
  | 'draft'
  | 'offline_unsynced'
  | 'synced_pending_approval'
  | 'conflict'
  | 'approved_posted'
  | 'cancelled';

export interface InventoryCount {
  id: string;
  propertyId: string;
  locationId: string;
  businessDate: string;
  status: InventoryCountStatus;
  lines: InventoryCountLine[];
  conflictNotes?: string;
  approvedByRole?: FoodOpsRole;
  postedAdjustmentIds?: string[];
}

export interface WasteEvent {
  id: string;
  propertyId: string;
  locationId: string;
  productId: string;
  quantityBaseMicro: number;
  unitId: string;
  reason: string;
  businessDate: string;
  evidenceRef?: string;
  costMinor?: number;
  currency?: string;
  postedAt: string;
  idempotencyKey: string;
}

export type IntegrationEventState =
  | 'received'
  | 'validated'
  | 'applied'
  | 'retrying'
  | 'quarantined'
  | 'failed';

export interface IntegrationEvent {
  id: string;
  source: 'pms' | 'pos' | 'document' | 'supplier' | 'internal';
  eventType: string;
  externalId: string;
  payloadHash: string;
  payload: Record<string, unknown>;
  state: IntegrationEventState;
  retryCount: number;
  correlationId: string;
  businessDate: string;
  receivedAtUtc: string;
  lastError?: string;
}

export type ExceptionState =
  | 'OPEN'
  | 'ACKNOWLEDGED'
  | 'IN_PROGRESS'
  | 'WAITING_EXTERNAL'
  | 'RESOLVED'
  | 'CLOSED'
  | 'REOPENED';

export type ExceptionSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface FoodOpsException {
  id: string;
  type: string;
  severity: ExceptionSeverity;
  ownerRole: FoodOpsRole;
  dueAtUtc: string;
  state: ExceptionState;
  cause?: string;
  resolution?: string;
  evidenceRefs: string[];
  sourceDocumentIds: string[];
  propertyId: string;
  businessDate: string;
  createdAtUtc: string;
  escalated: boolean;
}

export interface InvoiceLine {
  id: string;
  productId?: string;
  description: string;
  quantityPacks: number;
  unitPriceMinor: number;
  taxMinor: number;
  currency: string;
  purchaseOrderLineId?: string;
  goodsReceiptLineId?: string;
}

export type InvoiceMatchResult =
  | 'matched'
  | 'quantity_mismatch'
  | 'price_mismatch'
  | 'tax_mismatch'
  | 'currency_mismatch'
  | 'duplicate'
  | 'partial_receipt_pending'
  | 'low_confidence_review';

export interface SupplierInvoice {
  id: string;
  propertyId: string;
  supplierId: string;
  documentHash: string;
  currency: string;
  businessDate: string;
  lines: InvoiceLine[];
  extractionConfidenceMicro: number;
  matchResult: InvoiceMatchResult;
  purchaseOrderId?: string;
  goodsReceiptId?: string;
  financeApproved: boolean;
  status: 'staged' | 'exception' | 'approved_simulated' | 'rejected';
  idempotencyKey: string;
}

export interface PosSaleEvent {
  id: string;
  externalId: string;
  posItemId: string;
  outletId: string;
  quantity: number;
  businessDate: string;
  occurredAtUtc: string;
  cancelled: boolean;
  cancelsExternalId?: string;
  recipeVersionIdApplied?: string;
}

export interface TheoreticalConsumptionEntry {
  id: string;
  productId: string;
  quantityBaseMicro: number;
  sourceSaleEventId: string;
  recipeVersionId: string;
  businessDate: string;
  reversedById?: string;
}

export interface BreakfastCoverAggregate {
  propertyId: string;
  businessDate: string;
  service: 'breakfast';
  adultCovers: number;
  childCovers: number;
  source: 'pms_aggregate' | 'official_report_equivalent';
  generatedAtUtc: string;
}

/** Versioned per-cover ingredient standard (synthetic; not operational hotel standard). */
export interface BreakfastConsumptionStandard {
  id: string;
  productId: string;
  /** Base micro-units per eligible adult-equivalent cover. */
  perCoverBaseMicro: number;
  version: number;
  effectiveFrom: string;
  effectiveTo?: string;
  status: EntityStatus;
}

export interface BreakfastForecastLine {
  productId: string;
  needBaseMicro: number;
  projectedOnHandBaseMicro: number;
  inboundBaseMicro: number;
  suggestedNetBaseMicro: number;
  suggestedPacks: number;
  packUnitId: string;
}

export interface BreakfastForecast {
  id: string;
  propertyId: string;
  businessDate: string;
  covers: BreakfastCoverAggregate;
  lines: BreakfastForecastLine[];
  safetyFactorMicro: number;
  humanApproved: boolean;
}

export interface ApprovalRecord {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  role: FoodOpsRole;
  atUtc: string;
  notes?: string;
}

export interface AuditEvent {
  id: string;
  atUtc: string;
  actorRole: FoodOpsRole;
  action: string;
  entityType: string;
  entityId: string;
  detail: string;
  correlationId: string;
}

export interface OutboxNotification {
  id: string;
  channel: 'teams_simulated' | 'outlook_simulated' | 'internal';
  payload: Record<string, unknown>;
  state: 'pending' | 'sent_simulated' | 'failed' | 'retried';
  correlationId: string;
  createdAtUtc: string;
  lastError?: string;
}

export interface RuleDefinition {
  id: string;
  code: string;
  description: string;
  severity: ExceptionSeverity;
  enabled: boolean;
}

export interface FoodOpsSnapshotMeta {
  schemaVersion: string;
  seed: number;
  scenario: string;
  createdAtUtc: string;
  simulationLabel: string;
}

export interface FoodOpsState {
  meta: FoodOpsSnapshotMeta;
  currentRole: FoodOpsRole;
  currentPropertyId: string;
  businessDate: string;
  clockUtc: string;
  properties: Property[];
  costCenters: CostCenter[];
  locations: WarehouseOutlet[];
  units: UnitOfMeasure[];
  conversions: UnitConversion[];
  products: Product[];
  suppliers: Supplier[];
  supplierProducts: SupplierProduct[];
  prices: PriceHistoryEntry[];
  recipes: Recipe[];
  recipeVersions: RecipeVersion[];
  posItems: PosItem[];
  posMappings: PosRecipeMapping[];
  purchaseOrders: PurchaseOrder[];
  goodsReceipts: GoodsReceipt[];
  movements: InventoryMovement[];
  counts: InventoryCount[];
  wasteEvents: WasteEvent[];
  integrationEvents: IntegrationEvent[];
  exceptions: FoodOpsException[];
  invoices: SupplierInvoice[];
  posSales: PosSaleEvent[];
  theoreticalConsumption: TheoreticalConsumptionEntry[];
  breakfastForecasts: BreakfastForecast[];
  breakfastStandards: BreakfastConsumptionStandard[];
  approvals: ApprovalRecord[];
  auditTrail: AuditEvent[];
  outbox: OutboxNotification[];
  rules: RuleDefinition[];
  /** Fingerprints of successful idempotent command payloads by key. */
  idempotencyRecords: Array<{ key: string; payloadHash: string; entityType: string; entityId: string }>;
}
