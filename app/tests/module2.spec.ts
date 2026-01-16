import { test, expect } from '@playwright/test';

test.describe('Module 2: Understanding LSTM Architecture', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/module/2');
  });

  test('should display module header with correct title', async ({ page }) => {
    await expect(page.locator('.module-badge')).toContainText('Module 2');
    await expect(page.locator('.module-header h1')).toContainText('Understanding LSTM Architecture');
  });

  test('should display learning goals section', async ({ page }) => {
    const goalsSection = page.locator('.learning-goals');
    await expect(goalsSection).toBeVisible();

    // Should have 4 learning goals
    const goals = goalsSection.locator('li');
    await expect(goals).toHaveCount(4);

    // Goals should mention key topics
    await expect(goals.nth(0)).toContainText('vanishing gradient');
    await expect(goals.nth(1)).toContainText('LSTM cell');
    await expect(goals.nth(2)).toContainText('LSTM equations');
  });

  test('should display vanishing gradient problem section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Vanishing Gradient Problem' })).toBeVisible();

    // Should have the concept card explaining the problem
    const conceptCard = page.locator('.concept-card').first();
    await expect(conceptCard).toBeVisible();
    await expect(conceptCard).toContainText('What Goes Wrong');
  });

  test('should display gradient visualization', async ({ page }) => {
    const gradientViz = page.locator('.gradient-visualization');
    await expect(gradientViz).toBeVisible();

    // Should have 4 gradient steps showing decay
    const steps = gradientViz.locator('.gradient-step');
    await expect(steps).toHaveCount(4);

    // First step should show full gradient
    await expect(steps.first().locator('.gradient-value')).toContainText('1.0');

    // Last step should show nearly vanished gradient
    await expect(steps.last().locator('.gradient-value')).toContainText('0.05');
  });

  test('should display LSTM cell diagram', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'LSTM Cell: A Memory Machine' })).toBeVisible();

    const lstmDiagram = page.locator('.lstm-diagram');
    await expect(lstmDiagram).toBeVisible();

    // Should have ASCII architecture diagram
    const diagram = page.locator('.architecture-diagram');
    await expect(diagram).toBeVisible();
    await expect(diagram).toContainText('LSTM Cell');
  });

  test('should display four LSTM component cards', async ({ page }) => {
    const componentsGrid = page.locator('.components-grid');
    await expect(componentsGrid).toBeVisible();

    const componentCards = componentsGrid.locator('.component-card');
    await expect(componentCards).toHaveCount(4);

    // Verify each component type exists
    await expect(page.locator('.component-card.forget')).toContainText('Forget Gate');
    await expect(page.locator('.component-card.input')).toContainText('Input Gate');
    await expect(page.locator('.component-card.candidate')).toContainText('Candidate');
    await expect(page.locator('.component-card.output')).toContainText('Output Gate');
  });

  test('should display all 6 LSTM equations', async ({ page }) => {
    const equationSections = page.locator('.equation-section');
    await expect(equationSections).toHaveCount(6);

    // Verify equation headings
    await expect(equationSections.nth(0).locator('h3')).toContainText('Forget Gate');
    await expect(equationSections.nth(1).locator('h3')).toContainText('Input Gate');
    await expect(equationSections.nth(2).locator('h3')).toContainText('Candidate Cell State');
    await expect(equationSections.nth(3).locator('h3')).toContainText('Cell State Update');
    await expect(equationSections.nth(4).locator('h3')).toContainText('Output Gate');
    await expect(equationSections.nth(5).locator('h3')).toContainText('Hidden State Output');
  });

  test('should render equations with KaTeX', async ({ page }) => {
    // Check that KaTeX rendered equations are present
    const mathElements = page.locator('.katex');
    await expect(mathElements.first()).toBeVisible();

    // Should have multiple equation blocks with legends
    const equationBlocks = page.locator('.equation-block');
    await expect(equationBlocks.first()).toBeVisible();
  });

  test('should display color-coded equation legends', async ({ page }) => {
    const legends = page.locator('.equation-legend');
    await expect(legends.first()).toBeVisible();

    // Each legend should have legend items
    const firstLegend = legends.first();
    const legendItems = firstLegend.locator('.legend-item');
    await expect(legendItems.first()).toBeVisible();

    // Legend items should have symbol and description
    await expect(firstLegend.locator('.legend-symbol').first()).toBeVisible();
    await expect(firstLegend.locator('.legend-description').first()).toBeVisible();
  });

  test('should display 3 examples per equation', async ({ page }) => {
    // Each equation section should have an examples box
    const examplesBoxes = page.locator('.examples-box');
    await expect(examplesBoxes).toHaveCount(6);

    // First examples box should have 3 examples
    const firstExamplesBox = examplesBoxes.first();
    const examples = firstExamplesBox.locator('.example');
    await expect(examples).toHaveCount(3);
  });

  test('should display diverse examples across domains', async ({ page }) => {
    const examplesBox = page.locator('.examples-box').first();

    // Examples should cover different domains
    await expect(examplesBox).toContainText('Language');
    await expect(examplesBox).toContainText('Stock');
    await expect(examplesBox).toContainText('Speech');
  });

  test('should display knowledge check section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Knowledge Check' })).toBeVisible();

    const reviewQuestions = page.locator('.review-questions');
    await expect(reviewQuestions).toBeVisible();

    // Should have 4 review questions
    const questions = reviewQuestions.locator('.question');
    await expect(questions).toHaveCount(4);

    // Questions should have hints
    await expect(questions.first().locator('.hint')).toBeVisible();
  });

  test('should display key insight box', async ({ page }) => {
    const keyInsights = page.locator('.key-insight');
    await expect(keyInsights.first()).toBeVisible();

    // Should have multiple key insights throughout the module
    await expect(keyInsights).toHaveCount(2);

    // Last key insight should contain the key takeaway
    await expect(keyInsights.last()).toContainText('cell state');
  });

  test('should display key takeaways', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Key Takeaways' })).toBeVisible();

    const takeaways = page.locator('.takeaways li');
    await expect(takeaways).toHaveCount(5);

    // Takeaways should mention key concepts
    await expect(takeaways.nth(0)).toContainText('Vanishing gradients');
    await expect(takeaways.nth(1)).toContainText('LSTMs');
    await expect(takeaways.nth(2)).toContainText('gates');
  });

  test('should display learning technique tags', async ({ page }) => {
    const tags = page.locator('.technique-tag .tag');
    await expect(tags.first()).toBeVisible();

    // Verify expected technique tags exist (use first() since there may be multiple)
    await expect(page.locator('.tag.constructivism').first()).toBeVisible();
    await expect(page.locator('.tag.active').first()).toBeVisible();
    await expect(page.locator('.tag.multimodal').first()).toBeVisible();
  });

  test('should have mark as complete button', async ({ page }) => {
    const completeButton = page.locator('.complete-button');
    await expect(completeButton).toBeVisible();
    await expect(completeButton).toContainText('Mark as Complete');
  });

  test('should mark module as complete when clicking button', async ({ page }) => {
    await page.locator('.complete-button').click();

    await expect(page.locator('.completed-badge')).toBeVisible();
    await expect(page.locator('.completed-badge')).toContainText('Completed');
    await expect(page.locator('.complete-button')).toHaveCount(0);
  });

  test('should have navigation to previous and next modules', async ({ page }) => {
    // Should have link to previous module
    const prevLink = page.locator('.nav-link.prev');
    await expect(prevLink).toBeVisible();
    await expect(prevLink).toContainText('Module 1');

    // Should have link to next module
    const nextLink = page.locator('.nav-link.next');
    await expect(nextLink).toBeVisible();
    await expect(nextLink).toContainText('Module 3');
  });

  test('should navigate to module 1 when clicking prev', async ({ page }) => {
    await page.locator('.nav-link.prev').click();
    await expect(page).toHaveURL('/module/1');
  });

  test('should navigate to module 3 when clicking next', async ({ page }) => {
    await page.locator('.nav-link.next').click();
    await expect(page).toHaveURL('/module/3');
  });

  test('should have scrollable LSTM diagram on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    const lstmDiagram = page.locator('.lstm-diagram');
    await expect(lstmDiagram).toBeVisible();

    // The diagram container should allow horizontal scroll
    const overflowX = await lstmDiagram.evaluate(el =>
      window.getComputedStyle(el).overflowX
    );
    expect(overflowX).toBe('auto');
  });

  test('should display inline math in examples', async ({ page }) => {
    // Look for inline math in examples (e.g., f_t, c_t, etc.)
    const inlineMath = page.locator('.example .math-inline .katex');
    await expect(inlineMath.first()).toBeVisible();
  });

  test('should have copy button on equation containers', async ({ page }) => {
    // Find a math container with copy button
    const mathContainer = page.locator('.math-container').first();
    await mathContainer.hover();

    const copyButton = mathContainer.locator('.math-copy-btn');
    await expect(copyButton).toBeVisible();
    await expect(copyButton).toContainText('Copy LaTeX');

    // Verify button is clickable (actual clipboard copy may be blocked in test environment)
    await expect(copyButton).toBeEnabled();
  });
});
