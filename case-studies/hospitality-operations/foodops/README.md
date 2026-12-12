# FoodOps 365 — Flagship F&B Operations Program

> **Classification:** Independent local synthetic reference prototype within Hospitality Operations Intelligence.  
> **Maturity:** Implemented in reference application + tested (Vitest). **Not** a live Microsoft 365 / Power Platform tenant deployment.  
> **Working name:** FoodOps 365 (publication naming approval pending).  
> **Provenance:** Reconstructed from recovered planning sources `SRC-FOPS-001` … `SRC-FOPS-004` (sanitized derivatives only).

## Status

| Layer | Status |
|-------|--------|
| Local React/TypeScript reference workbench (`#foodops`) | Implemented in prototype / Tested |
| Domain commands, scenarios A–F, acceptance T01–T12 | Tested |
| Microsoft tenant, live PMS/POS, bank payment, OCR | Pending production validation |

## Navigate

| Area | Path |
|------|------|
| Project management | [`project-management/`](project-management/) |
| Research / discovery | [`research/`](research/) |
| Processes | [`processes/`](processes/) |
| Architecture | [`architecture/`](architecture/) |
| Implementation playbook (17 chapters) | [`implementation/playbook/`](implementation/playbook/) |
| Data contracts | [`data/`](data/) |
| Validation | [`validation/`](validation/) |
| Results & limitations | [`results/`](results/) |
| Executive presentation (12 sections) | [`presentation/`](presentation/) |
| Module manifest | [`data/module-manifest.json`](data/module-manifest.json) |

## Reproduce

```bash
npm ci
npm test -- tests/features/hospitality/foodops
npm run dev   # open #foodops workbench; scenarios A–F
```

Parent case: [`../README.md`](../README.md).
