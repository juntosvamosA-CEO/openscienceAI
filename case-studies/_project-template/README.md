# [Project Title]
## [Subheading / Alternative Descriptive Title]

> **Classification:** [e.g. Independent Reference Prototype / Solution Design / Enterprise Implementation]  
> **Maturity Status:** [Conception & Architecture / Early Implementation / Solution Design / Reference Prototype / Production Deployed]  
> **Tags:** `[Tag 1]`, `[Tag 2]`, `[Tag 3]`

---

## 1. Executive Summary
[Concise 2-3 paragraph overview of the business problem, proposed architecture, and technical solution.]

---

## 2. Research Lifecycle & Problem Statement
Following the **NASA Open Science 101 Research Lifecycle**:
- **Problem:** [What concrete operational or engineering limitation was encountered?]
- **Research Question:** [What technical question does this project investigate?]
- **Existing Evidence:** [What existing benchmarks or baseline metrics were documented?]
- **Hypotheses:** [What architectural assumptions were formulated?]
- **Architecture Options:** [What trade-offs were evaluated between competing approaches?]
- **Prototype:** [How was the concept prototyped or validated?]
- **Results & Limitations:** [What worked, what failed, and what remains unverified?]
- **Future Roadmap:** [What engineering steps are required for production scaling?]

---

## 3. Architecture Specification
[Include text diagram or Mermaid architectural diagram]

```mermaid
graph TD
    A[Authoritative Records] --> B[Integration Layer]
    B --> C[Governed Operational Data]
    C --> D[Workflow Automation]
    D --> E[Business Intelligence]
    E --> F[Governed AI Support]
```

---

## 4. Evidence Classification Register

| Claim ID | Architectural Claim | Category | Verification Method | Tested in CI |
| :--- | :--- | :--- | :--- | :--- |
| `EVID-001` | [State the claim] | [Directly Observed / Implemented in Prototype / Proposed / Tested] | [How was it checked?] | [Yes/No] |

---

## 5. Security, Privacy & Governance
- **Confidentiality Safeguards:** [How is client data protected?]
- **Data Minimization:** [What data is excluded or pseudonymized?]
- **Failure Modes & Mitigations:** [What happens during network, security, or service failures?]

---

## 6. How to Reproduce Locally
```bash
# Steps to execute test fixtures or run demonstrator
npm test -- -t "ProjectName"
```
