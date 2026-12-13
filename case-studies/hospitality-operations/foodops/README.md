# FoodOps 365 — Flagship F&B Operations Program

> **Classification:** Independent local synthetic reference prototype within Hospitality Operations Intelligence.  
> **Maturity:** Domain + UI implemented in reference; Vitest + Playwright verified. **Not** a live Microsoft 365 / Power Platform tenant deployment.  
> **Working name:** FoodOps 365 (publication naming approval pending).  
> **Provenance:** Reconstructed from recovered planning sources `SRC-FOPS-001` … `SRC-FOPS-004` (sanitized derivatives only).  
> **Change:** Phase 7.3 reference baseline acceptance (GOV-CHG-011) on PR #3.  
> **Backlog:** [`results/backlog.md`](results/backlog.md) — deferred docs polish + production-only Pending items.

## Status

| Layer | Status |
|-------|--------|
| Local React/TypeScript reference workbench (`#foodops`) F01–F14 forms | Implemented in UI / Tested (E2E) |
| Domain commands, invariants, scenarios A–F, acceptance T01–T12 | Tested |
| Playbook (17) + executive slides (12) + PM dossier | Documented |
| Microsoft tenant, live PMS/POS, bank payment, OCR | Pending production validation |

## Navigate

| Area | Path |
|------|------|
| Project management | [`project-management/`](project-management/) |
| Research / discovery | [`research/`](research/) |
| Processes (incl. BPMN) | [`processes/`](processes/) |
| Architecture | [`architecture/`](architecture/) |
| Implementation playbook (17 chapters) | [`implementation/playbook/`](implementation/playbook/) |
| Data contracts | [`data/`](data/) |
| Validation / E2E results | [`validation/`](validation/) |
| Gap analysis & matrix | [`results/phase71-gap-analysis.md`](results/phase71-gap-analysis.md), [`results/implementation-matrix.md`](results/implementation-matrix.md) |
| Executive presentation (12 sections) | [`presentation/`](presentation/) |

## Reproduce

```bash
npm ci
npm test -- tests/features/hospitality/foodops
npm run build && npm run test:e2e
npm run dev   # open #foodops; use module forms (scenario runner is secondary)
```

Parent case: [`../README.md`](../README.md).
