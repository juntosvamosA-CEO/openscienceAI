import type { EvidenceRecord } from './evidence';

export type MaturityStatus =
  | 'Conception & Architecture'
  | 'Early Implementation Initiative'
  | 'Solution Design & Consulting'
  | 'Independent Reference Prototype'
  | 'Production Deployed';

export interface ArchitectureLayerItem {
  layer: 'Layer A — Systems of Record'
    | 'Layer B — Integration Layer'
    | 'Layer C — Governed Operational Data'
    | 'Layer D — Workflow Automation'
    | 'Layer E — Business Intelligence'
    | 'Layer F — Governed AI Assistance';
  title: string;
  description: string;
  technologies: string[];
  securityControls: string[];
  deterministic: boolean;
}

export interface MetricDefinition {
  name: string;
  code: string;
  formula: string;
  source: string;
  unit: string;
  description: string;
  limitations: string;
}

export interface CaseStudy {
  id: string; // e.g. "hospitality-operations"
  title: string;
  publicAlternativeTitle: string;
  category:
    | 'Hospitality Tech & Data Integration'
    | 'AI SaaS & Systems Orchestration'
    | 'Digital Transformation & SME Cloud'
    | 'Warehouse Ops & Industrial Engineering'
    | 'Enterprise AI Operations & Contact Center Architecture';
  maturity: MaturityStatus;
  executiveSummary: string;
  problemStatement: string;
  anonymizationNotice: string;
  evidenceRegister: EvidenceRecord[];
  architectureLayers: ArchitectureLayerItem[];
  metricDefinitions: MetricDefinition[];
  demoAvailable: boolean;
  tags: string[];
}
