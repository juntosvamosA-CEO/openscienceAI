# importLog.gs — Import audit rows

**Status:** **Pending Workspace validation** (time-driven triggers, execution quotas). Pattern reviewed locally. **Not deployed** to Client Helix Workspace.

```javascript
/**
 * Appends a row to Import logs after any ETL handler.
 */
function appendImportLog_(jobName, status, rowsRead, rowsUpserted, rowsRejected, errorSummary) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const log = ss.getSheetByName('Import logs');
  const started = new Date();
  log.appendRow([
    'HEL-IMP-' + Utilities.getUuid().slice(0, 8),
    jobName,
    started.toISOString(),
    new Date().toISOString(),
    status,
    rowsRead,
    rowsUpserted,
    rowsRejected,
    errorSummary || '',
    '',
  ]);
}
```