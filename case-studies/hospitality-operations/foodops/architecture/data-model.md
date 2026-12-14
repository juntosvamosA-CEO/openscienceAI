# Data Model — FoodOps 365

> **Document ID:** FOPS-ARCH-003 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference data model documentation.  
> **Authoritative source:** `src/features/hospitality/foodops/domain/types.ts`

---

## 1. Overview

The FoodOps data model comprises approximately 30 entity types organized into five functional domains: organizational structure, master data, operational transactions, control and governance, and integration. All entities are defined as TypeScript interfaces in the authoritative source file.

**Key conventions:**
- **Quantities** are stored in base micro-units (× 10⁶) to avoid fractional rounding in unit conversions.
- **Monetary amounts** are stored as integer minor units (cents) to eliminate IEEE-754 floating-point drift (ADR-0001).
- **Timestamps** are UTC ISO-8601 strings with an explicit `businessDate` field for operational-day alignment.
- **IDs** are string identifiers, typically prefixed by entity type (e.g., `PO-001`, `GR-001`).

---

## 2. Entity Catalog

### 2.1 Organizational Structure

| Entity | Description | Key Fields | Relations |
|--------|------------|------------|-----------|
| **Property** | Hospitality property (hotel, serviced apartment) | id, name, timezone | Parent of cost centers |
| **CostCenter** | Operational cost center within a property | id, propertyId, name, type | Belongs to Property |
| **Warehouse** | Physical storage location | id, propertyId, name | Belongs to Property |
| **Outlet** | POS outlet (restaurant, bar, room service) | id, propertyId, name | Belongs to Property |

### 2.2 Master Data

| Entity | Description | Key Fields | Relations |
|--------|------------|------------|-----------|
| **Product** | Stocked item (food, beverage, supply) | id, name, category, baseUnit, active | Referenced by all operational entities |
| **UnitConversion** | Conversion factor between units | fromUnit, toUnit, factor | Used in quantity normalization |
| **Supplier** | External supplier | id, name, contactInfo, active | Parent of SupplierProduct |
| **SupplierProduct** | Supplier-specific product offering | supplierId, productId, supplierSku, packSize, minOrderQty | Links Supplier to Product |
| **PriceHistory** | Historical price records per supplier-product | supplierProductId, effectiveDate, pricePerUnit (integer cents) | Time-series pricing |
| **Recipe** | Recipe definition linking POS items to ingredients | id, name, active | Parent of RecipeVersion |
| **RecipeVersion** | Versioned recipe with ingredient list | recipeId, version, effectiveDate | Parent of RecipeIngredient |
| **RecipeIngredient** | Single ingredient within a recipe version | recipeVersionId, productId, quantity (micro-units), unit | Links to Product |
| **POSItem** | POS menu item | id, name, outletId | Belongs to Outlet |
| **POSMapping** | Maps POS item to recipe | posItemId, recipeId | Links POSItem to Recipe |

### 2.3 Operational Transactions

| Entity | Description | Key Fields | Relations |
|--------|------------|------------|-----------|
| **PurchaseOrder** | Procurement order to supplier | id, supplierId, status, createdBy, businessDate | Parent of PurchaseOrderLine |
| **PurchaseOrderLine** | Line item on a PO | purchaseOrderId, productId, orderedQty, unit, unitPrice | Links to Product |
| **GoodsReceipt** | Delivery receipt posting | id, purchaseOrderId, receivedBy, businessDate | Parent of GoodsReceiptLine |
| **GoodsReceiptLine** | Line item on a receipt | goodsReceiptId, purchaseOrderLineId, receivedQty, acceptedQty | Links to PO line |
| **InventoryMovement** | Ledger entry for stock change | id, productId, warehouseId, type, quantity (signed), businessDate | Types: receipt, transfer_in, transfer_out, adjustment, waste, consumption |
| **InventoryCount** | Physical count session | id, warehouseId, status, countedBy, approvedBy | Parent of counted items |
| **WasteEvent** | Recorded waste | id, productId, quantity, reason, evidence, costAmount (cents) | Links to Product |
| **TheoreticalConsumption** | POS-driven consumption entry | id, saleId, productId, quantity, recipeVersionId | Links to RecipeVersion |
| **Invoice** | Supplier invoice for three-way match | id, supplierId, purchaseOrderId, totalAmount (cents), status | Links to PO and GR |
| **BreakfastForecast** | Forecast output for a service date | id, serviceDate, totalCovers, suggestions[] | Read-only output |

