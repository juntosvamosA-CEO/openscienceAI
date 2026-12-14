# Slide 4 — Workspace architecture (baseline)

**No Looker · No BigQuery · No Cloud Run** in Phase 10 baseline

```mermaid
flowchart TB
  subgraph ext [External]
    STORE[E-commerce store]
    ADS[Meta and Google Ads]
  end
  subgraph ws [Workspace hub]
    FORMS[Forms]
    SCRIPT[Apps Script]
    SHEETS[Sheets master]
    APP[AppSheet]
    SITES[Sites]
  end
  STORE --> SCRIPT
  ADS --> SCRIPT
  FORMS --> SCRIPT --> SHEETS
  SHEETS --> APP
  SHEETS --> SITES
```

Layers A–E: experience → orchestration → consolidation → collaboration → identity (see `architecture/overview.md`).