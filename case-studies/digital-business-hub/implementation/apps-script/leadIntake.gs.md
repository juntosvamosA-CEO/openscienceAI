# leadIntake.gs — Form → Contacts / Leads

**Status:** Locally tested via TypeScript `leadDedup.ts`. **Not deployed** to Client Helix Workspace.

```javascript
/**
 * Normalizes email for dedup (plus-address stripping disabled).
 */
function normalizeEmail_(email) {
  return String(email || '').trim().toLowerCase();
}

/**
 * Inserts or links a lead from a Google Form response.
 * @param {GoogleAppsScript.Events.FormsOnFormSubmit} e
 */
function onLeadFormSubmit(e) {
  const responses = e.response.getItemResponses();
  const email = responses.find(r => r.getItem().getTitle() === 'Work email')?.getResponse();
  const norm = normalizeEmail_(email);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const contacts = ss.getSheetByName('Contacts');
  const leads = ss.getSheetByName('Leads');
  const formId = e.response.getId();

  // Idempotency: skip duplicate form response id
  const existing = findRowByColumn_(leads, 'form_response_id', formId);
  if (existing) {
    appendImportLog_('lead_intake', 'partial', 1, 0, 1, 'Duplicate form_response_id');
    return;
  }

  const survivorContactId = findOrCreateContact_(contacts, norm, responses);
  leads.appendRow([
    Utilities.getUuid(), // record_id → replace with HEL-CNT policy in production
    survivorContactId,
    'web_form',
    'new',
    50,
    Session.getActiveUser().getEmail(),
    formId,
    '',
    new Date().toISOString(),
  ]);
  appendImportLog_('lead_intake', 'success', 1, 1, 0, '');
}
```