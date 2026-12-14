/**
 * Canonical evidence catalog — single import surface for the portfolio UI.
 * Claim text lives only in case-study / governance evidence.json files.
 */

import hospitalityEvidenceJson from '../../../case-studies/hospitality-operations/results/evidence.json';
import foodopsEvidenceJson from '../../../case-studies/hospitality-operations/foodops/results/evidence.json';
import hubEvidenceJson from '../../../case-studies/digital-business-hub/results/evidence.json';
import warehouseEvidenceJson from '../../../case-studies/warehouse-operations/results/evidence.json';
import enterpriseEvidenceJson from '../../../case-studies/enterprise-operations/results/evidence.json';
import portfolioEvidenceJson from '../../../docs/governance/portfolio-evidence.json';
import {
  assertUniqueAcrossRegisters,
  parseEvidenceRegister,
  type EvidenceRegisterFile,
} from '../lib/evidenceValidation';
import type { EvidenceRecord } from '../types/evidence';

const hospitalityRegister = parseEvidenceRegister(hospitalityEvidenceJson, 'hospitality-operations');
const foodopsRegister = parseEvidenceRegister(foodopsEvidenceJson, 'foodops-365');
const hubRegister = parseEvidenceRegister(hubEvidenceJson, 'digital-business-hub');
const warehouseRegister = parseEvidenceRegister(warehouseEvidenceJson, 'warehouse-operations');
const enterpriseRegister = parseEvidenceRegister(enterpriseEvidenceJson, 'enterprise-operations');
const portfolioRegister = parseEvidenceRegister(portfolioEvidenceJson);

assertUniqueAcrossRegisters([
  hospitalityRegister,
  foodopsRegister,
  hubRegister,
  warehouseRegister,
  enterpriseRegister,
  portfolioRegister,
]);

export const HOSPITALITY_EVIDENCE: EvidenceRecord[] = hospitalityRegister.records;
export const FOODOPS_EVIDENCE: EvidenceRecord[] = foodopsRegister.records;
export const DIGITAL_HUB_EVIDENCE: EvidenceRecord[] = hubRegister.records;
export const WAREHOUSE_EVIDENCE: EvidenceRecord[] = warehouseRegister.records;
export const ENTERPRISE_EVIDENCE: EvidenceRecord[] = enterpriseRegister.records;
export const PORTFOLIO_EVIDENCE: EvidenceRecord[] = portfolioRegister.records;
export const PORTFOLIO_EVIDENCE_GAPS = portfolioRegister.gaps ?? [];

export const ALL_CASE_STUDY_EVIDENCE_REGISTERS: EvidenceRegisterFile[] = [
  hospitalityRegister,
  foodopsRegister,
  hubRegister,
  warehouseRegister,
  enterpriseRegister,
];

export const ALL_EVIDENCE_REGISTERS: EvidenceRegisterFile[] = [
  hospitalityRegister,
  foodopsRegister,
  hubRegister,
  warehouseRegister,
  enterpriseRegister,
  portfolioRegister,
];

export function getEvidenceByCaseStudyId(caseStudyId: string): EvidenceRecord[] {
  const match = ALL_CASE_STUDY_EVIDENCE_REGISTERS.find((r) => r.caseStudyId === caseStudyId);
  if (!match) {
    throw new Error(`No canonical evidence register for case study: ${caseStudyId}`);
  }
  return match.records;
}
