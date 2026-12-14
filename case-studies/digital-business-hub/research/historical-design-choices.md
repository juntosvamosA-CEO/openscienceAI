# Historical Design Choices — Client Helix Hub

**Purpose:** Separate **verified discovery facts**, **retired draft claims**, and **accepted architecture decisions** for the Digital Business Operations Hub engagement.

| Dimension | Pre–Phase 10 portfolio drafts | Phase 10 authoritative baseline |
|-----------|------------------------------|-----------------------------------|
| Spreadsheet fragmentation | Stated as “12+” sheets with conflicting schemas (`Directly Observed`) | Qualitative fragmentation only (`EVID-HUB-001`); numeric sprawl → `EVID-HUB-010` / H-HUB-01 |
| Reporting labor | `6–8 hours/week` RAT metric in UI | Metric removed; H-HUB-02 **Not Verified** |
| Lead latency | `24–48h` baseline vs `<2 min` target | Baseline removed; `<2 min` remains **Proposed** design target (`EVID-HUB-002`, OVR-006) |
| Executive BI | Looker Studio embedded in Google Sites | Sheets chart dashboards + Sites (`EVID-HUB-009`, ADR-HUB-004) |
| CRM | Implied need without stating absence | No CRM at start documented (`EVID-HUB-004`) |
| Store technology | Generic “web forms” | WordPress-class site (`EVID-HUB-005`); WooCommerce integration **possible**, not verified |
| Cloud data plane | Mentions of BigQuery / Cloud SQL as scale path | Excluded from baseline; archival policy first |
| Portfolio code | Implied benchmark sandbox for Apps Script | No sandbox in repo; measurement **Pending** |

---

## Choices locked in Phase 10 architecture (design engagement)

1. **Workspace-first:** Sheets + Apps Script + AppSheet + Forms + Sites + Drive before any warehouse or Looker Studio (`ADR-HUB-001`, `EVID-HUB-007`).
2. **Preserve transactional SoR:** E-commerce orders authoritative for revenue; marketing exports diagnostic (`ADR-HUB-002`, `EVID-HUB-008`).
3. **Sheets-native BI:** Executive views live in governed workbooks and Sites embeds (`ADR-HUB-004`, `EVID-HUB-009`).
4. **CRM-lite, not CRM replacement:** Pipeline in hub tables; no Salesforce/HubSpot baseline.
5. **Made-to-order operational spine:** Production status tracked against order lines (`EVID-HUB-006`).
6. **Integration in Apps Script:** No paid iPaaS for core orchestration (quota-transparent, auditable).
7. **Eight-capability delivery map:** Sequencing in [`eight-capabilities.md`](eight-capabilities.md).
8. **AI optional and governed:** Draft assistance only with human send approval (`EVID-HUB-012`).

---

## Explicit non-decisions

- **Not chosen:** Replace WordPress-class e-commerce with a greenfield storefront.  
- **Not chosen:** Looker Studio as default executive BI layer in baseline.  
- **Not chosen:** Present consulting estimates (sheet counts, hours, days) as `Directly Observed` without artifacts.  
- **Not chosen:** Fabricated stakeholder interviews or pilot metrics in public documentation.

---

## Integrity remediation traceability

| OVR | Phase 10 disposition | Document |
|-----|---------------------|----------|
| OVR-004 | Qualitative fragmentation; H-HUB-01 | [`docs/archive/phase10-ovr-004-006-resolution.md`](../../../docs/archive/phase10-ovr-004-006-resolution.md) |
| OVR-005 | RAT/LPD removed; H-HUB-02/03 | Same |
| OVR-006 | `<2 min` stays Proposed | Same |

---

## References

- [`../README.md`](../README.md)  
- [`../architecture/overview.md`](../architecture/overview.md)  
- [`../adr/ADR-HUB-001-workspace-first-baseline.md`](../adr/ADR-HUB-001-workspace-first-baseline.md)  
- [`hypotheses.md`](hypotheses.md)