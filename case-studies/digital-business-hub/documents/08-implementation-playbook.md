# Implementation Playbook — Digital Business Operations Hub

> **Document ID:** DBH-DOC-008 · **Version:** 1.0 · **Date:** 2026-12-14

---

## Playbook location

Engineering procedures for the eight hub capabilities are maintained in:

**[`../implementation/playbook/`](../implementation/playbook/)**

| Chapter | Capability | Workflow ref |
|---------|------------|--------------|
| [01](../implementation/playbook/chapter-01.md) | Lead capture and qualification | `workflows.md` §1 |
| [02](../implementation/playbook/chapter-02.md) | Duplicate contact resolution | §2 |
| [03](../implementation/playbook/chapter-03.md) | Opportunity assignment and follow-up | §3 |
| [04](../implementation/playbook/chapter-04.md) | Order ingestion | §4 |
| [05](../implementation/playbook/chapter-05.md) | Production and delivery updates | §5 |
| [06](../implementation/playbook/chapter-06.md) | Post-purchase communication | §6 |
| [07](../implementation/playbook/chapter-07.md) | Weekly reporting pack | §7 |
| [08](../implementation/playbook/chapter-08.md) | Marketing data reconciliation | §8 |

---

## Supporting implementation artifacts

| Topic | Location |
|-------|----------|
| Sheet templates | [`../implementation/sheets-templates/README.md`](../implementation/sheets-templates/README.md) |
| Google Sites portal | [`../implementation/sites/README.md`](../implementation/sites/README.md) |
| AppSheet security filters | [`../implementation/appsheet/security-filters.md`](../implementation/appsheet/security-filters.md) |

---

## Conventions

- Integer cents for money in design examples where applicable; store SoR remains authoritative for paid totals.  
- All Script jobs write `Import logs` rows (success, partial, failed).  
- No Looker/BigQuery/Cloud Run steps in baseline chapters.  
- WooCommerce REST patterns are **templates** until Client Helix confirms production stack.