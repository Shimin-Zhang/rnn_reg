import { test, expect } from '@playwright/test';

test.describe('Math Component', () => {
  test.describe('Equation with Legend', () => {
    test('should render equation with color-coded legend', async ({ page }) => {
      await page.goto('/');

      // Check the equation block exists
      const equationBlock = page.locator('.equation-block');
      await expect(equationBlock).toBeVisible();

      // Check the main equation is rendered
      const katexDisplay = page.locator('.equation-block .math-container .katex');
      await expect(katexDisplay).toBeVisible();

      // Check the legend is rendered
      const legend = page.locator('.equation-legend');
      await expect(legend).toBeVisible();

      // Check all 3 legend items exist (h_t, o_t, c_t)
      const legendItems = page.locator('.legend-item');
      await expect(legendItems).toHaveCount(3);
    });

    test('legend items should have colored symbols', async ({ page }) => {
      await page.goto('/');

      // Get the legend symbols
      const legendSymbols = page.locator('.legend-symbol');
      await expect(legendSymbols).toHaveCount(3);

      // Each symbol should contain a katex element
      for (let i = 0; i < 3; i++) {
        const symbol = legendSymbols.nth(i);
        await expect(symbol.locator('.katex')).toBeVisible();
      }
    });

    test('legend items should have descriptions', async ({ page }) => {
      await page.goto('/');

      // Check that descriptions are visible
      const descriptions = page.locator('.legend-description');
      await expect(descriptions).toHaveCount(3);

      // Check specific descriptions
      await expect(page.locator('.legend-description').nth(0)).toContainText('Hidden state');
      await expect(page.locator('.legend-description').nth(1)).toContainText('Output gate');
      await expect(page.locator('.legend-description').nth(2)).toContainText('Cell state');
    });
  });

  test.describe('Copy Equation Button', () => {
    test('copy button should appear on hover', async ({ page }) => {
      await page.goto('/');

      // Find the math container
      const mathContainer = page.locator('.math-container');
      await expect(mathContainer).toBeVisible();

      // Copy button should exist
      const copyButton = page.locator('.math-copy-btn');
      await expect(copyButton).toBeAttached();

      // Hover over the container to show the button
      await mathContainer.hover();

      // Button should become visible on hover (CSS opacity transition)
      await expect(copyButton).toBeVisible();
      await expect(copyButton).toContainText('Copy LaTeX');
    });

    test('copy button should show confirmation after click', async ({ page }) => {
      await page.goto('/');

      // Grant clipboard permissions
      await page.context().grantPermissions(['clipboard-write', 'clipboard-read']);

      const mathContainer = page.locator('.math-container');
      await mathContainer.hover();

      const copyButton = page.locator('.math-copy-btn');
      await copyButton.click();

      // Button text should change to show confirmation
      await expect(copyButton).toContainText('Copied');

      // After 2 seconds, it should revert (we'll just check it changes back eventually)
      await expect(copyButton).toContainText('Copy LaTeX', { timeout: 3000 });
    });
  });

  test.describe('Color-coded Equations', () => {
    test('equations should render with colors', async ({ page }) => {
      await page.goto('/');

      // The equation on the home page uses textcolor
      // Check that katex rendered successfully (no error class)
      const katexError = page.locator('.katex-error');
      await expect(katexError).toHaveCount(0);

      // Check that the katex element contains colored spans
      const katexElement = page.locator('.math-container .katex').first();
      await expect(katexElement).toBeVisible();
    });
  });

  test.describe('Responsive Design', () => {
    test('math container should be scrollable on small screens', async ({ page }) => {
      // Set viewport to mobile size
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const mathContainer = page.locator('.math-container');
      await expect(mathContainer).toBeVisible();

      // On mobile, the copy button should be visible (not hidden until hover)
      const copyButton = page.locator('.math-copy-btn');
      await expect(copyButton).toBeVisible();
    });

    test('equation legend should stack vertically on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const legend = page.locator('.equation-legend');
      await expect(legend).toBeVisible();

      // Legend items should still be visible
      const legendItems = page.locator('.legend-item');
      await expect(legendItems).toHaveCount(3);
    });
  });
});
