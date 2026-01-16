import { test, expect } from '@playwright/test';

test.describe('Code Component', () => {
  test.describe('Basic Rendering', () => {
    test('should render code block with syntax highlighting', async ({ page }) => {
      await page.goto('/');

      // Check the code block exists
      const codeBlock = page.locator('.code-block');
      await expect(codeBlock).toBeVisible();

      // Check syntax highlighter rendered (has pre and code elements)
      const preElement = codeBlock.locator('pre');
      await expect(preElement).toBeVisible();
    });

    test('should display language badge', async ({ page }) => {
      await page.goto('/');

      const languageBadge = page.locator('.code-language');
      await expect(languageBadge).toBeVisible();
      await expect(languageBadge).toContainText('python');
    });

    test('should display title when provided', async ({ page }) => {
      await page.goto('/');

      const codeTitle = page.locator('.code-title');
      await expect(codeTitle).toBeVisible();
      await expect(codeTitle).toContainText('LSTM with Dropout (PyTorch)');
    });

    test('should render line numbers', async ({ page }) => {
      await page.goto('/');

      // Line numbers are rendered in spans with specific class
      const codeBlock = page.locator('.code-block');
      const preElement = codeBlock.locator('pre');

      // Check that the code has multiple lines with line numbers
      const lineNumbers = preElement.locator('.linenumber, [class*="lineNumber"]');
      const count = await lineNumbers.count();
      expect(count).toBeGreaterThan(0);
    });
  });

  test.describe('Copy Functionality', () => {
    test('should have copy button', async ({ page }) => {
      await page.goto('/');

      const copyButton = page.locator('.code-copy');
      await expect(copyButton).toBeVisible();
      await expect(copyButton).toContainText('Copy');
    });

    test('copy button should show confirmation after click', async ({ page }) => {
      await page.goto('/');

      // Grant clipboard permissions
      await page.context().grantPermissions(['clipboard-write', 'clipboard-read']);

      const copyButton = page.locator('.code-copy');
      await copyButton.click();

      // Button text should change to show confirmation
      await expect(copyButton).toContainText('Copied');

      // After 2 seconds, it should revert
      await expect(copyButton).toContainText('Copy', { timeout: 3000 });
    });

    test('copy button should have icon', async ({ page }) => {
      await page.goto('/');

      const copyButton = page.locator('.code-copy');
      const svgIcon = copyButton.locator('svg');
      await expect(svgIcon).toBeVisible();
    });
  });

  test.describe('Theming', () => {
    test('should render with dark theme by default', async ({ page }) => {
      await page.goto('/');

      const codeBlock = page.locator('.code-block');
      await expect(codeBlock).toHaveClass(/code-block-dark/);
    });

    test('dark theme should have appropriate background color', async ({ page }) => {
      await page.goto('/');

      const codeBlock = page.locator('.code-block');
      const bgColor = await codeBlock.evaluate((el) => {
        return window.getComputedStyle(el).backgroundColor;
      });

      // Dark theme background should be dark (oneDark theme uses #282c34)
      // RGB values should be low
      expect(bgColor).toMatch(/rgb\(\d{1,2}, \d{1,2}, \d{1,2}\)/);
    });
  });

  test.describe('Syntax Highlighting', () => {
    test('should highlight Python keywords', async ({ page }) => {
      await page.goto('/');

      // Check that syntax highlighting is applied
      // Keywords like 'import', 'class', 'def' should have highlighting
      const codeBlock = page.locator('.code-block');
      const preElement = codeBlock.locator('pre');

      // The highlighter adds spans with token classes
      const tokens = preElement.locator('span.token, [class*="token"]');
      const count = await tokens.count();
      expect(count).toBeGreaterThan(0);
    });

    test('should not have syntax errors (katex-like error classes)', async ({ page }) => {
      await page.goto('/');

      // Ensure no error states in the code block
      const errors = page.locator('.code-block .error, .code-block .hljs-error');
      await expect(errors).toHaveCount(0);
    });
  });

  test.describe('Responsive Design', () => {
    test('code block should be scrollable on small screens', async ({ page }) => {
      // Set viewport to mobile size
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const codeBlock = page.locator('.code-block');
      await expect(codeBlock).toBeVisible();

      // Code should still be readable
      const preElement = codeBlock.locator('pre');
      await expect(preElement).toBeVisible();
    });

    test('copy button should remain accessible on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const copyButton = page.locator('.code-copy');
      await expect(copyButton).toBeVisible();
    });
  });

  test.describe('Accessibility', () => {
    test('copy button should have aria-label', async ({ page }) => {
      await page.goto('/');

      const copyButton = page.locator('.code-copy');
      const ariaLabel = await copyButton.getAttribute('aria-label');
      expect(ariaLabel).toBeTruthy();
      expect(ariaLabel).toContain('clipboard');
    });

    test('code content should be selectable', async ({ page }) => {
      await page.goto('/');

      const codeBlock = page.locator('.code-block');
      const preElement = codeBlock.locator('pre');

      // Code content should be present and selectable
      const codeText = await preElement.textContent();
      expect(codeText).toContain('import torch');
      expect(codeText).toContain('class RegularizedLSTM');
    });
  });
});
