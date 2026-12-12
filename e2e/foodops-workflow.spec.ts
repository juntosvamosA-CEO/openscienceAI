import { test, expect } from '@playwright/test';

test.describe('FoodOps form workflows', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.removeItem('openscienceai.foodops.snapshot.v1');
    });
    await page.goto('/#foodops');
    await expect(page.getByTestId('foodops-workbench')).toBeVisible({ timeout: 30_000 });
    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await page.getByTestId('reset-seed').click();
  });

  test('PO → approve → send → receive via forms (not scenario buttons)', async ({ page }) => {
    await page.getByTestId('module-F03').click();
    await page.getByTestId('po-packs').fill('48');
    await page.getByTestId('create-submit-po').click();
    await expect(page.getByTestId('po-table')).toContainText('submitted');

    // Approve the submitted PO — button test id includes dynamic PO id
    const approve = page.locator('[data-testid^="approve-po-"]').first();
    await expect(approve).toBeVisible();
    await approve.click();

    const send = page.locator('[data-testid^="send-po-"]').first();
    await expect(send).toBeVisible();
    await send.click();

    await page.getByTestId('module-F04').click();
    await expect(page.getByTestId('receive-po')).toBeVisible();
    // Accept fewer than ordered to create exception
    const acceptInput = page.locator('[data-testid^="accept-"]').first();
    await acceptInput.fill('42');
    await page.getByTestId('post-receipt').click();

    await page.getByTestId('module-F11').click();
    await expect(page.getByTestId('exception-list')).toContainText('RECEIPT_QTY_MISMATCH');

    const eggs = page.getByTestId('egg-stock');
    await expect(eggs).not.toHaveText('100');
  });

  test('module navigation and analytics null-safe render', async ({ page }) => {
    for (const id of ['F01', 'F05', 'F12', 'F14']) {
      await page.getByTestId(`module-${id}`).click();
    }
    await page.getByTestId('module-F12').click();
    await expect(page.getByTestId('analytics-panel')).toContainText('n/a');
  });
});
