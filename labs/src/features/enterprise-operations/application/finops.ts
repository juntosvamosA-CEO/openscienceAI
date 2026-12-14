/**
 * E16 — FinOps & Commercial Intelligence (illustrative; not audited TCO)
 */
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState } from '../domain/types';
import { assertPermission } from './permissions';

export interface FinOpsModel {
  tenantId: string;
  period: string;
  totalCostCents: number;
  contacts: number;
  costPerContactCents: number | null;
  byCategory: Record<string, number>;
  fteBasedMonthlyCents: number;
  outcomeOrientedMonthlyCents: number;
  comparisonNote: string;
  tcoSensitivity: Array<{ label: string; annualCents: number; assumption: string }>;
  limitations: string;
}

export function buildFinOpsModel(
  state: EnterpriseState,
  tenantId: string,
  period = '2026-07'
): FinOpsModel {
  assertPermission(state, 'metrics.read');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);
  const records = state.costRecords.filter((c) => c.tenantId === tenantId && c.period === period);
  const contract = state.contracts.find((c) => c.tenantId === tenantId);
  const byCategory: Record<string, number> = {};
  let total = 0;
  let contacts = 0;
  for (const r of records) {
    byCategory[r.category] = (byCategory[r.category] ?? 0) + r.amountCents;
    total += r.amountCents;
    contacts = Math.max(contacts, r.contactsInPeriod);
  }

  const fteBasedMonthlyCents = contract?.monthlyFeeCents ?? total;
  const outcomeOrientedMonthlyCents = contacts > 0 ? Math.round(contacts * 450) : fteBasedMonthlyCents;

  return {
    tenantId,
    period,
    totalCostCents: total,
    contacts,
    costPerContactCents: contacts > 0 ? total / contacts : null,
    byCategory,
    fteBasedMonthlyCents,
    outcomeOrientedMonthlyCents,
    comparisonNote:
      'FTE-based fee is contractual synthetic MSA; outcome-oriented uses illustrative €4.50/contact. Neither is a measured production ROI.',
    tcoSensitivity: [
      {
        label: 'base',
        annualCents: fteBasedMonthlyCents * 12,
        assumption: 'Flat MSA fee',
      },
      {
        label: 'volume_+20pct',
        annualCents: Math.round(outcomeOrientedMonthlyCents * 1.2 * 12),
        assumption: '+20% contacts under outcome pricing',
      },
      {
        label: 'volume_-20pct',
        annualCents: Math.round(outcomeOrientedMonthlyCents * 0.8 * 12),
        assumption: '-20% contacts under outcome pricing',
      },
    ],
    limitations:
      'Illustrative FinOps laboratory model. No claimed savings, audited TCO, or customer-approved commercial terms.',
  };
}
