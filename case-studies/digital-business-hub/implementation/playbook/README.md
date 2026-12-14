# Implementation Playbook — Client Helix Hub (Eight Capabilities)

**Audience:** Engineers and coordinators deploying the Workspace-first hub in Client Helix tenant.  
**Not:** A certified WooCommerce or Meta integration certificate.

| Chapter | Capability | Workflow |
|---------|------------|----------|
| [01](chapter-01.md) | Lead capture and qualification | `architecture/workflows.md` §1 |
| [02](chapter-02.md) | Duplicate contact resolution | §2 |
| [03](chapter-03.md) | Opportunity assignment and follow-up | §3 |
| [04](chapter-04.md) | Order ingestion | §4 |
| [05](chapter-05.md) | Production and delivery updates | §5 |
| [06](chapter-06.md) | Post-purchase communication | §6 |
| [07](chapter-07.md) | Weekly reporting pack | §7 |
| [08](chapter-08.md) | Marketing data reconciliation | §8 |

## Conventions

- Every Script entry writes `Import logs` (job id, status, row counts, errors).  
- Money in hub examples uses integer cents where computed; **store SoR wins** on paid totals.  
- Baseline excludes Looker, BigQuery, Cloud Run, iPaaS.  
- WooCommerce REST patterns are templates until Client Helix confirms plugin stack.

## Supporting artifacts

- [`../sheets-templates/README.md`](../sheets-templates/README.md)  
- [`../sites/README.md`](../sites/README.md)  
- [`../appsheet/security-filters.md`](../appsheet/security-filters.md)

## Pointer document

[`../../documents/08-implementation-playbook.md`](../../documents/08-implementation-playbook.md) (DBH-DOC-008).