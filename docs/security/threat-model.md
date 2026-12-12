# STRIDE Threat Model & Security Architecture

## 1. Scope & System Boundaries
This threat model evaluates the **Hospitality Operations Intelligence Platform** and its integration across Property Management Systems (PMS), Point of Sale (POS), payment terminal clearing layers, and client-facing web demonstrators.

The public web portfolio is treated as an **untrusted publication environment**.

---

## 2. STRIDE Threat Analysis

| Threat Category | Potential Attack Vector | Impact | Architectural Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Spoofing** | Adversary sends forged POS transaction webhooks to distort daily revenue reconciliation. | Corrupted journal ledger, unearned manager approvals. | Production design requires HMAC SHA-256 signatures validated against a rotated pre-shared secret. *(Browser prototype simulates webhook payloads locally.)* | Design Control (Pending Prod) |
| **Tampering** | Man-in-the-Middle attacker modifies batch settlement totals during terminal-to-cloud transit. | Skewed clearing account balances, undetected cash theft. | Production design specifies TLS 1.3 transport and payload checksum validation. *(Not exercised in local browser prototype.)* | Design Control (Pending Prod) |
| **Repudiation** | Duty manager disavows having signed off on an operational closing discrepancy. | Inability to audit organizational responsibility. | Production design specifies append-only WORM audit storage with server-side signing and cryptographic hash chaining (`sha256(prevHash + payload + actor)`). *(Browser prototype implements simulated in-memory SHA-256 chaining only.)* | Design Control (Simulated in Prototype) |
| **Information Disclosure** | Leakage of guest names, room occupancy schedules, or payment card numbers from analytical cache. | Severe GDPR exposure, loss of guest trust. | Strict Data Minimization (GDPR Art. 25) in architecture; public prototype uses 100% synthetic tokens verified by `privacy-audit.test.ts`. | Mitigated in Prototype / Design Control |
| **Denial of Service** | Flooding integration webhook endpoints with high-frequency duplicate check-in events. | Inability to run nightly closing audit on schedule. | Production design specifies API key rate limiting and asynchronous queuing with Dead Letter Queues (DLQ). *(Not exercised in local browser prototype.)* | Design Control (Pending Prod) |
| **Elevation of Privilege** | Operational staff or unauthorized third party triggers financial write-backs or releases guaranteed rooms. | Unauthorized financial loss, wrongful guest evictions. | Architectural circuit breaker: AI and reporting layers are read-only; production actions require authenticated managerial 2FA sign-off. *(Prototype simulates sign-off in-browser.)* | Design Control (Simulated in Prototype) |

---

## 3. Threat Mitigation Summary
By decoupling authoritative transactional systems of record (PMS/POS) from the analytical intelligence layer, the architecture achieves a **minimal attack surface**:
1. Even if the operational intelligence frontend is compromised, no attacker can initiate card refunds or alter bank accounts, because the intelligence platform does not possess banking write credentials.
2. The public portfolio contains no backend server, database credentials, or secret keys; it executes locally in the browser with deterministic synthetic data.
