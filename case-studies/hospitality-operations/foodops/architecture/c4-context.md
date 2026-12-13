# C4 Context — FoodOps 365

> **Document ID:** FOPS-DOC-ARCH-002 · **Version:** 1.1 · **Date:** 2026-12-13

```mermaid
C4Context
title FoodOps 365 — System Context (reference)
Person(staff, "F&B / Duty staff", "Records ops, resolves exceptions")
Person(mgr, "Duty / F&B manager", "Approves, reviews analytics")
System(foodops, "FoodOps 365 Reference", "Synthetic F&B control plane")
System_Ext(pms, "PMS (SoR)", "Reservations / covers")
System_Ext(pos, "POS (SoR)", "Sales / cancels")
System_Ext(ap, "AP / Suppliers", "Invoices / deliveries")
Rel(staff, foodops, "Uses modules F01–F14")
Rel(mgr, foodops, "Reviews exceptions & KPIs")
Rel(foodops, pms, "Reads cover aggregates (synthetic adapter)")
Rel(foodops, pos, "Reads sale events (synthetic adapter)")
Rel(foodops, ap, "Matches invoices (simulated)")
```

**Production TARGET** replaces synthetic adapters with authorized connectors and Dataverse persistence — Pending validation.
