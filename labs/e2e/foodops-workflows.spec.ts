import { test, expect } from '@playwright/test';
import path from 'node:path';
import { writeFile, unlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';

async function openFoodOps(page: import('@playwright/test').Page) {
  // Clear once before first navigation — do NOT use addInitScript (it would wipe storage on reload).
  // Accept confirm() for Reset without stacking listeners across tests.
  page.removeAllListeners('dialog');
  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });
  await page.goto('/#foodops', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.evaluate(() => window.localStorage.removeItem('openscienceai.foodops.snapshot.v1'));
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
  await expect(page.getByTestId('foodops-workbench')).toBeVisible({ timeout: 30_000 });
  await page.getByTestId('reset-seed').click();
}

test.describe('FoodOps independent workflows', () => {
  test('WF01 procurement multi-line and partial receiving', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F03').click();
    await page.getByTestId('po-supplier').selectOption('SUP-NORDIC');
    await page.getByTestId('po-product').selectOption('PRD-EGG');
    await page.getByTestId('po-packs').fill('48');
    await page.getByTestId('add-po-line').click();
    await page.getByTestId('po-product').selectOption('PRD-BREAD');
    await page.getByTestId('po-packs').fill('2');
    await page.getByTestId('add-po-line').click();
    await expect(page.getByTestId('po-draft-lines')).toContainText('PRD-EGG');
    await expect(page.getByTestId('po-draft-lines')).toContainText('PRD-BREAD');
    await page.getByTestId('create-submit-po').click();
    await expect(page.getByTestId('po-table')).toContainText('submitted');
    await page.locator('[data-testid^="approve-po-"]').first().click();
    await page.locator('[data-testid^="send-po-"]').first().click();
    await page.getByTestId('module-F04').click();
    await page.locator('[data-testid^="accept-"]').first().fill('42');
    await page.getByTestId('post-receipt').click();
    await page.getByTestId('module-F11').click();
    await expect(page.getByTestId('exception-list')).toContainText('RECEIPT_QTY_MISMATCH');
  });

  test('WF02 inventory transfer', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F05').click();
    const before = await page.getByTestId('egg-stock').textContent();
    await page.getByTestId('transfer-qty').fill('5');
    await page.getByTestId('transfer-stock').click();
    await expect(page.getByTestId('egg-stock')).not.toHaveText(before ?? '');
  });

  test('WF03 physical count and adjustment', async ({ page }) => {
    await openFoodOps(page);
    const eggsBefore = await page.getByTestId('egg-stock').textContent();
    await page.getByTestId('module-F06').click();
    await page.getByTestId('start-count').click();
    // Counted eggs default 90 vs expected opening 100 → adjustment of -10 on approve
    await page.getByRole('button', { name: 'Save synced' }).click();
    await expect(page.getByTestId('count-status')).toContainText('synced_pending_approval');
    await page.getByRole('button', { name: 'Manager approve adjustments' }).click();
    await expect(page.getByTestId('count-status')).toContainText('approved_posted');
    await expect(page.getByTestId('egg-stock')).not.toHaveText(eggsBefore ?? '');
    await expect(page.getByTestId('egg-stock')).toHaveText('90');
  });

  test('WF04 waste recording', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F07').click();
    await page.getByTestId('post-waste').click();
    await expect(page.getByText(/WST-/)).toBeVisible();
  });

  test('WF05 POS sale and cancellation', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F08').click();
    await page.getByTestId('pos-external-id').fill('E2E-SALE-1');
    await page.getByTestId('pos-sale').click();
    await expect(page.getByTestId('pos-external-id')).toHaveValue('E2E-SALE-1');
    await page.getByTestId('pos-cancel').click();
    await expect(page.locator('text=cancelled=true').or(page.getByText('E2E-SALE-1-C'))).toBeVisible();
  });

  test('WF06 invoice matching and approval path', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F03').click();
    await page.getByTestId('po-packs').fill('2');
    await page.getByTestId('create-submit-po').click({ force: true });
    await page.locator('[data-testid^="approve-po-"]').first().click({ force: true });
    await page.locator('[data-testid^="send-po-"]').first().click({ force: true });
    await page.getByTestId('module-F04').click();
    await page.getByTestId('post-receipt').click({ force: true });
    await page.getByTestId('module-F09').click();
    await expect(page.getByTestId('invoice-po')).toBeVisible();
    await page.getByTestId('invoice-qty').fill('2');
    await page.getByTestId('invoice-price').fill('450');
    await page.getByTestId('three-way-match').click({ force: true });
    await expect(page.getByTestId('invoice-table')).toContainText('INV-');
    await expect(page.getByTestId('invoice-table')).toContainText('matched');
    await expect(page.getByTestId('invoice-table')).toContainText('staged');
    await page.locator('[data-testid^="finance-approve-"]').first().click({ force: true });
    await expect(page.getByTestId('invoice-table')).toContainText('approved_simulated');
  });

  test('WF07 breakfast planning with standards', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F10').click();
    await page.getByTestId('bf-service-date').fill('2026-10-16');
    await page.getByTestId('bf-std-qty').fill('2.5');
    await page.getByTestId('bf-upsert-standard').click();
    await page.getByTestId('bf-adults').fill('20');
    await page.getByTestId('bf-forecast').click();
    await expect(page.getByTestId('bf-lines')).toBeVisible();
  });

  test('WF08 exception ownership and resolution', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F03').click();
    await page.getByTestId('po-packs').fill('10');
    await page.getByTestId('create-submit-po').click();
    await page.locator('[data-testid^="approve-po-"]').first().click();
    await page.locator('[data-testid^="send-po-"]').first().click();
    await page.getByTestId('module-F04').click();
    await expect(page.getByTestId('receive-po')).toBeVisible();
    const accept = page.locator('[data-testid^="accept-"]').first();
    await accept.waitFor({ state: 'visible' });
    await accept.fill('7');
    const post = page.getByTestId('post-receipt');
    await post.scrollIntoViewIfNeeded();
    // Mobile viewport can leave the button in a continuous layout thrash; force is acceptable here.
    await post.click({ force: true, timeout: 15_000 });
    await page.getByTestId('module-F11').click();
    await page.locator('[data-testid^="exc-resolve-"]').first().click();
    await page.locator('[data-testid^="exc-close-"]').first().click();
    await expect(page.getByTestId('exception-list')).toContainText('CLOSED');
  });

  test('WF09 snapshot persistence after reload', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F03').click();
    await page.getByTestId('create-submit-po').click();
    await expect(page.getByTestId('po-table')).toContainText('submitted');
    await page.getByTestId('save-local').click();
    await page.reload();
    await expect(page.getByTestId('foodops-workbench')).toBeVisible({ timeout: 30_000 });
    await page.getByTestId('module-F03').click();
    await expect(page.getByTestId('po-table')).toContainText('submitted');
  });

  test('WF10 invalid snapshot rejection', async ({ page }) => {
    await openFoodOps(page);
    const bad = path.join(tmpdir(), `foodops-bad-${Date.now()}.json`);
    await writeFile(bad, JSON.stringify({ schemaVersion: '0.0.0', state: {} }));
    await page.getByTestId('import-snapshot').setInputFiles(bad);
    await expect(page.getByTestId('import-error')).toContainText(/Unsupported FoodOps snapshot schema/i);
    await unlink(bad).catch(() => undefined);
  });

  test('WF11 analytics breakfast cost unavailable', async ({ page }) => {
    await openFoodOps(page);
    await page.getByTestId('module-F12').click();
    await expect(page.getByTestId('metric-breakfast_cost_per_cover')).toContainText('unavailable');
    await expect(page.getByTestId('metric-breakfast_cost_per_cover')).toContainText('n/a');
  });
});
