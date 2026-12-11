# STRIDE Threat Model & Security Architecture

## 1. Scope & System Boundaries
This threat model evaluates the **Hospitality Operations Intelligence Platform** and its integration across Property Management Systems (PMS), Point of Sale (POS), payment terminal clearing layers, and client-facing web demonstrators.

The public web portfolio is treated as an **untrusted publication environment**.

---

## 2. STRIDE Threat Analysis

| Threat Category | Potential Attack Vector | Impact | Architectural Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Spoofing** | Adversary sends forged POS transaction webhooks to distort daily revenue reconciliation. | Corrupted journal ledger, unearned manager approvals. | Inbound webhooks require HMAC SHA-256 signatures validated against a rotated pre-shared secret. | Mitigated |
| **Tampering** | Man-in-the-Middle attacker modifies batch settlement totals during terminal-to-cloud transit. | Skewed clearing account balances, undetected cash theft. | TLS 1.3 encryption with strict certificate pinning. Ingestion worker rejects mismatched payload hashes. | Mitigated |
| **Repudiation** | Duty manager disavows having signed off on an operational closing discrepancy. | Inability to audit organizational responsibility. | Immutable audit trail chained with cryptographic hashes (`sha256(prevHash + payload + actor)`). | Mitigated |
| **Information Disclosure** | Leakage of guest names, room occupancy schedules, or payment card numbers from analytical cache. | Severe GDPR violation (up to €20M or 4% of global turnover), loss of guest trust. | Strict Data Minimization (GDPR Art. 25): PII is stripped at Layer B. Public demos run 100% on synthetic tokens. | Mitigated |
| **Denial of Service** | Flooding integration webhook endpoints with high-frequency duplicate check-in events. | Inability to run nightly closing audit on schedule. | Rate limiting per client API key (e.g., 60 req/min) and asynchronous message queuing with Dead Letter Queues (DLQ). | Mitigated |
| **Elevation of Privilege** | Operational staff or unauthorized third party triggers financial write-backs or releases guaranteed rooms. | Unauthorized financial loss, wrongful guest evictions. | Architectural circuit breaker: AI and reporting layers have **read-only** permissions. Actions require human managerial 2FA sign-off. | Mitigated |

---

## 3. Threat Mitigation Summary
By decoupling authoritative transactional systems of record (PMS/POS) from the analytical intelligence layer, the architecture achieves a **minimal attack surface**:
1. Even if the operational intelligence frontend is compromised, no attacker can initiate card refunds or alter bank accounts, because the intelligence platform does not possess banking write credentials.
2. The public portfolio contains no backend server, database credentials, or secret keys; it executes locally in the browser with deterministic synthetic data.