### 2.4 Control and Governance

| Entity | Description | Key Fields | Relations |
|--------|------------|------------|-----------|
| **Exception** | Operational exception requiring resolution | id, type, status, ownerId, dueDate, evidence[], relatedEntityId | Lifecycle FSM |
| **Approval** | Governance approval record | id, entityType, entityId, approvedBy, timestamp, decision | Links to any approvable entity |
| **Audit** | Audit trail entry | id, actor, action, entityType, entityId, timestamp, details | Universal audit |
| **RuleDefinition** | Configurable business rule | id, name, type, parameters, active | Referenced by domain commands |

### 2.5 Integration

| Entity | Description | Key Fields | Relations |
|--------|------------|------------|-----------|
| **IntegrationEvent** | Inbound event from external system | id, source, eventType, payload, status, processedAt | Processed or quarantined |
| **Outbox** | Outbound notification queue entry | id, channel, payload, status, lastAttempt, retryCount | Dispatched independently of domain |

---

## 3. Entity Relationship Summary

```mermaid
erDiagram
    Property ||--o{ CostCenter : contains
    Property ||--o{ Warehouse : contains
    Property ||--o{ Outlet : contains
    
    Supplier ||--o{ SupplierProduct : offers
    Product ||--o{ SupplierProduct : available_from
    SupplierProduct ||--o{ PriceHistory : priced_at
    
    Recipe ||--o{ RecipeVersion : versioned_as
    RecipeVersion ||--o{ RecipeIngredient : contains
    RecipeIngredient }o--|| Product : uses
    
    POSItem }o--|| Outlet : belongs_to
    POSItem ||--o| POSMapping : mapped_via
    POSMapping }o--|| Recipe : references
    
    PurchaseOrder ||--o{ PurchaseOrderLine : contains
    PurchaseOrder }o--|| Supplier : from
    PurchaseOrderLine }o--|| Product : for
    
    GoodsReceipt }o--|| PurchaseOrder : receives
    GoodsReceipt ||--o{ GoodsReceiptLine : contains
    
    InventoryMovement }o--|| Product : affects
    InventoryMovement }o--|| Warehouse : at
    
    TheoreticalConsumption }o--|| RecipeVersion : based_on
    TheoreticalConsumption }o--|| Product : consumes
    
    Invoice }o--|| PurchaseOrder : matches
    Invoice }o--|| Supplier : from
    
    Exception }o--o| Product : related_to
```

---

## 4. Data Integrity Rules

| Rule | Enforcement | Evidence |
|------|------------|----------|
| Monetary amounts in integer cents only | TypeScript type constraints + ADR-0001 | `EVID-HOSP-002` |
| Quantities in base micro-units | Type definition convention | Data dictionary |
| Receipt quantity ≤ PO line outstanding | Domain command guard | `EVID-FOPS-007` |
| Idempotent command execution | External ID + payload hash check | `EVID-FOPS-007` |
| Count session approved at most once | Status transition guard | `EVID-FOPS-007` |
| Recipe version preserved on cancellation | Cancel references original sale's version | `EVID-FOPS-002` |
| Forecast does not post movements | Read-only computation | `EVID-FOPS-003` |

---

## 5. Data Dictionary Reference

Detailed field-level documentation: [`../data/data-dictionary.md`](../data/data-dictionary.md)  
Module manifest with status per module: [`../data/module-manifest.json`](../data/module-manifest.json)

---

## 6. Limitations

- The data model is defined for the reference prototype. Production Dataverse schema will require table/column mapping with potential structural adaptations.
- Entity relationships shown in the ER diagram are logical — the reference prototype uses a flat JSON state store, not a relational database.
- The micro-unit quantity convention requires careful handling in reporting and display layers.

---

*Document FOPS-ARCH-003. Governance: GOV-006, GOV-008.*
