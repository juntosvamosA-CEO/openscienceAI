import { test, expect } from '@playwright/test';

/**
 * Smoke suites retained for desktop/mobile viewport coverage reporting.
 * Distinct workflow cases live in foodops-workflows.spec.ts (WF01–WF11).
 */
test.describe('FoodOps smoke', () => {
  test.beforeEach(async ({ page }) => {
    page.removeAllListeners('dialog');
    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await page.goto('/#foodops', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.evaluate(() => window.localStorage.removeItem('openscienceai.foodops.snapshot.v1'));
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(page.getByTestId('foodops-workbench')).toBeVisible({ timeout: 30_000 });
    await page.getByTestId('reset-seed').click();
  });

  test('SMOKE01 module navigation and analytics null-safe render', async ({ page }) => {
    for (const id of ['F01', 'F05', 'F12', 'F14']) {
      await page.getByTestId(`module-${id}`).click();
    }
    await page.getByTestId('module-F12').click();
    await expect(page.getByTestId('analytics-panel')).toContainText('n/a');
  });
});
