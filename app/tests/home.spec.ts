import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display the main title', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1').first()).toContainText('RNN Regularization');
  });

  test('should display the hero section with equation', async ({ page }) => {
    await page.goto('/');

    // Check hero section exists
    await expect(page.locator('.hero')).toBeVisible();

    // Check CTA button exists
    await expect(page.locator('.cta-button')).toBeVisible();
    await expect(page.locator('.cta-button')).toContainText('Start Learning');
  });

  test('should display all 8 module cards', async ({ page }) => {
    await page.goto('/');

    const moduleCards = page.locator('.module-card');
    await expect(moduleCards).toHaveCount(8);
  });

  test('should display "What You\'ll Learn" section', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.overview h2')).toContainText("What You'll Learn");

    const learningCards = page.locator('.learning-card');
    await expect(learningCards).toHaveCount(4);
  });

  test('should render KaTeX equation in hero', async ({ page }) => {
    await page.goto('/');

    // KaTeX renders math into spans with class 'katex'
    // The equation is now in an equation-block with legend
    const katexElement = page.locator('.hero .equation-block .katex').first();
    await expect(katexElement).toBeVisible();

    // Check the legend is also rendered with color-coded symbols
    const legend = page.locator('.hero .equation-legend');
    await expect(legend).toBeVisible();

    // Verify legend items exist
    const legendItems = page.locator('.hero .legend-item');
    await expect(legendItems).toHaveCount(3);
  });

  test('should display progress indicator at 0%', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.progress-text')).toContainText('0% Complete');
  });
});
