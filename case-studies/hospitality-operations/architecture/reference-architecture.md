# Hospitality Operations Reference Architecture Specification

## 1. Architectural Principles
1. **Domain Authority:** Existing operational systems remain authoritative for their respective business records. The Property Management System (PMS) is the single source of truth for reservation states and guest folios. The Point of Sale (POS) is authoritative for restaurant/bar checks. The Payment Terminals are authoritative for card authorization batches.
2. **Deterministic Arithmetic:** Financial and counting workflows are handled strictly by deterministic software. Generative AI / LLMs are never permitted to execute arithmetic or make financial decisions.
3. **Data Minimization (GDPR Art. 25):** The integration layer strips unnecessary personal identifying information (PII) before records enter the operational data store.
4. **Auditability Pattern (Design vs. Prototype):** In the target production architecture, every stage of the closing cycle is designed to emit an append-only audit record chained with a cryptographic hash into WORM/server-side storage. In the browser prototype, this is **simulated in-memory** using SHA-256 hash chaining (`src/lib/sha256.ts`) to demonstrate the structural pattern without claiming enterprise tamper-resistance.

---

## 2. Layer-by-Layer Technical Specification

### Layer A — Authoritative Systems of Record
- **PMS:** Houses guest profiles, reservation dates, room rate codes, folio postings, and check-in/out timestamps.
- **POS:** Captures dining room, bar, and room service orders, separating food from beverage VAT rates. Supports charging to room folios or direct settlement.
- **Payment Terminals:** Hardware payment devices that store encrypted acquirer batch settlements and batch totals.

### Layer B — Governed Integration Layer
- **Ingestion Mechanisms:** REST webhooks triggered on transaction completion; fallback to scheduled batch pulls (CRON every 15 minutes during closing hours).
- **Validation Pipeline:**
  - Enforces JSON Schema validation.
  - Verifies HMAC signatures on inbound webhook requests.
  - Generates deterministic idempotency keys (`idempotency_key = sha256(system + date + batchId)`) to prevent duplicate posting upon network retries.
  - Exponential backoff retry policy (initial delay 500ms, max 3 retries).

### Layer C — Governed Operational Data Layer
- **Unified Operational Schema:** Decouples analytical reporting from proprietary PMS database layouts.
- **Data Contracts:** Strict contract specifying field types, nullability, and currency constraints (all amounts in integer cents).
- **Data Lineage:** Every record retains source attribution tags (`source_system`, `ingest_timestamp`, `raw_payload_checksum`).
- **Retention Assumption (Pending Validation):** A 30-day retention window for granular transaction logs (prior to aggregation into anonymized daily totals) is an **architectural assumption** requiring formal legal, tax, and operational validation—not an approved retention policy.

### Layer D — Workflow Automation Layer
- **Daily Closing Engine:**
  - Collects PMS accommodation totals, POS room charge summaries, and payment terminal batch totals.
  - Executes multi-way cross-reconciliation.
  - Identifies the specific source of any financial variance (e.g., POS terminal desync vs unposted room folio).
- **Breakfast Demand Forecasting:**
  - Evaluates in-house reservations against service date boundaries.
  - Excludes same-day afternoon arrivals and cancelled bookings.
  - Multiplies room counts by verified occupant counts (adults + children).
  - Appends 5% buffer for operational walk-in contingencies.
- **Late-Arrival Exception Triage:**
  - Evaluates confirmed reservations against scheduled arrival times past 20:00.
  - Automatically assesses guarantee status (guaranteed card deposit vs direct corporate billing vs non-guaranteed).
  - Prioritizes exceptions into High, Medium, and Low urgency queues for duty manager intervention.

### Layer E — Business Intelligence Layer
- **Metrics Calculated:**
  - Occupancy Rate: `(Occupied Rooms / Total Available Rooms) * 100`
  - Average Daily Rate (ADR): `Total Room Revenue / Number of Occupied Rooms`
  - Revenue Per Available Room (RevPAR): `Total Room Revenue / Total Available Rooms`
  - Total Revenue Per Available Room (TrevPAR): `(Room + F&B + Ancillary Revenue) / Total Available Rooms`
- **Transparency:** Every metric card provides interactive formula definitions, underlying data sources, and operational limitations.

### Layer F — Governed AI Assistance Layer (Optional)
- **Scope:** Provides duty managers with natural language shift handover summaries, explains detected reconciliation variances in plain English, and provides semantic search over approved Standard Operating Procedures (SOPs).
- **Security Boundary:** Strictly read-only. Operates under human-in-the-loop oversight. Model has zero write permissions to operational databases or banking rails.
