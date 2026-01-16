import { test, expect } from '@playwright/test';

test.describe('Progress Tracking', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('should mark module as complete', async ({ page }) => {
    await page.goto('/module/1');

    // Click "Mark as Complete" button
    await page.locator('.complete-button').click();

    // Should show "Completed!" badge
    await expect(page.locator('.completed-badge')).toBeVisible();
    await expect(page.locator('.completed-badge')).toContainText('Completed');
  });

  test('should update progress percentage after completing module', async ({ page }) => {
    await page.goto('/module/1');

    // Initially 0%
    await expect(page.locator('.progress-text')).toContainText('0%');

    // Mark as complete
    await page.locator('.complete-button').click();

    // Should now show 13% (1/8 modules = 12.5%, rounded to 13%)
    await expect(page.locator('.progress-text')).toContainText('13%');
  });

  test('should show checkmark in sidebar for completed module', async ({ page }) => {
    await page.goto('/module/2');
    await page.locator('.complete-button').click();

    // Navigate away and check sidebar
    await page.goto('/');

    // Module 2 link should have checkmark
    const module2Link = page.locator('.module-link').nth(1);
    await expect(module2Link.locator('.check-mark')).toBeVisible();
  });

  test('should persist progress across page reloads', async ({ page }) => {
    await page.goto('/module/1');
    await page.locator('.complete-button').click();

    // Reload page
    await page.reload();

    // Should still show completed
    await expect(page.locator('.completed-badge')).toBeVisible();
    await expect(page.locator('.progress-text')).toContainText('13%');
  });

  test('should show "Continue Learning" on home after progress', async ({ page }) => {
    await page.goto('/module/1');
    await page.locator('.complete-button').click();

    await page.goto('/');

    await expect(page.locator('.cta-button')).toContainText('Continue Learning');
  });
});
