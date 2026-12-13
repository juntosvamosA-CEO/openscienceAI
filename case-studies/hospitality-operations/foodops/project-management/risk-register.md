# Risk Register — FoodOps 365

> **Document ID:** FOPS-PM-004 | **Version:** 1.0 | **Date:** 2026-12-13  
> **Classification:** Reference + prospective risk assessment.  
> **Evidence SSOT:** [`../results/evidence.json`](../results/evidence.json)

---

## 1. Risk Assessment Methodology

Risks are assessed on two dimensions:

- **Likelihood:** Low (unlikely in normal operations), Medium (plausible under common conditions), High (expected or already observed).
- **Impact:** Low (minor inconvenience), Medium (operational disruption, recoverable), High (significant operational or financial damage), Critical (irreversible harm, legal exposure, or reputation damage).

**Risk Level** is derived from the intersection of likelihood and impact. Risks with High or Critical impact receive active response strategies regardless of likelihood.

---

## 2. Risk Register

| ID | Risk Description | Category | Likelihood | Impact | Risk Level | Response Strategy | Owner | Status |
|----|-----------------|----------|-----------|--------|-----------|------------------|-------|--------|
| R1 | Reference prototype mistaken for production system by external reviewer or recruiter | Reputational | Medium | High | **High** | Classification banners on every page and UI; evidence categories enforce distinction; documentation clearly labels "Implemented in Prototype" vs. production. Regular review of all public-facing text. | Portfolio engineering | Mitigated (ongoing) |
| R2 | Confidentiality leak of real client data in repository | Legal / Compliance | Low | Critical | **High** | Full anonymization; synthetic data only (Seed = 42); automated privacy audit in CI (`EVID-HOSP-009`); no real names, addresses, brands, or endpoints. Manual review before any public release. | Portfolio engineering | Mitigated |
| R3 | Integration assumptions prove incorrect when engaging with real PMS/POS vendors | Technical | High | High | **High** | All integrations explicitly marked `Pending`; no live endpoints committed; fallback manual-entry paths designed for every integration point; adapter pattern allows swapping connectors without domain model changes. | Portfolio eng + IT (Pending) | Accepted — requires production validation |
| R4 | localStorage data loss in reference prototype (browser storage cleared or corrupted) | Technical | Medium | Medium | **Medium** | Export/import functionality with schema validation; documented limitation; production deployment uses Dataverse persistence with backup. Users are informed that reference data is ephemeral. | Portfolio engineering | Accepted |
| R5 | Scope creep into front-office, housekeeping, or other non-F&B domains | Project | Medium | Medium | **Medium** | Explicit out-of-scope list in charter; scope change control process defined; all additions require documented justification and evidence register update. | Portfolio engineering | Mitigated |
| R6 | Pilot fails to demonstrate measurable operational benefit after investment | Business | Medium | High | **High** | Define measurable success criteria before pilot (not after); conduct baseline measurement; set minimum acceptable improvement threshold; build abort criteria into Gate 5–6 decision framework. | F&B leadership (Pending) | Open — requires production baseline |
| R7 | Licensing cost exceeds organizational budget appetite or expected range | Financial | Medium | High | **High** | Conduct TCO analysis with actual vendor pricing (not illustrative figures); compare against status quo and alternatives; require formal budget approval before procurement commitment. | Finance / IT (Pending) | Open — requires pricing assessment |
| R8 | Organizational change resistance during staff adoption of new processes | Organizational | Medium | Medium | **Medium** | Incremental module rollout (not big-bang); identify and empower operational champions; start with early-win modules (breakfast planning — most visible improvement); provide adequate training time. | F&B leadership (Pending) | Open — production planning phase |
| R9 | Dataverse storage limits constrain operational history retention | Technical | Low | Medium | **Low** | Archive strategies for historical data beyond retention period; monitor storage consumption proactively; Dataverse capacity planning in Gate 1 assessment. | IT (Pending) | Open — production planning phase |
| R10 | Key personnel dependency — portfolio owner as single knowledge holder | Organizational | Medium | High | **High** | Comprehensive documentation (this document library); playbook and dossier enable knowledge transfer; open-science reproducibility principles ensure anyone can rebuild from source; `npm test` and `npm run build` as verification gates. | Portfolio engineering | Mitigated (documentation) |

---

## 3. Risk Response Tracking

| ID | Last Reviewed | Response Effectiveness | Next Action |
|----|:------------:|----------------------|-------------|
| R1 | 2026-12-13 | Effective — banners and evidence classifications in place | Continue monitoring public-facing text |
| R2 | 2026-12-13 | Effective — CI privacy audit passing | Maintain automated checks |
| R3 | 2026-12-13 | N/A — no production validation yet | Activate when vendor engagement begins |
| R4 | 2026-12-13 | Adequate — export/import functional | No change needed for reference |
| R5 | 2026-12-13 | Effective — scope controlled through charter | Review if new features requested |
| R6 | 2026-12-13 | N/A — no pilot initiated | Define success criteria before Gate 0 approval |
| R7 | 2026-12-13 | N/A — no pricing assessment conducted | Initiate with vendor pricing when Gate 0 approved |
| R8 | 2026-12-13 | N/A — no adoption attempted | Plan champion program when pilot approved |
| R9 | 2026-12-13 | N/A — no Dataverse environment | Include in Gate 1 capacity planning |
| R10 | 2026-12-13 | Partially effective — documentation extensive but untested by another engineer | Consider knowledge transfer session |

---

## 4. Risk Heat Map

```
              Low Impact     Medium Impact     High Impact     Critical
High L.       —              —                 R3              —
Medium L.     —              R4, R5, R8, R9    R1, R6, R7, R10 R2(Low L.)
Low L.        —              —                 —               —
```

---

## 5. Limitations

- Risk ratings are based on expert judgment within the reference program context.
- Production risks (R6–R9) have not been validated through organizational engagement.
- Likelihood and impact may change as the program progresses toward production.
- This register does not replace a formal organizational risk management process.

---

*Document FOPS-PM-004. Governance: GOV-005, GOV-006, GOV-009.*
