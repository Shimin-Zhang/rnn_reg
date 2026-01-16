import { test, expect } from '@playwright/test';

test.describe('Module 1: The Overfitting Problem', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/module/1');
  });

  test('should display module header with correct title', async ({ page }) => {
    await expect(page.locator('.module-badge')).toContainText('Module 1');
    await expect(page.locator('.module-header h1')).toContainText('The Overfitting Problem in RNNs');
  });

  test('should display narrative opening hook', async ({ page }) => {
    const narrativeBox = page.locator('.narrative-box');
    await expect(narrativeBox).toBeVisible();
    await expect(narrativeBox.locator('h2')).toContainText('A Real-World Mystery');

    // Should contain the story about machine translation
    const storyContent = narrativeBox.locator('.story-content');
    await expect(storyContent).toContainText('machine translation');
    await expect(storyContent).toContainText('overfitting');
  });

  test('should display learning technique tags', async ({ page }) => {
    // Check for technique tags
    const tags = page.locator('.technique-tag .tag');
    await expect(tags.first()).toBeVisible();

    // Verify some expected tags exist
    await expect(page.locator('.tag.curiosity')).toBeVisible();
    await expect(page.locator('.tag.narrative')).toBeVisible();
  });

  test('should display learning goals section', async ({ page }) => {
    const goalsSection = page.locator('.learning-goals');
    await expect(goalsSection).toBeVisible();

    // Should have 4 learning goals
    const goals = goalsSection.locator('li');
    await expect(goals).toHaveCount(4);

    // First goal should mention overfitting
    await expect(goals.first()).toContainText('overfitting');
  });

  test('should have interactive self-assessment with star ratings', async ({ page }) => {
    const assessment = page.locator('.self-assessment');
    await expect(assessment).toBeVisible();

    // Should have 4 assessment items
    const items = assessment.locator('.assessment-item');
    await expect(items).toHaveCount(4);

    // Each item should have 5 stars
    const firstItemStars = items.first().locator('.star');
    await expect(firstItemStars).toHaveCount(5);
  });

  test('should allow clicking stars to rate familiarity', async ({ page }) => {
    const firstItem = page.locator('.assessment-item').first();
    const stars = firstItem.locator('.star');

    // Click the 3rd star
    await stars.nth(2).click();

    // First 3 stars should be active
    await expect(stars.nth(0)).toHaveClass(/active/);
    await expect(stars.nth(1)).toHaveClass(/active/);
    await expect(stars.nth(2)).toHaveClass(/active/);

    // 4th and 5th should not be active
    await expect(stars.nth(3)).not.toHaveClass(/active/);
    await expect(stars.nth(4)).not.toHaveClass(/active/);
  });

  test('should display regularization review section', async ({ page }) => {
    // Check for the regularization review
    await expect(page.locator('h2').filter({ hasText: 'What is Regularization' })).toBeVisible();

    // Should have technique cards
    const techniqueCards = page.locator('.technique-card');
    await expect(techniqueCards).toHaveCount(3);

    // Dropout card should be highlighted
    await expect(page.locator('.technique-card.highlight')).toContainText('Dropout');
  });

  test('should display math equations', async ({ page }) => {
    // Check that KaTeX rendered equations are present
    const mathElements = page.locator('.katex');
    await expect(mathElements.first()).toBeVisible();

    // The L2 regularization equation should be rendered
    await expect(page.locator('.math-display').first()).toBeVisible();
  });

  test('should display reasons why RNNs overfit', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Why RNNs Are Prone' })).toBeVisible();

    const reasonCards = page.locator('.reason-card');
    await expect(reasonCards).toHaveCount(3);

    // Check numbered reasons
    await expect(reasonCards.nth(0).locator('.reason-number')).toContainText('1');
    await expect(reasonCards.nth(1).locator('.reason-number')).toContainText('2');
    await expect(reasonCards.nth(2).locator('.reason-number')).toContainText('3');
  });

  test('should display key insight box', async ({ page }) => {
    const keyInsight = page.locator('.key-insight');
    await expect(keyInsight).toBeVisible();
    await expect(keyInsight.locator('h3')).toContainText('Key Insight');
    await expect(keyInsight).toContainText('Zaremba');
  });

  test('should display key takeaways', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Key Takeaways' })).toBeVisible();

    const takeaways = page.locator('.takeaways li');
    await expect(takeaways).toHaveCount(4);
  });

  test('should have mark as complete button', async ({ page }) => {
    const completeButton = page.locator('.complete-button');
    await expect(completeButton).toBeVisible();
    await expect(completeButton).toContainText('Mark as Complete');
  });

  test('should mark module as complete when clicking button', async ({ page }) => {
    // Click the complete button
    await page.locator('.complete-button').click();

    // Button should change to completed badge
    await expect(page.locator('.completed-badge')).toBeVisible();
    await expect(page.locator('.completed-badge')).toContainText('Completed');

    // Complete button should no longer exist
    await expect(page.locator('.complete-button')).toHaveCount(0);
  });

  test('should have navigation to next module', async ({ page }) => {
    const nextLink = page.locator('.nav-link.next');
    await expect(nextLink).toBeVisible();
    await expect(nextLink).toContainText('Module 2');

    // Should not have prev button (first module)
    await expect(page.locator('.nav-link.prev')).toHaveCount(0);
  });

  test('should navigate to module 2 when clicking next', async ({ page }) => {
    await page.locator('.nav-link.next').click();
    await expect(page).toHaveURL('/module/2');
  });

  test('should persist self-assessment ratings', async ({ page }) => {
    // Rate neural networks knowledge
    const firstItem = page.locator('.assessment-item').first();
    await firstItem.locator('.star').nth(3).click();  // 4 stars

    // Reload the page
    await page.reload();

    // The rating should persist
    const stars = page.locator('.assessment-item').first().locator('.star');
    await expect(stars.nth(3)).toHaveClass(/active/);
  });

  test('should show feedback based on self-assessment', async ({ page }) => {
    // Initially should show prompt feedback
    await expect(page.locator('.feedback.prompt')).toBeVisible();

    // Rate all items with high scores (4+ stars)
    const items = page.locator('.assessment-item');
    for (let i = 0; i < 4; i++) {
      await items.nth(i).locator('.star').nth(3).click();
    }

    // Should now show positive feedback
    await expect(page.locator('.feedback.positive')).toBeVisible();
  });

  test('should display comparison grid for good vs bad generalization', async ({ page }) => {
    const comparisonGrid = page.locator('.comparison-grid');
    await expect(comparisonGrid).toBeVisible();

    await expect(page.locator('.comparison-item.good')).toContainText('Good Generalization');
    await expect(page.locator('.comparison-item.bad')).toContainText('Overfitting');
  });
});
