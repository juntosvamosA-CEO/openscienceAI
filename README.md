# openscienceAI

**Applied Engineering & Open Research**

Maintained by **Luiz Paulo Estevez Todeschini**.

openscienceAI is an independent portfolio of applied engineering, operational research, enterprise architecture, project management, and digital transformation. It publishes anonymized case studies and synthetic reference laboratories.

GitHub is the primary experience. The website and interactive workbenches are supporting evidence. This repository is not a commercial product, and it does not claim production deployments or measured operational savings.

## What the portfolio investigates

How work breaks across systems of record, and how an engineer can respond with requirements, architecture, project control, and reproducible checks.

Field observations and synthetic laboratory results are labeled separately. Claim text lives only in each study’s `results/evidence.json`.

## Flagship case studies

| Project | Domain | Business problem | Principal disciplines | Maturity | Library | Executive presentation | Blueprint | Validation |
|---------|--------|------------------|----------------------|----------|---------|------------------------|-----------|------------|
| [F&B Operations Intelligence](case-studies/hospitality-operations/foodops/) | Hospitality / food and beverage | Breakfast planning, stock, and closing depend on fragmented PMS, POS, and manual handoffs | Operations, process engineering, Microsoft-oriented architecture, financial reconciliation | Synthetic laboratory tested in CI. No live tenant claimed. | [Documents](case-studies/hospitality-operations/foodops/documents/) | [Read](case-studies/hospitality-operations/foodops/documents/02-executive-presentation.md) · [PDF](case-studies/hospitality-operations/foodops/exports/FoodOps-Executive-Presentation-Slides.pdf) | [Read](case-studies/hospitality-operations/foodops/documents/07-architecture-blueprint.md) | [Read](case-studies/hospitality-operations/foodops/documents/13-validation-experimental-results.md) · [PDF](case-studies/hospitality-operations/foodops/exports/FoodOps-Validation-Experimental-Results.pdf) |
| [AI-Augmented Warehouse Operations](case-studies/warehouse-operations/) | Automated fulfillment | Stow, pick, and slotting decisions lack a governed analytical loop | Operational research, storage, simulation, productivity | Synthetic policy simulation tested in CI. Field measurement pending. | [Documents](case-studies/warehouse-operations/documents/) | [Read](case-studies/warehouse-operations/documents/02-stakeholder-presentation.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Executive-Presentation-Slides.pdf) | [Read](case-studies/warehouse-operations/documents/07-architecture-blueprint.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Technical-Blueprint.pdf) | [Read](case-studies/warehouse-operations/documents/13-validation-experimental-results.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Validation-Experimental-Results.pdf) |
| [AI-Native Enterprise Operations](case-studies/enterprise-operations/) | Multi-tenant operations | Customer operations and integration lack a governed tenancy and autonomy model | Enterprise architecture, integration, AI governance | Reference laboratory tested in CI. Not a corporate rollout. | [Documents](case-studies/enterprise-operations/documents/) | [Read](case-studies/enterprise-operations/documents/02-executive-presentation.md) · [PDF](case-studies/enterprise-operations/exports/Enterprise-Executive-Presentation-Slides.pdf) | [Read](case-studies/enterprise-operations/documents/07-architecture-blueprint.md) · [PDF](case-studies/enterprise-operations/exports/AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf) | [Read](case-studies/enterprise-operations/documents/13-validation-experimental-results.md) · [PDF](case-studies/enterprise-operations/exports/Enterprise-Validation-Experimental-Results.pdf) |
| [Digital Business Operations Hub](case-studies/digital-business-hub/) | SME consulting / made-to-order commerce | Reporting, relationships, and production status are not in one auditable workspace | Business analysis, Google Workspace, CRM, operational automation | Design plus local reference logic tested in CI. Workspace tenant not deployed. | [Documents](case-studies/digital-business-hub/documents/) | [Read](case-studies/digital-business-hub/documents/02-executive-presentation.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Executive-Presentation-Slides.pdf) | [Read](case-studies/digital-business-hub/documents/07-architecture-blueprint.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Technical-Blueprint.pdf) | [Read](case-studies/digital-business-hub/documents/13-validation-experimental-results.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Validation-Experimental-Results.pdf) |

The hospitality parent architecture (night audit and PMS/POS reconciliation, plus this F&B program) is [Hospitality Operations Intelligence](case-studies/hospitality-operations/). Technical identifiers for the F&B program remain `foodops` and `EVID-FOPS-*`. A scaffold for later studies is [`case-studies/_project-template/`](case-studies/_project-template/).

Each flagship keeps the same fourteen deliverables: executive summary, executive presentation, operational research, project charter, business case, feasibility study, architecture blueprint, implementation playbook, project management plan, process engineering dossier, risk and compliance assessment, financial analysis, validation report, and methodology register. Markdown is the source. Project READMEs link a PDF when one exists.

## Method

```text
Operational Immersion
        ↓
Problem Identification
        ↓
Business and Requirements Analysis
        ↓
Root Cause Investigation
        ↓
Research and Alternative Evaluation
        ↓
Solution Architecture
        ↓
Project Planning
        ↓
Reference Implementation
        ↓
Validation
        ↓
Results and Limitations
        ↓
Continuous Improvement
```

Why each method was selected, and whether it was executed in this repository or reconstructed afterwards, is recorded in [`docs/governance/methodology-register.md`](docs/governance/methodology-register.md). Case dossiers use Lean, DMAIC, Gemba, SIPOC, BPMN, FMEA, charters, WBS, RACI, architecture decision records, and financial sensitivity analysis only where that use is documented. None of this is a certification or an institutional endorsement.

Governance rules GOV-001 through GOV-011: [`docs/governance/governance-framework.md`](docs/governance/governance-framework.md).

## Reproduce

Requirements: Node.js 20+ and npm 9+.

```bash
npm ci
npm test
npm run typecheck
npm run lint
npm run build
npm run verify:financial
npm run verify:publication
npm run test:e2e
```

Laboratories use seed `42`. Money is calculated in integer cents. Regenerate PDFs with `npm run export:all-pdfs` when a document source changes.

## Contribute

[`CONTRIBUTING.md`](CONTRIBUTING.md) · [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) · [`SECURITY.md`](SECURITY.md)

Issues cover bugs, research proposals, and improvements. A pull request should state the problem, the change, its objective, the method, the evidence, the validation performed, and the intellectual-property provenance.

## Licenses

| Material | License |
|----------|---------|
| Eligible reference software | [Apache-2.0](LICENSE-APACHE-2.0) |
| Eligible documentation | [CC-BY-4.0](LICENSE-DOCUMENTATION) |
| Eligible synthetic data | [CC0-1.0](LICENSE-DATA) |
| Third-party material | Original terms ([notices](THIRD-PARTY-NOTICES)) |

Path map: [`LICENSING.md`](LICENSING.md). Citation: [`CITATION.cff`](CITATION.cff). History: [`CHANGELOG.md`](CHANGELOG.md). Historical audits: [`docs/audits/README.md`](docs/audits/README.md).

## Repository map

| Area | Path |
|------|------|
| Case studies | [`case-studies/`](case-studies/) |
| Governance, methodology, decisions, security | [`docs/`](docs/) |
| Reference laboratories | [`src/`](src/) |
| Tests | [`tests/`](tests/), [`e2e/`](e2e/) |
| Reproduction and publication checks | [`scripts/`](scripts/) |
