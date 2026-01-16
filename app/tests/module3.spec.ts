import { test, expect } from '@playwright/test';

test.describe('Module 3: The Dropout Dilemma', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/module/3');
  });

  test('should display module header with correct title', async ({ page }) => {
    await expect(page.locator('.module-badge')).toContainText('Module 3');
    await expect(page.locator('.module-header h1')).toContainText('The Dropout Dilemma');
    await expect(page.locator('.module-description')).toContainText('Why standard dropout fails');
  });

  test('should display learning goals section', async ({ page }) => {
    const goalsSection = page.locator('.learning-goals');
    await expect(goalsSection).toBeVisible();

    // Should have 4 learning goals
    const goals = goalsSection.locator('li');
    await expect(goals).toHaveCount(4);

    // Goals should mention key topics
    await expect(goals.nth(0)).toContainText('standard dropout');
    await expect(goals.nth(1)).toContainText('naive dropout');
    await expect(goals.nth(2)).toContainText('information corruption');
    await expect(goals.nth(3)).toContainText('hypotheses');
  });

  test('should display standard dropout review section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Standard Dropout: A Quick Review' })).toBeVisible();

    // Should have the concept card with dropout operator
    const conceptCard = page.locator('.concept-card').first();
    await expect(conceptCard).toBeVisible();
    await expect(conceptCard).toContainText('Dropout Operator');
  });

  test('should display dropout equation with color coding', async ({ page }) => {
    // Should have equation with legend
    const equationBlock = page.locator('.equation-block').first();
    await expect(equationBlock).toBeVisible();

    // Should have legend items
    const legendItems = page.locator('.equation-legend .legend-item');
    await expect(legendItems.first()).toBeVisible();

    // Should have specific legend items for dropout equation
    await expect(page.locator('.legend-description').filter({ hasText: 'Dropout operator output' })).toBeVisible();
    await expect(page.locator('.legend-description').filter({ hasText: 'Binary mask' })).toBeVisible();
    await expect(page.locator('.legend-description').filter({ hasText: 'Dropout probability' })).toBeVisible();
  });

  test('should display three examples of standard dropout', async ({ page }) => {
    const examplesBox = page.locator('.examples-box').first();
    await expect(examplesBox).toBeVisible();

    // Should have exactly 3 examples
    const examples = examplesBox.locator('.example');
    await expect(examples).toHaveCount(3);

    // Examples should cover basic dropout, training vs inference, ensemble interpretation
    await expect(examples.nth(0)).toContainText('Basic Dropout');
    await expect(examples.nth(1)).toContainText('Training vs. Inference');
    await expect(examples.nth(2)).toContainText('Ensemble Interpretation');
  });

  test('should display step-by-step calculation in first example', async ({ page }) => {
    const calculation = page.locator('.example-calculation').first();
    await expect(calculation).toBeVisible();

    // Should have calculation steps
    const steps = calculation.locator('.calc-step');
    await expect(steps).toHaveCount(3);

    // Steps should show mask, masking, and scaling
    await expect(steps.nth(0)).toContainText('Mask sampled');
    await expect(steps.nth(1)).toContainText('After masking');
    await expect(steps.nth(2)).toContainText('After scaling');
  });

  test('should display why dropout fails with RNNs section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Why Standard Dropout Fails' })).toBeVisible();

    // Should have warning key insight
    const warningInsight = page.locator('.key-insight.warning');
    await expect(warningInsight).toBeVisible();
    await expect(warningInsight).toContainText('Core Problem');
    await expect(warningInsight).toContainText('recurrent connections');
  });

  test('should display corruption diagram', async ({ page }) => {
    const corruptionDiagram = page.locator('.corruption-diagram');
    await expect(corruptionDiagram).toBeVisible();

    // Should contain the architecture diagram showing dropout at each step
    const diagram = corruptionDiagram.locator('.architecture-diagram');
    await expect(diagram).toBeVisible();
    await expect(diagram).toContainText('Naive Dropout');
    await expect(diagram).toContainText('completely scrambled');
  });

  test('should display information survival visualization', async ({ page }) => {
    const corruptionViz = page.locator('.corruption-visualization');
    await expect(corruptionViz).toBeVisible();

    // Should have survival chart
    const survivalChart = page.locator('.survival-chart');
    await expect(survivalChart).toBeVisible();

    // Should have 5 survival steps showing decay
    const steps = survivalChart.locator('.survival-step');
    await expect(steps).toHaveCount(5);

    // First step should show 100%
    await expect(steps.first().locator('.survival-value')).toContainText('100%');

    // Last step should show nearly 0%
    await expect(steps.last().locator('.survival-value')).toContainText('0.2%');
  });

  test('should display survival rate math explanation', async ({ page }) => {
    const mathExplanation = page.locator('.math-explanation');
    await expect(mathExplanation).toBeVisible();

    // Should explain the survival rate formula
    await expect(mathExplanation).toContainText('Survival Rate');
    await expect(mathExplanation).toContainText('(1-p)');
  });

  test('should display warning concept card about catastrophic effects', async ({ page }) => {
    const warningCard = page.locator('.concept-card.warning');
    await expect(warningCard).toBeVisible();
    await expect(warningCard).toContainText('Catastrophic');

    // Should list consequences
    await expect(warningCard.locator('li')).toHaveCount(4);
  });

  test('should display concrete language modeling example', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Concrete Example: Language Modeling' })).toBeVisible();

    const scenario = page.locator('.example-scenario');
    await expect(scenario).toBeVisible();

    // Should have the sentence with highlighted subject
    const sentence = scenario.locator('.sentence');
    await expect(sentence).toContainText('cat');
    await expect(sentence).toContainText('___');
  });

  test('should display good vs bad analysis comparison', async ({ page }) => {
    // Should have good analysis (without dropout on recurrent)
    const goodAnalysis = page.locator('.analysis-good');
    await expect(goodAnalysis).toBeVisible();
    await expect(goodAnalysis).toContainText('Without Dropout');
    await expect(goodAnalysis).toContainText('correctly tracks');

    // Should have bad analysis (with naive dropout)
    const badAnalysis = page.locator('.analysis-bad');
    await expect(badAnalysis).toBeVisible();
    await expect(badAnalysis).toContainText('With Naive Dropout');
    await expect(badAnalysis).toContainText('forgotten');
  });

  test('should display memory state visualizations', async ({ page }) => {
    const memoryStates = page.locator('.memory-state');
    await expect(memoryStates).toHaveCount(2);

    // Good memory state should show preserved info
    const goodMemory = memoryStates.first();
    await expect(goodMemory.locator('.memory-content')).toContainText('cat');

    // Bad memory state should show lost info
    const badMemory = memoryStates.last();
    await expect(badMemory.locator('.memory-content')).toContainText('???');
  });

  test('should display reflection checkpoint section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Reflection Checkpoint' })).toBeVisible();

    const reflectionBox = page.locator('.reflection-box');
    await expect(reflectionBox).toBeVisible();
    await expect(reflectionBox).toContainText('Before You See the Solution');
  });

  test('should have working hypothesis input textarea', async ({ page }) => {
    const textarea = page.locator('.hypothesis-input textarea');
    await expect(textarea).toBeVisible();

    // Should be able to type in the textarea
    await textarea.fill('I think dropout could work if we apply it only to inputs');

    // Should show value in textarea
    await expect(textarea).toHaveValue('I think dropout could work if we apply it only to inputs');
  });

  test('should toggle hint visibility when clicking hint button', async ({ page }) => {
    const hintButton = page.locator('.hint-button');
    await expect(hintButton).toBeVisible();
    await expect(hintButton).toContainText('Need a Hint?');

    // Hint box should not be visible initially
    await expect(page.locator('.hint-box')).toHaveCount(0);

    // Click to show hint
    await hintButton.click();
    await expect(page.locator('.hint-box')).toBeVisible();
    await expect(page.locator('.hint-box')).toContainText('which connections');
    await expect(hintButton).toContainText('Hide Hint');

    // Click to hide hint
    await hintButton.click();
    await expect(page.locator('.hint-box')).toHaveCount(0);
    await expect(hintButton).toContainText('Need a Hint?');
  });

  test('should show feedback when hypothesis has sufficient length', async ({ page }) => {
    const textarea = page.locator('.hypothesis-input textarea');

    // Short text should not show feedback
    await textarea.fill('Short');
    await expect(page.locator('.hypothesis-feedback')).toHaveCount(0);

    // Longer text (>20 chars) should show feedback
    await textarea.fill('I think dropout could work with RNNs if we only apply it to non-recurrent connections');
    await expect(page.locator('.hypothesis-feedback')).toBeVisible();
    await expect(page.locator('.hypothesis-feedback')).toContainText('Great thinking');
  });

  test('should display key takeaways', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Key Takeaways' })).toBeVisible();

    const takeaways = page.locator('.takeaways li');
    await expect(takeaways).toHaveCount(5);

    // Takeaways should mention key concepts
    await expect(takeaways.nth(0)).toContainText('Standard dropout');
    await expect(takeaways.nth(1)).toContainText('Naive application');
    await expect(takeaways.nth(2)).toContainText('core problem');
    await expect(takeaways.nth(3)).toContainText('result');
    await expect(takeaways.nth(4)).toContainText('Coming up');
  });

  test('should display looking ahead preview', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Looking Ahead' })).toBeVisible();

    const keyInsight = page.locator('.key-insight').last();
    await expect(keyInsight).toBeVisible();
    await expect(keyInsight).toContainText('non-recurrent connections');
  });

  test('should display learning technique tags', async ({ page }) => {
    const tags = page.locator('.technique-tag .tag');
    await expect(tags.first()).toBeVisible();

    // Verify expected technique tags exist
    await expect(page.locator('.tag.scaffolding').first()).toBeVisible();
    await expect(page.locator('.tag.cognitive').first()).toBeVisible();
    await expect(page.locator('.tag.curiosity').first()).toBeVisible();
    await expect(page.locator('.tag.constructivism').first()).toBeVisible();
    await expect(page.locator('.tag.metacognition').first()).toBeVisible();
    await expect(page.locator('.tag.self-reg').first()).toBeVisible();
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
    await expect(prevLink).toContainText('Module 2');

    // Should have link to next module
    const nextLink = page.locator('.nav-link.next');
    await expect(nextLink).toBeVisible();
    await expect(nextLink).toContainText('Module 4');
  });

  test('should navigate to module 2 when clicking prev', async ({ page }) => {
    await page.locator('.nav-link.prev').click();
    await expect(page).toHaveURL('/module/2');
  });

  test('should navigate to module 4 when clicking next', async ({ page }) => {
    await page.locator('.nav-link.next').click();
    await expect(page).toHaveURL('/module/4');
  });

  test('should render KaTeX equations', async ({ page }) => {
    // Check that KaTeX rendered equations are present
    const mathElements = page.locator('.katex');
    await expect(mathElements.first()).toBeVisible();

    // Should have both display and inline math
    await expect(page.locator('.math-display .katex').first()).toBeVisible();
    await expect(page.locator('.math-inline .katex').first()).toBeVisible();
  });

  test('should display inline math in examples and explanations', async ({ page }) => {
    // Look for inline math in various places
    const inlineMath = page.locator('.example-insight .math-inline .katex');
    await expect(inlineMath.first()).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Module should still be visible and usable
    await expect(page.locator('.module-header h1')).toBeVisible();
    await expect(page.locator('.reflection-box')).toBeVisible();

    // Textarea should be usable
    const textarea = page.locator('.hypothesis-input textarea');
    await expect(textarea).toBeVisible();
    await textarea.fill('Mobile test hypothesis');
    await expect(textarea).toHaveValue('Mobile test hypothesis');
  });
});
