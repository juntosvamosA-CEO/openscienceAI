# SIPOC — Client Helix Digital Business Operations Hub

| Field | Value |
|-------|--------|
| **Document ID** | HUB-PROC-001 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |

---

## 1. Lead-to-opportunity SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| Web visitor | Form fields, UTM params | Capture → validate → dedupe | `Leads` row, alert, task | Sales |
| Marketing agency | Campaign IDs, ad links | Attribute lead source | Source columns populated | Sales, Owner |
| Google Workspace | Forms, Script runtime | Route to coordinator | Notification &lt; 2 min (design target) | Ops Lead |
| Sales rep | Qualification notes | Convert to opportunity | `Opportunities` row | Owner (forecast) |
| IT Admin | Group membership | Enforce AppSheet access | Role-filtered app | Sales |

**Primary pain (as-is):** Inputs land in unmaintained Sheet; process steps manual; output delayed handoff (**hypothesis** 24–48 h).

---

## 2. Order-to-fulfillment visibility SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| E-commerce platform | Orders, items, payments | Scheduled import | `Orders`, `Order items` | Finance, Ops |
| Ops Lead | Production schedule | Update status | `Production status` | Shop floor |
| Shop floor (AppSheet) | Stage transitions | Validate state machine | Timestamps, exceptions | Ops Lead |
| Logistics | Carrier, tracking | Fulfillment update | `Fulfillment` rows | Sales (customer comms) |
| Finance | Fee tables | Reconcile exceptions | Exception tasks | Owner |

**SoR:** E-commerce remains authoritative for payment/refund (ADR-HUB-002).

---

## 3. Marketing-to-ROAS reporting SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| Meta Ads | CSV export / API | Validate schema → load | `Campaign spend` rows | Finance |
| Google Ads | Scripts or API | Load daily grain | `Ad performance` | Marketing agency |
| GA4 | Analytics API | Session aggregates | Traffic KPIs | Owner |
| Hub orders | Imported revenue | Join on keys / UTMs | ROAS views (approximate) | Owner, agency |
| Finance | KPI definitions | Weekly lock & publish | Sites dashboard | Owner |

**Limitation:** Attribution accuracy depends on UTM hygiene — **Pending** audit.

---

## 4. Weekly management reporting SIPOC

| **S**uppliers | **I**nputs | **P**rocess | **O**utputs | **C**ustomers |
|---------------|------------|-------------|--------------|---------------|
| All above tables | KPI inputs | Time-driven aggregation | `Management summary` tab | Owner |
| Ops Lead | Narrative commentary | Docs template | Weekly memo | Owner, Finance |
| Owner | Decisions | Steering actions | Task assignments | Ops, Sales |

**As-is pain:** Manual copy-paste (~6–8 h/week **self-reported, Pending** log).

---

## 5. References

- [`as-is-to-be.md`](as-is-to-be.md) · [`bpmn.md`](bpmn.md)  
- [`../architecture/workflows.md`](../architecture/workflows.md)