import type { HubContact, HubLead } from './types.ts';

/** Normalize email for dedup; plus-address stripping intentionally disabled per hub policy. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export interface ContactDedupGroup {
  normalized_email: string;
  contact_ids: string[];
  survivor_id: string;
  merged_ids: string[];
}

export interface LeadDedupResult {
  groups: ContactDedupGroup[];
  duplicate_leads: Array<{ lead_id: string; duplicate_of: string; reason: string }>;
}

/**
 * Resolve duplicate contacts using email-normalized key (and optional dedup_hash alignment).
 * Survivor = earliest created_at among non-deleted rows.
 */
export function resolveDuplicateContacts(contacts: HubContact[]): ContactDedupGroup[] {
  const active = contacts.filter((c) => !c.is_deleted);
  const byEmail = new Map<string, HubContact[]>();

  for (const c of active) {
    if (!c.email) continue;
    const key = normalizeEmail(c.email);
    const bucket = byEmail.get(key) ?? [];
    bucket.push(c);
    byEmail.set(key, bucket);
  }

  const groups: ContactDedupGroup[] = [];
  for (const [normalized_email, bucket] of byEmail) {
    if (bucket.length < 2) continue;
    const sorted = [...bucket].sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
    const survivor_id = sorted[0].record_id;
    const merged_ids = sorted.slice(1).map((c) => c.record_id);
    groups.push({
      normalized_email,
      contact_ids: sorted.map((c) => c.record_id),
      survivor_id,
      merged_ids,
    });
  }
  return groups;
}

/** Flag leads that collide on form idempotency or duplicate contact pairs. */
export function dedupeLeads(leads: HubLead[], contacts: HubContact[]): LeadDedupResult {
  const duplicate_leads: LeadDedupResult['duplicate_leads'] = [];
  const seenForm = new Map<string, string>();

  for (const lead of leads) {
    if (lead.duplicate_of) {
      duplicate_leads.push({
        lead_id: lead.record_id,
        duplicate_of: lead.duplicate_of,
        reason: 'explicit_duplicate_of',
      });
    }
    if (lead.form_response_id) {
      const prior = seenForm.get(lead.form_response_id);
      if (prior) {
        duplicate_leads.push({
          lead_id: lead.record_id,
          duplicate_of: prior,
          reason: 'duplicate_form_response_id',
        });
      } else {
        seenForm.set(lead.form_response_id, lead.record_id);
      }
    }
  }

  const contactGroups = resolveDuplicateContacts(contacts);
  for (const group of contactGroups) {
    const relatedLeads = leads.filter((l) => group.contact_ids.includes(l.contact_id));
    if (relatedLeads.length > 1) {
      const survivorLead = relatedLeads.find((l) => l.contact_id === group.survivor_id);
      const anchor = survivorLead?.record_id ?? relatedLeads[0].record_id;
      for (const lead of relatedLeads) {
        if (lead.record_id !== anchor && !lead.duplicate_of) {
          duplicate_leads.push({
            lead_id: lead.record_id,
            duplicate_of: anchor,
            reason: 'duplicate_contact_email',
          });
        }
      }
    }
  }

  return { groups: contactGroups, duplicate_leads };
}