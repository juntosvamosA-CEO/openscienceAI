# AI-Augmented Warehouse Operations — Document Landing Page

> **Classification:** Independent field-based engineering concept — synthetic data only.  
> **Maturity:** Reference prototype W01–W12 Implemented / Tested. **Not** a live WMS/WES/WCS deployment.  
> **Provenance:** Sanitized August 2026 immersion in a highly automated European e-commerce fulfillment environment.  
> **Evidence SSOT:** [`results/evidence.json`](results/evidence.json)  
> **Document library:** [`documents/`](documents/)

Understand this project on GitHub without running software.

---

## Anonymization notice

No employer, client, facility, or vendor identifiers. Synthetic layout does **not** reproduce any real warehouse.

---

## Role-based reading paths

### Executives
1. [`documents/01-executive-summary.md`](documents/01-executive-summary.md)  
2. [`presentation/`](presentation/) · [`exports/`](exports/)  
3. [`documents/06-feasibility-study.md`](documents/06-feasibility-study.md)  
4. [`project-management/business-case.md`](project-management/business-case.md)  
5. [`project-management/tco-roi-sensitivity.md`](project-management/tco-roi-sensitivity.md)

### Engineers
1. [`research/field-blueprint.md`](research/field-blueprint.md)  
2. [`architecture/`](architecture/)  
3. [`implementation/playbook/`](implementation/playbook/)  
4. [`documents/13-validation-experimental-results.md`](documents/13-validation-experimental-results.md)  
5. Code: `src/features/warehouse/`

### Researchers
1. [`documents/03-operational-research-report.md`](documents/03-operational-research-report.md)  
2. [`research/operational-discovery.md`](research/operational-discovery.md)  
3. [`documents/14-references-methodology-register.md`](documents/14-references-methodology-register.md)  
4. [`results/evidence-register.md`](results/evidence-register.md)

### Project managers
1. [`project-management/charter.md`](project-management/charter.md)  
2. [`documents/09-project-management-plan.md`](documents/09-project-management-plan.md)  
3. [`documents/10-process-engineering-dossier.md`](documents/10-process-engineering-dossier.md)  
4. [`documents/11-risk-security-compliance-assessment.md`](documents/11-risk-security-compliance-assessment.md)

Full index: [`documents/README.md`](documents/README.md).

---

## Status

| Layer | Status |
|-------|--------|
| Field blueprint (sanitized) | Documented |
| Domain engines + W01–W12 | Implemented / Tested |
| Live WMS telemetry / ROI | **Pending** (EVID-WH-010) |
| Autonomy L4–L5 | **Blocked** (cap L3) |
| Production DPIA | **Pending** (GAP-WH-003) |

---

## Optional laboratory reproduction

```bash
npm ci
npm test -- tests/features/warehouse
npm run build
npm run export:warehouse-pdfs
npm run export:presentation-slides
npm run dev   # optional — #warehouse
```
