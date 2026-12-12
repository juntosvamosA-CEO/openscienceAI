# Control Plan (Reference + Proposed Production)

| Control | Reference mechanism | Production mapping (Pending) |
|---------|---------------------|------------------------------|
| Atomic postings | Domain command commit | Dataverse transaction / custom API |
| Idempotency | Key + payload hash | Platform idempotency store |
| Role checks | Simulated role enum | Entra + Dataverse security roles |
| Audit | auditTrail array | Dataverse auditing |
| Evidence integrity | evidence.json + CI | Organizational evidence process |
