# openscienceAI

**Applied Engineering & Open Research**

Maintained by **Luiz Paulo Estevez Todeschini**.

openscienceAI is an independent portfolio of applied engineering, operational research, enterprise architecture, project management, and digital transformation. It publishes anonymized case studies and synthetic reference laboratories.

GitHub is the primary experience. The executable laboratories under [`labs/`](labs/) are supporting evidence. This repository is not a commercial product, and it does not claim production deployments or measured operational savings.

## Navigation

1. **[Case studies](case-studies/)** — professional project libraries  
2. **[Research and methodology](docs/)** — governance, methods, decisions, security  
3. **[Engineering laboratories](labs/)** — reproducible synthetic implementations  
4. **[Contributing](CONTRIBUTING.md)** — collaboration and DCO  
5. **[Citation](CITATION.cff)** and **[licensing](LICENSING.md)**

## Flagship case studies

| Project | Domain | Business problem | Principal disciplines | Maturity | Library | Executive presentation | Blueprint | Validation |
|---------|--------|------------------|----------------------|----------|---------|------------------------|-----------|------------|
| [F&B Operations Intelligence](case-studies/hospitality-operations/foodops/) | Hospitality / food and beverage | Breakfast planning, stock, and closing depend on fragmented PMS, POS, and manual handoffs | Operations, process engineering, Microsoft-oriented architecture, financial reconciliation | Synthetic laboratory tested in CI. No live tenant claimed. | [Documents](case-studies/hospitality-operations/foodops/documents/) | [Read](case-studies/hospitality-operations/foodops/documents/02-executive-presentation.md) · [PDF](case-studies/hospitality-operations/foodops/exports/FoodOps-Executive-Presentation-Slides.pdf) | [Read](case-studies/hospitality-operations/foodops/documents/07-architecture-blueprint.md) | [Read](case-studies/hospitality-operations/foodops/documents/13-validation-experimental-results.md) · [PDF](case-studies/hospitality-operations/foodops/exports/FoodOps-Validation-Experimental-Results.pdf) |
| [AI-Augmented Warehouse Operations](case-studies/warehouse-operations/) | Automated fulfillment | Stow, pick, and slotting decisions lack a governed analytical loop | Operational research, storage, simulation, productivity | Synthetic policy simulation tested in CI. Field measurement pending. | [Documents](case-studies/warehouse-operations/documents/) | [Read](case-studies/warehouse-operations/documents/02-stakeholder-presentation.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Executive-Presentation-Slides.pdf) | [Read](case-studies/warehouse-operations/documents/07-architecture-blueprint.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Technical-Blueprint.pdf) | [Read](case-studies/warehouse-operations/documents/13-validation-experimental-results.md) · [PDF](case-studies/warehouse-operations/exports/Warehouse-Validation-Experimental-Results.pdf) |
| [AI-Native Enterprise Operations](case-studies/enterprise-operations/) | Multi-tenant operations | Customer operations and integration lack a governed tenancy and autonomy model | Enterprise architecture, integration, AI governance | Reference laboratory tested in CI. Not a corporate rollout. | [Documents](case-studies/enterprise-operations/documents/) | [Read](case-studies/enterprise-operations/documents/02-executive-presentation.md) · [PDF](case-studies/enterprise-operations/exports/Enterprise-Executive-Presentation-Slides.pdf) | [Read](case-studies/enterprise-operations/documents/07-architecture-blueprint.md) · [PDF](case-studies/enterprise-operations/exports/AI-Native-Enterprise-Operations-Strategic-Technical-Blueprint.pdf) | [Read](case-studies/enterprise-operations/documents/13-validation-experimental-results.md) · [PDF](case-studies/enterprise-operations/exports/Enterprise-Validation-Experimental-Results.pdf) |
| [Digital Business Operations Hub](case-studies/digital-business-hub/) | SME consulting / made-to-order commerce | Reporting, relationships, and production status are not in one auditable workspace | Business analysis, Google Workspace, CRM, operational automation | Design plus local reference logic tested in CI. Workspace tenant not deployed. | [Documents](case-studies/digital-business-hub/documents/) | [Read](case-studies/digital-business-hub/documents/02-executive-presentation.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Executive-Presentation-Slides.pdf) | [Read](case-studies/digital-business-hub/documents/07-architecture-blueprint.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Technical-Blueprint.pdf) | [Read](case-studies/digital-business-hub/documents/13-validation-experimental-results.md) · [PDF](case-studies/digital-business-hub/exports/Hub-Validation-Experimental-Results.pdf) |

The hospitality parent architecture is [Hospitality Operations Intelligence](case-studies/hospitality-operations/). Technical identifiers for the F&B program remain `foodops` and `EVID-FOPS-*`.

## Method

```text
Operational Immersion → Problem Identification → Business Analysis
→ Root Cause Investigation → Research → Solution Architecture
→ Project Planning → Reference Implementation → Validation
→ Results and Limitations → Continuous Improvement
```

Methodology register: [`docs/governance/methodology-register.md`](docs/governance/methodology-register.md).  
Governance (GOV-001 … GOV-011): [`docs/governance/governance-framework.md`](docs/governance/governance-framework.md).  
Historical audits: [`docs/archive/`](docs/archive/).

## Reproduce

```bash
cd labs
npm ci
npm test
npm run typecheck
npm run lint
npm run build
npm run verify:financial
npm run verify:publication
npm run test:e2e
```

Details: [`labs/README.md`](labs/README.md). Laboratories use seed `42`. Money is calculated in integer cents.

## Contribute

[`CONTRIBUTING.md`](CONTRIBUTING.md) · [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) · [`SECURITY.md`](SECURITY.md)

## Licenses

| Material | License |
|----------|---------|
| Eligible reference software | [Apache-2.0](LICENSE-APACHE-2.0) |
| Eligible documentation | [CC-BY-4.0](LICENSE-DOCUMENTATION) |
| Eligible synthetic data | [CC0-1.0](LICENSE-DATA) |
| Third-party material | Original terms ([notices](THIRD-PARTY-NOTICES)) |

Path map: [`LICENSING.md`](LICENSING.md). Citation: [`CITATION.cff`](CITATION.cff). History: [`CHANGELOG.md`](CHANGELOG.md).
