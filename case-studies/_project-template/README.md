# [Project Title]
## [Subheading / Alternative Descriptive Title]

> **Classification:** [e.g. Independent Reference Prototype / Solution Design / Enterprise Implementation]  
> **Maturity Status:** [Conception & Architecture / Early Implementation / Solution Design / Reference Prototype / Production Deployed]  
> **Tags:** `[Tag 1]`, `[Tag 2]`, `[Tag 3]`

---

## Section requirements (mandatory vs conditional)

| # | Section | Requirement | Notes |
|---|---------|-------------|-------|
| 1 | Executive Summary | **Mandatory** | Scope, maturity, and epistemic boundaries. |
| 2 | Operational Discovery | **Conditional** | Required when the case originates from firsthand immersion; otherwise mark N/A. |
| 3 | Problem Definition | **Mandatory** | Concrete bottleneck and research questions. |
| 4 | Stakeholder Requirements | **Conditional** | Required when management/stakeholder consultation occurred. |
| 5 | Research and Methodology | **Mandatory** | List only methods that were actually applied (GOV-004). |
| 6 | Architecture and Decision Rationale | **Mandatory** | Link ADRs; document rejected options. |
| 7 | Implementation Status | **Mandatory** | Distinguish design / prototype / production. |
| 8 | Evidence and Validation | **Mandatory** | Canonical `results/evidence.json` + human index. |
| 9 | Results, Limitations, and Lessons Learned | **Mandatory** | Separate facts from interpretations. |
| 10 | Future Roadmap | **Conditional** | Include when next steps are known; otherwise omit rather than invent. |

Do **not** create empty directories merely to match this template. Add folders only when they contain real content.

---

## 1. Executive Summary
[Concise overview of the business problem, architecture, and technical solution. State maturity honestly.]

---

## 2. Operational Discovery *(conditional)*
[How the problem was discovered. Preserve firsthand observations without inventing measurements.]

---

## 3. Problem Definition
- **Problem:** …
- **Research Question:** …
- **Existing Evidence / Gaps:** …

---

## 4. Stakeholder Requirements *(conditional)*
[Requirements that stakeholders actually raised.]

---

## 5. Research and Methodology
| Methodology | Where Applied | Justification | Artifact |
|---|---|---|---|
| … | … | … | … |

---

## 6. Architecture and Decision Rationale
[Diagram / layers / ADRs. Document negative trade-offs.]

```mermaid
graph TD
    A[Authoritative Records] --> B[Integration Layer]
    B --> C[Governed Operational Data]
    C --> D[Workflow Automation]
    D --> E[Business Intelligence]
    E --> F[Governed AI Support]
```

---

## 7. Implementation Status
[What exists as design vs code vs production.]

---

## 8. Evidence and Validation

Canonical machine-readable register:

```text
results/evidence.json
```

Human index (IDs only — no duplicated claim prose):

```text
results/evidence-register.md
```

| Claim ID | Classification | CI Tested |
| :--- | :--- | :---: |
| `EVID-XXX-001` | … | Yes/No |

---

## 9. Results, Limitations, and Lessons Learned
[Verified results vs unverified assumptions.]

---

## 10. Future Roadmap *(conditional)*
[Concrete next engineering steps only when known.]

---

## Security, Privacy & How to Reproduce
- **Confidentiality:** …
- **Local verification:** `npm test` (and feature-scoped filters when available)
