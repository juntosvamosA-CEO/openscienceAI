# Tenant Isolation — Client Aurora & Client Borealis

**Synthetic clients:**

| `tenant_id` | Display name | Illustrative domain |
|-------------|--------------|---------------------|
| `TEN-AURORA` | Client Aurora | Retail order/support queues |
| `TEN-BOREALIS` | Client Borealis | Utilities work-order coordination |

---

## Isolation planes

| Plane | Mechanism (TARGET + portfolio) |
|-------|--------------------------------|
| Identity | Cloud Identity groups scoped per tenant |
| API credentials | Separate Apigee apps per tenant |
| Corpus | Physical or logical index partition per `tenant_id` |
| Analytics | BigQuery row access policies on `tenant_id` |
| Network | VPC-SC perimeter; no shared admin SA |
| Assist session | Session claim must match queue tenant |

```mermaid
flowchart TB
  subgraph aurora [TEN-AURORA]
    QA[Queues A*]
    KA[Corpus partition A]
    SA_A[Integration creds A]
  end
  subgraph borealis [TEN-BOREALIS]
    QB[Queues B*]
    KB[Corpus partition B]
    SB[Integration creds B]
  end
  GW[Tool Gateway E12]
  GW --> SA_A
  GW --> SB
  E05[Knowledge E05] --> KA
  E05 --> KB
  QA x--x QB
  KA x--x KB
```

Legend: `x--x` = must never share retrieval or session context.

---

## Negative test catalog (planned)

| ID | Scenario | Expected |
|----|----------|----------|
| TISO-01 | Aurora operator queries Borealis article id | Empty + audit |
| TISO-02 | Replay event with mismatched tenant | Reject ingest |
| TISO-03 | Shared dev key in manifest lint | CI failure |

---

## Break-glass

Emergency cross-tenant platform admin views are **out of scope** for public prototype; production would require separate audited break-glass ADR (Pending).