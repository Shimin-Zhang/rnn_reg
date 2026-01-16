import { test, expect } from '@playwright/test';

test.describe('Design System', () => {
  test.describe('Layout', () => {
    test('renders header with logo and progress bar', async ({ page }) => {
      await page.goto('/');

      // Check header elements
      const header = page.locator('.app-header');
      await expect(header).toBeVisible();

      // Logo should be visible
      const logo = page.locator('.logo h1');
      await expect(logo).toContainText('RNN Regularization');

      // Progress bar should be visible on desktop
      const progress = page.locator('.header-progress .progress');
      await expect(progress).toBeVisible();
    });

    test('renders navigation with all modules', async ({ page }) => {
      await page.goto('/');

      const nav = page.locator('.app-nav');
      await expect(nav).toBeVisible();

      // Check all 8 modules are listed
      const moduleLinks = page.locator('.module-link');
      await expect(moduleLinks).toHaveCount(8);

      // First module should be "Overfitting"
      await expect(moduleLinks.first()).toContainText('Overfitting');
    });

    test('renders footer with citation', async ({ page }) => {
      await page.goto('/');

      const footer = page.locator('.app-footer');
      await expect(footer).toBeVisible();
      await expect(footer).toContainText('Zaremba');
    });

    test('navigation highlights active module', async ({ page }) => {
      await page.goto('/module/1');

      const activeLink = page.locator('.module-link.active');
      await expect(activeLink).toHaveCount(1);
      await expect(activeLink).toContainText('1');
    });
  });

  test.describe('Responsive Design', () => {
    test('mobile menu button shows on small screens', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      // Mobile menu button should be visible
      const menuBtn = page.locator('.mobile-menu-btn');
      await expect(menuBtn).toBeVisible();

      // Nav should be hidden initially
      const nav = page.locator('.app-nav');
      await expect(nav).not.toHaveClass(/open/);
    });

    test('mobile menu opens and closes', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const menuBtn = page.locator('.mobile-menu-btn');
      const nav = page.locator('.app-nav');

      // Open menu
      await menuBtn.click();
      await expect(nav).toHaveClass(/open/);

      // Close by clicking overlay
      const overlay = page.locator('.app-nav-overlay');
      await overlay.click();
      await expect(nav).not.toHaveClass(/open/);
    });

    test('mobile menu closes on navigation', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const menuBtn = page.locator('.mobile-menu-btn');
      const nav = page.locator('.app-nav');

      // Open menu
      await menuBtn.click();
      await expect(nav).toHaveClass(/open/);

      // Wait for animation and click a module link inside the open nav
      const moduleLink = nav.locator('.module-link').first();
      await moduleLink.waitFor({ state: 'visible', timeout: 5000 });
      await moduleLink.click();

      // Menu should close after navigation
      await expect(nav).not.toHaveClass(/open/);
      await expect(page).toHaveURL('/module/1');
    });

    test('header progress hidden on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');

      const headerProgress = page.locator('.header-progress');
      await expect(headerProgress).toBeHidden();
    });
  });

  test.describe('Typography', () => {
    test('headings render with correct hierarchy', async ({ page }) => {
      await page.goto('/module/1');

      // H1 should be present
      const h1 = page.locator('h1').first();
      await expect(h1).toBeVisible();

      // H2 sections should be present
      const h2s = page.locator('.module-content h2');
      await expect(h2s.first()).toBeVisible();
    });
  });

  test.describe('Color System', () => {
    test('CSS custom properties are defined', async ({ page }) => {
      await page.goto('/');

      // Check that CSS variables are applied
      const body = page.locator('body');
      const bgColor = await body.evaluate((el) =>
        getComputedStyle(el).backgroundColor
      );

      // Background should be dark (rgb values close to 15, 23, 42)
      expect(bgColor).toMatch(/rgb\(15,\s*23,\s*42\)/);
    });
  });

  test.describe('Module Page Components', () => {
    test('module badge renders correctly', async ({ page }) => {
      await page.goto('/module/1');

      const badge = page.locator('.module-badge');
      await expect(badge).toBeVisible();
      await expect(badge).toContainText('Module 1');
    });

    test('technique tags render', async ({ page }) => {
      await page.goto('/module/1');

      const tags = page.locator('.tag');
      await expect(tags.first()).toBeVisible();
    });

    test('complete button is functional', async ({ page }) => {
      await page.goto('/module/1');

      // Either complete button or completed badge should be visible
      const completeBtn = page.locator('.complete-button');
      const completedBadge = page.locator('.completed-badge');

      const hasButton = await completeBtn.isVisible();
      const hasBadge = await completedBadge.isVisible();

      expect(hasButton || hasBadge).toBe(true);
    });

    test('module navigation links render', async ({ page }) => {
      await page.goto('/module/1');

      // Should have next link
      const nextLink = page.locator('.nav-link.next, .nav-link:has-text("Module 2")');
      await expect(nextLink).toBeVisible();
    });
  });

  test.describe('Cards and Containers', () => {
    test('module content card renders', async ({ page }) => {
      await page.goto('/module/1');

      const moduleContent = page.locator('.module-content');
      await expect(moduleContent).toBeVisible();
    });

    test('content sections are styled', async ({ page }) => {
      await page.goto('/module/1');

      const sections = page.locator('.content-section');
      await expect(sections.first()).toBeVisible();
    });
  });

  test.describe('Home Page Design', () => {
    test('hero section renders', async ({ page }) => {
      await page.goto('/');

      const hero = page.locator('.hero');
      await expect(hero).toBeVisible();

      const heroTitle = hero.locator('h1');
      await expect(heroTitle).toContainText('Recurrent Neural Network');
    });

    test('CTA button renders and is clickable', async ({ page }) => {
      await page.goto('/');

      const ctaButton = page.locator('.cta-button');
      await expect(ctaButton).toBeVisible();

      await ctaButton.click();
      await expect(page).toHaveURL('/module/1');
    });

    test('learning grid renders cards', async ({ page }) => {
      await page.goto('/');

      const learningCards = page.locator('.learning-card');
      await expect(learningCards).toHaveCount(4);
    });

    test('module grid renders all modules', async ({ page }) => {
      await page.goto('/');

      const moduleCards = page.locator('.module-card');
      await expect(moduleCards).toHaveCount(8);
    });
  });

  test.describe('Progress Tracking UI', () => {
    test('progress bar updates when module completed', async ({ page }) => {
      await page.goto('/module/1');

      // Get initial progress
      const progressBar = page.locator('.header-progress .progress-bar');
      const initialWidth = await progressBar.evaluate((el) => el.style.width);

      // Complete module if not already
      const completeBtn = page.locator('.complete-button');
      if (await completeBtn.isVisible()) {
        await completeBtn.click();

        // Wait for state update
        await page.waitForTimeout(100);

        // Progress should have changed
        const newWidth = await progressBar.evaluate((el) => el.style.width);
        expect(newWidth).not.toBe('0%');
      }
    });

    test('completed modules show checkmark in nav', async ({ page }) => {
      // First complete a module
      await page.goto('/module/1');
      const completeBtn = page.locator('.complete-button');
      if (await completeBtn.isVisible()) {
        await completeBtn.click();
      }

      // Navigate away and back
      await page.goto('/');

      // Check nav shows completion
      const completedLink = page.locator('.module-link.complete');
      const count = await completedLink.count();
      expect(count).toBeGreaterThanOrEqual(1);
    });
  });
});
