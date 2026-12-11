/**
 * NASA Open Science 101 Evidence Classification System
 * Every architectural claim, performance indicator, or operational finding
 * must be explicitly tagged to avoid inflating assertions or confusing proposals with facts.
 */

export type EvidenceCategory =
  | 'Publicly Documented'
  | 'Directly Observed'
  | 'User-Reported'
  | 'Inferred'
  | 'Proposed'
  | 'Implemented in Prototype'
  | 'Tested'
  | 'Measured'
  | 'Not Verified';

export interface EvidenceRecord {
  id: string; // e.g. "EVID-HOSP-001"
  claim: string;
  category: EvidenceCategory;
  context: string;
  verificationMethod: string;
  artifactRef?: string;
  testedInCi: boolean;
  notes?: string;
}

export interface ADRRecord {
  id: string; // e.g. "ADR-0001"
  title: string;
  status: 'Accepted' | 'Proposed' | 'Superseded' | 'Rejected';
  date: string;
  context: string;
  decision: string;
  consequences: {
    positive: string[];
    negative: string[];
    neutral?: string[];
  };
  complianceGuidelines?: string[];
}
