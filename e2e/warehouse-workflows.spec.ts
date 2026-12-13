import { test, expect } from '@playwright/test';

/**
 * Warehouse E2E — assert business outcomes, not mere clicks.
 */
test.describe('Warehouse workflows', () => {
  test.beforeEach(async ({ page }) => {
    page.removeAllListeners('dialog');
    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await page.goto('/#warehouse', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.evaluate(() => window.localStorage.removeItem('openscienceai.warehouse.snapshot.v1'));
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(page.getByTestId('warehouse-workbench')).toBeVisible({ timeout: 30_000 });
    await page.getByTestId('wh-reset-seed').click();
  });

  test('WH01 control room shows backlog and null-safe occupancy', async ({ page }) => {
    await page.getByTestId('module-W01').click();
    const kpis = page.getByTestId('control-room-kpis');
    await expect(kpis).toContainText('Stow backlog');
    await expect(kpis).toContainText('Occupancy');
    await expect(page.getByTestId('wh-stat-stow-backlog')).toContainText(/Stow backlog: [1-9]/);
  });

  test('WH02 facility model renders multi-floor synthetic layout', async ({ page }) => {
    await page.getByTestId('module-W02').click();
    await expect(page.getByTestId('facility-model')).toContainText('Synthetic Floor');
  });

  test('WH03 storage intel distinguishes feasible vs infeasible for long item', async ({ page }) => {
    await page.getByTestId('module-W03').click();
    await page.getByTestId('storage-product').selectOption('PRD-LONG');
    await expect(page.getByTestId('storage-summary')).toContainText(/Infeasible [1-9]/);
    await expect(page.getByTestId('storage-summary')).toContainText('volume alone');
  });

  test('WH04 task-bound recommendations; manual stow completes without L3', async ({ page }) => {
    await expect(page.getByTestId('wh-stat-stow-backlog')).toContainText('Stow backlog: 2');
    await page.getByTestId('module-W04').click();
    await expect(page.getByTestId('slot-task-meta')).toContainText('product=');
    await expect(page.getByTestId('slot-recommendations')).toContainText('score=');
    await expect(page.getByTestId('slot-recommendations')).toContainText('not proven global optimum');
    await page.getByTestId('manual-stow-top').click();
    await expect(page.getByTestId('wh-log')).toContainText(/manual stow TSK-/);
    await expect(page.getByTestId('wh-stat-stow-backlog')).toContainText('Stow backlog: 1');
  });

  test('WH04 recommendation-driven execution requires L3 approve+execute', async ({ page }) => {
    await page.getByTestId('module-W04').click();
    await page.getByTestId('request-l3-top').click();
    await expect(page.getByTestId('wh-log')).toContainText(/L3 request/);
    await page.getByTestId('approve-slot-l3').click();
    await page.getByTestId('apply-top-slot').click();
    await expect(page.getByTestId('wh-log')).toContainText(/recommendation stow/);
    await expect(page.getByTestId('wh-stat-stow-backlog')).toContainText(/Stow backlog: [01]/);
  });

  test('WH07 exception resolve reduces open count and keeps audit path', async ({ page }) => {
    await expect(page.getByTestId('wh-stat-exceptions')).toContainText(/Open exceptions: [1-9]/);
    await page.getByTestId('module-W07').click();
    await page.getByTestId('resolve-EXC-0001').click();
    await expect(page.getByTestId('wh-stat-exceptions')).toContainText('Open exceptions: 0');
    await expect(page.getByTestId('wh-log')).toContainText('resolve EXC-0001');
  });

  test('WH08 experiment produces four arms with paired differences', async ({ page }) => {
    await page.getByTestId('module-W08').click();
    await page.getByTestId('run-experiment').click();
    const results = page.getByTestId('experiment-results');
    await expect(results).toContainText('A_manual');
    await expect(results).toContainText('D_combined');
    await expect(results).toContainText('Not measured');
    await expect(page.getByTestId('paired-differences')).toContainText('H1');
    await expect(page.getByTestId('paired-differences')).toContainText('H2');
    await expect(page.getByTestId('paired-differences')).toContainText('H3');
    const thru = page.getByTestId('thru-A_manual');
    await expect(thru).toBeVisible();
    const text = (await thru.innerText()).trim();
    // Positive completed → positive rate; zero completed with elapsed → 0; elapsed=0 → n/a
    expect(text === 'n/a' || text === '0' || Number(text) > 0).toBeTruthy();
  });

  test('WH11 knowledge returns attributed approved SOP', async ({ page }) => {
    await page.getByTestId('module-W11').click();
    await page.getByTestId('knowledge-query').fill('stow safety');
    await expect(page.getByTestId('knowledge-hits')).toContainText('SOP-STOW-001');
    await expect(page.getByTestId('knowledge-hits')).toContainText('Source:');
    await expect(page.getByTestId('knowledge-hits')).not.toContainText('SOP-DRAFT-099');
  });

  test('WH12 blocks L4 and binds L3 approval to a stow operation', async ({ page }) => {
    await page.getByTestId('module-W12').click();
    await page.getByTestId('request-l4-blocked').click();
    await expect(page.getByTestId('wh-log')).toContainText(/L4|ERROR/i);
    await page.getByTestId('request-l3').click();
    await expect(page.getByTestId('approval-list')).toContainText('pending');
    await page.getByTestId('wh-role-select').selectOption('ops_manager');
    await page.getByTestId('approve-l3').click();
    await expect(page.getByTestId('approval-list')).toContainText('approved');
    await page.getByTestId('execute-l3-stow').click();
    await expect(page.getByTestId('approval-list')).toContainText('consumed');
    await expect(page.getByTestId('wh-log')).toContainText('L3 stow executed');
    // Business outcome: stow backlog decreased after approved execution
    await expect(page.getByTestId('wh-stat-stow-backlog')).toContainText(/Stow backlog: [0-1]/);
  });

  test('WH-persist save and reload restores completed pick outcome', async ({ page }) => {
    await page.getByTestId('complete-pick').click();
    await expect(page.getByTestId('wh-log')).toContainText(/pick TSK-/);
    await page.getByTestId('wh-save-local').click();
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(page.getByTestId('warehouse-workbench')).toBeVisible({ timeout: 30_000 });
    // After reload without reset, pick should remain completed (not queued again for TSK-0003)
    await page.getByTestId('complete-pick').click();
    await expect(page.getByTestId('wh-log')).toContainText('No queued pick');
  });
});
