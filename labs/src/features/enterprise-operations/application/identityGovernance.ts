/**
 * E15 — Identity, Security & Governance helpers (simulation)
 * Browser role/tenant simulation ≠ production authN/authZ.
 */
import type { EnterpriseState } from '../domain/types';

export function redactSyntheticPii(text: string): {
  originalLength: number;
  redacted: string;
  patterns: string[];
} {
  const patterns: string[] = [];
  let redacted = text;
  if (/\bORD-\d{4,}\b/.test(redacted)) {
    redacted = redacted.replace(/\bORD-\d{4,}\b/g, '[REDACTED-ORDER]');
    patterns.push('order_id');
  }
  if (/\bMET-\d{4,}\b/.test(redacted)) {
    redacted = redacted.replace(/\bMET-\d{4,}\b/g, '[REDACTED-METER]');
    patterns.push('meter_id');
  }
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(redacted)) {
    redacted = redacted.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[REDACTED-EMAIL]');
    patterns.push('email');
  }
  if (/\b\+?\d{10,15}\b/.test(redacted)) {
    redacted = redacted.replace(/\b\+?\d{10,15}\b/g, '[REDACTED-PHONE]');
    patterns.push('phone');
  }
  return { originalLength: text.length, redacted, patterns };
}

export function dataClassificationForField(field: string): 'public' | 'internal' | 'confidential' | 'restricted' {
  const restricted = ['email', 'phone', 'meter', 'guest', 'ssn', 'iban'];
  if (restricted.some((r) => field.toLowerCase().includes(r))) return 'restricted';
  if (field.toLowerCase().includes('ticket') || field.toLowerCase().includes('interaction')) {
    return 'confidential';
  }
  if (field.toLowerCase().includes('metric') || field.toLowerCase().includes('queue')) {
    return 'internal';
  }
  return 'public';
}

export function retentionPolicySummary(): Array<{
  recordType: string;
  retainDays: number;
  rationale: string;
}> {
  return [
    { recordType: 'interaction_metadata', retainDays: 365, rationale: 'Operational QA and dispute window' },
    { recordType: 'audit_events', retainDays: 2555, rationale: 'Approx. 7-year control evidence' },
    { recordType: 'knowledge_versions', retainDays: 1825, rationale: 'Policy traceability' },
    { recordType: 'action_receipts', retainDays: 2555, rationale: 'Tool execution accountability' },
  ];
}

export function productionIsolationNote(): string {
  return [
    'Production architecture (proposed) would enforce tenant isolation independently of the UI via:',
    'Cloud Identity federation + MFA, IAM conditions, per-tenant service accounts,',
    'VPC Service Controls, IAP for admin surfaces, row-level security in BigQuery,',
    'and Apigee policies on integration APIs. This laboratory only simulates those boundaries in-process.',
  ].join(' ');
}

export function accessReviewRows(state: EnterpriseState): Array<{
  identity: string;
  role: string;
  tenants: string[];
  active: boolean;
}> {
  return state.agents.map((a) => ({
    identity: a.displayCode,
    role: a.role,
    tenants: a.tenantIds,
    active: a.active,
  }));
}
