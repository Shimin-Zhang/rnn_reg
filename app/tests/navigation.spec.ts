import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate to module 1 from home page', async ({ page }) => {
    await page.goto('/');

    // Click on the first module card
    await page.locator('.module-card').first().click();

    // Should be on module 1 page
    await expect(page).toHaveURL('/module/1');
    await expect(page.locator('.module-badge')).toContainText('Module 1');
  });

  test('should navigate using sidebar', async ({ page }) => {
    await page.goto('/');

    // Click on module 3 in sidebar
    await page.locator('.module-link').nth(2).click();

    await expect(page).toHaveURL('/module/3');
    await expect(page.locator('.module-header h1')).toContainText('Dropout');
  });

  test('should navigate between modules using prev/next buttons', async ({ page }) => {
    await page.goto('/module/2');

    // Click next to go to module 3
    await page.locator('.nav-link.next').click();
    await expect(page).toHaveURL('/module/3');

    // Click prev to go back to module 2
    await page.locator('.nav-link.prev').click();
    await expect(page).toHaveURL('/module/2');
  });

  test('should highlight active module in sidebar', async ({ page }) => {
    await page.goto('/module/4');

    // The 4th module link should have 'active' class
    const activeLink = page.locator('.module-link.active');
    await expect(activeLink).toBeVisible();
    await expect(activeLink.locator('.module-number')).toContainText('4');
  });

  test('should navigate home when clicking logo', async ({ page }) => {
    await page.goto('/module/5');

    await page.locator('.logo').click();
    await expect(page).toHaveURL('/');
  });

  test('module 1 should not have prev button', async ({ page }) => {
    await page.goto('/module/1');

    await expect(page.locator('.nav-link.prev')).toHaveCount(0);
    await expect(page.locator('.nav-link.next')).toBeVisible();
  });

  test('module 8 should not have next button', async ({ page }) => {
    await page.goto('/module/8');

    await expect(page.locator('.nav-link.next')).toHaveCount(0);
    await expect(page.locator('.nav-link.prev')).toBeVisible();
  });
});
