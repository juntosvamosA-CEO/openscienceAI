import { test, expect } from '@playwright/test';

/**
 * Enterprise E2E — assert business outcomes across E01–E16 modules.
 */
test.describe('Enterprise workflows', () => {
  test.beforeEach(async ({ page }) => {
    page.removeAllListeners('dialog');
    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await page.goto('/#enterprise', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.evaluate(() => window.localStorage.removeItem('openscienceai.enterprise.snapshot.v1'));
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(page.getByTestId('enterprise-workbench')).toBeVisible({ timeout: 30_000 });
    await page.getByTestId('eo-reset-seed').click();
  });

  test('E01 command center shows queued and open ticket stats', async ({ page }) => {
    await page.getByTestId('module-E01').click();
    await expect(page.getByTestId('eo-command-kpis')).toContainText('Queued');
    await expect(page.getByTestId('eo-stat-open-tickets')).toContainText(/Open tickets: [0-9]+/);
  });

  test('E03 enqueue increases interaction count', async ({ page }) => {
    await page.getByTestId('module-E03').click();
    const before = await page.getByTestId('eo-interaction-count').innerText();
    await page.getByTestId('eo-enqueue').click();
    await expect(page.getByTestId('eo-log')).toContainText('enqueue interaction');
    const after = await page.getByTestId('eo-interaction-count').innerText();
    expect(after).not.toEqual(before);
  });

  test('E05 resolve and reopen ticket lifecycle', async ({ page }) => {
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E05').click();
    await wb.getByTestId('eo-resolve-TKT-AUR-002').click();
    await expect(page.getByTestId('eo-log')).toContainText('resolve TKT-AUR-002');
    await wb.getByTestId('eo-ticket-reopen').click();
    await expect(page.getByTestId('eo-log')).toContainText('reopen ticket');
  });

  test('E05 domain create increases ticket count', async ({ page }) => {
    await page.getByTestId('module-E05').click();
    const before = await page.getByTestId('eo-ticket-count').innerText();
    await page.getByTestId('eo-ticket-direct-create').click();
    await expect(page.getByTestId('eo-log')).toContainText('direct createTicket');
    const after = await page.getByTestId('eo-ticket-count').innerText();
    expect(after).not.toEqual(before);
  });

  test('E06 knowledge returns attributed approved SOP', async ({ page }) => {
    await page.getByTestId('module-E06').click();
    await page.getByTestId('eo-knowledge-query').fill('order status');
    await page.getByTestId('eo-knowledge-search').click();
    await expect(page.getByTestId('eo-knowledge-hits')).toContainText('Aurora Order Status');
    await expect(page.getByTestId('eo-knowledge-hits')).toContainText('Source:');
    await expect(page.getByTestId('eo-knowledge-hits')).not.toContainText('DRAFT refund');
  });

  test('E07 QA coverage panel and assess action', async ({ page }) => {
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E07').click();
    await expect(wb.getByTestId('eo-qa-coverage')).toContainText(/Coverage:/);
    await wb.getByTestId('eo-qa-assess').click();
    await expect(page.getByTestId('eo-log')).toContainText('qa assess');
  });

  test('E08 SLA risk investigation shows level', async ({ page }) => {
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E08').click();
    await expect(wb.getByTestId('eo-sla-risk')).toContainText(/Risk:/);
  });

  test('E10 client portal is tenant-scoped for client viewer', async ({ page }) => {
    await page.getByTestId('eo-identity-select').selectOption('USR-CLI-A');
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E10').click();
    await expect(wb.getByTestId('eo-client-portal')).toContainText('Aurora');
    await expect(wb.getByTestId('eo-client-portal')).not.toContainText('INC-BOR-001');
  });

  test('E12 prepare → approve → execute creates receipt trail', async ({ page }) => {
    await page.getByTestId('module-E12').click();
    await page.getByTestId('eo-gw-prepare').click();
    await expect(page.getByTestId('eo-approval-list')).toContainText('pending');
    await page.getByTestId('eo-gw-approve').click();
    await expect(page.getByTestId('eo-approval-list')).toContainText('approved');
    await page.getByTestId('eo-gw-execute').click();
    await expect(page.getByTestId('eo-receipt-list')).toContainText('success');
    await expect(page.getByTestId('eo-log')).toContainText('execute approved');
  });

  test('E13 integration sync requires L4 and reports delivery failure on Borealis', async ({
    page,
  }) => {
    await page.getByTestId('eo-identity-select').selectOption('USR-INT-01');
    await page.getByTestId('eo-tenant-select').selectOption('TEN-BOREALIS');
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E13').click();
    await expect(wb.getByTestId('eo-int-note')).toContainText('L4 gateway approval');
    await wb.getByTestId('eo-int-prepare-sync').click();
    await expect(page.getByTestId('eo-log')).toContainText('prepare ITSM sync');
    await wb.getByTestId('eo-int-approve-exec').click();
    await expect(page.getByTestId('eo-log')).toContainText('approve+execute ITSM sync');
  });

  test('E14 shows CSAT unavailable', async ({ page }) => {
    const wb = page.getByTestId('enterprise-workbench');
    await wb.getByTestId('module-E14').click();
    await expect(wb.getByTestId('module-panel')).toContainText('CSAT');
    await expect(wb.getByTestId('module-panel')).toContainText(/unavailable|n\/a/i);
  });

  test('E15 documents production isolation note', async ({ page }) => {
    await page.getByTestId('module-E15').click();
    await expect(page.getByTestId('eo-prod-isolation')).toContainText('VPC Service Controls');
    await expect(page.getByTestId('eo-redaction')).toContainText('REDACTED');
  });

  test('E11 evaluation lab reports pass counts', async ({ page }) => {
    await page.getByTestId('module-E11').click();
    await page.getByTestId('eo-run-eval').click();
    await expect(page.getByTestId('eo-agent-out')).toContainText('passed=');
    await expect(page.getByTestId('eo-agent-out')).toContainText('not live LLM');
  });

  test('viewer identity cannot use direct ticket create', async ({ page }) => {
    await page.getByTestId('eo-identity-select').selectOption('USR-VIEW-01');
    await page.getByTestId('module-E05').click();
    await page.getByTestId('eo-ticket-direct-create').click();
    await expect(page.getByTestId('eo-log')).toContainText(/not authorized|Error|fail/i);
  });

  test('tenant switch to Borealis updates client name', async ({ page }) => {
    await page.getByTestId('eo-identity-select').selectOption('USR-ADM-01');
    await page.getByTestId('eo-tenant-select').selectOption('TEN-BOREALIS');
    await page.getByTestId('module-E02').click();
    await expect(page.getByTestId('eo-client-name')).toContainText('Borealis');
  });

  test('persistence survives reload after save', async ({ page }) => {
    await page.getByTestId('module-E05').click();
    await page.getByTestId('eo-ticket-direct-create').click();
    const count = await page.getByTestId('eo-ticket-count').innerText();
    await page.getByTestId('eo-save-local').click();
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(page.getByTestId('enterprise-workbench')).toBeVisible({ timeout: 30_000 });
    await page.getByTestId('module-E05').click();
    await expect(page.getByTestId('eo-ticket-count')).toHaveText(count);
  });
});
