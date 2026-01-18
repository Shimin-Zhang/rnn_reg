import { test, expect } from '@playwright/test';

test.describe('Module 4: The Zaremba Solution', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/module/4');
  });

  test('should display module header with correct title', async ({ page }) => {
    await expect(page.locator('.module-badge')).toContainText('Module 4');
    await expect(page.locator('.module-header h1')).toContainText('The Zaremba Solution');
    await expect(page.locator('.module-description')).toContainText('Correct dropout');
  });

  test('should display learning goals section', async ({ page }) => {
    const goalsSection = page.locator('.learning-goals');
    await expect(goalsSection).toBeVisible();

    // Should have 4 learning goals
    const goals = goalsSection.locator('li');
    await expect(goals).toHaveCount(4);

    // Goals should mention key topics
    await expect(goals.nth(0)).toContainText('Zaremba');
    await expect(goals.nth(1)).toContainText('modified LSTM equations');
    await expect(goals.nth(2)).toContainText('recurrent connections');
    await expect(goals.nth(3)).toContainText('multi-layer LSTM');
  });

  test('should display the core innovation section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'The Core Innovation' })).toBeVisible();

    // Should have highlight key insight
    const keyInsight = page.locator('.key-insight.highlight');
    await expect(keyInsight).toBeVisible();
    await expect(keyInsight).toContainText('Zaremba Principle');
    await expect(keyInsight).toContainText('non-recurrent');
  });

  test('should display benefits list', async ({ page }) => {
    const benefitsList = page.locator('.benefits-list');
    await expect(benefitsList).toBeVisible();

    const items = benefitsList.locator('li');
    await expect(items).toHaveCount(3);

    await expect(items.nth(0)).toContainText('Inputs');
    await expect(items.nth(1)).toContainText('Between layers');
    await expect(items.nth(2)).toContainText('Outputs');
  });

  test('should display modified LSTM equations section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Modified LSTM Equations' })).toBeVisible();

    // Should have 4 equation sections (one for each gate)
    await expect(page.locator('h3').filter({ hasText: 'Modified Forget Gate' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Modified Input Gate' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Modified Candidate Cell State' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Modified Output Gate' })).toBeVisible();
  });

  test('should display equations with color-coded legends', async ({ page }) => {
    const equationBlocks = page.locator('.equation-block');
    // Should have multiple equation blocks
    await expect(equationBlocks.first()).toBeVisible();

    // Should have legend items showing D(x_t) and h_{t-1}
    await expect(page.locator('.legend-description').filter({ hasText: 'Dropout applied to INPUT' }).first()).toBeVisible();
    await expect(page.locator('.legend-description').filter({ hasText: 'NO dropout on recurrent' }).first()).toBeVisible();
  });

  test('should display pattern highlight box', async ({ page }) => {
    const patternHighlight = page.locator('.pattern-highlight');
    await expect(patternHighlight).toBeVisible();
    await expect(patternHighlight).toContainText('Pattern');
  });

  test('should display comparison diagrams section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Visualizing the Difference' })).toBeVisible();

    const comparisonDiagrams = page.locator('.comparison-diagrams');
    await expect(comparisonDiagrams).toBeVisible();

    // Should have wrong and correct diagrams
    const wrongDiagram = page.locator('.diagram-wrong');
    const correctDiagram = page.locator('.diagram-correct');

    await expect(wrongDiagram).toBeVisible();
    await expect(correctDiagram).toBeVisible();

    await expect(wrongDiagram).toContainText('Wrong');
    await expect(wrongDiagram).toContainText('DESTROYS MEMORY');

    await expect(correctDiagram).toContainText('Correct');
    await expect(correctDiagram).toContainText('PRESERVES MEMORY');
  });

  test('should display multi-layer LSTM section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Multi-Layer LSTM' })).toBeVisible();

    // Should have formula for layer l
    await expect(page.locator('h3').filter({ hasText: 'General Formula for Layer l' })).toBeVisible();

    // Should have multi-layer diagram
    const multilayerDiagram = page.locator('.multilayer-diagram');
    await expect(multilayerDiagram).toBeVisible();
    await expect(multilayerDiagram).toContainText('4-Layer LSTM');
  });

  test('should display examples of correct dropout placement', async ({ page }) => {
    const examplesBox = page.locator('.examples-box').filter({ hasText: 'Correct Dropout Placement' });
    await expect(examplesBox).toBeVisible();

    const examples = examplesBox.locator('.example');
    await expect(examples).toHaveCount(3);

    // Example 1: 2-Layer LSTM
    await expect(examples.nth(0)).toContainText('2-Layer LSTM');

    // Example 2: 4-Layer LSTM
    await expect(examples.nth(1)).toContainText('4-Layer LSTM');
    await expect(examples.nth(1)).toContainText('Dropout applied to');
    await expect(examples.nth(1)).toContainText('NO dropout on');

    // Example 3: Output Layer
    await expect(examples.nth(2)).toContainText('Output Layer');
  });

  test('should display PyTorch implementation section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'PyTorch Implementation' })).toBeVisible();

    // Should have code block
    const codeBlock = page.locator('.code-block').first();
    await expect(codeBlock).toBeVisible();
    await expect(codeBlock).toContainText('LSTMWithDropout');
    await expect(codeBlock).toContainText('input_dropout');
    await expect(codeBlock).toContainText('output_dropout');
  });

  test('should display code explanation', async ({ page }) => {
    const codeExplanation = page.locator('.code-explanation');
    await expect(codeExplanation).toBeVisible();
    await expect(codeExplanation).toContainText('Key Points');
  });

  test('should display warning box about common mistake', async ({ page }) => {
    const warningBox = page.locator('.warning-box');
    await expect(warningBox).toBeVisible();
    await expect(warningBox).toContainText('Common Mistake');
  });

  test('should display exercise prompt', async ({ page }) => {
    const exercisePrompt = page.locator('.exercise-prompt');
    await expect(exercisePrompt).toBeVisible();
    await expect(exercisePrompt).toContainText('Verify Your Understanding');

    // Should have reveal button
    const revealButton = page.locator('.reveal-button');
    await expect(revealButton).toBeVisible();
    await expect(revealButton).toContainText('Reveal Answer');
  });

  test('should toggle answer visibility when clicking reveal button', async ({ page }) => {
    const revealButton = page.locator('.reveal-button');

    // Answer should not be visible initially
    await expect(page.locator('.answer-content')).toHaveCount(0);

    // Click to show answer
    await revealButton.click();
    await expect(page.locator('.answer-content')).toBeVisible();
    await expect(page.locator('.answer-content')).toContainText('WRONG');
    await expect(revealButton).toContainText('Hide Answer');

    // Click to hide answer
    await revealButton.click();
    await expect(page.locator('.answer-content')).toHaveCount(0);
    await expect(revealButton).toContainText('Reveal Answer');
  });

  test('should display why this works section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Why This Works' })).toBeVisible();

    // Should have concept card with intuition
    const conceptCard = page.locator('.concept-card').filter({ hasText: 'Intuition' });
    await expect(conceptCard).toBeVisible();
  });

  test('should display blockquote from paper', async ({ page }) => {
    const blockquote = page.locator('blockquote');
    await expect(blockquote).toBeVisible();
    await expect(blockquote).toContainText('non-recurrent connections');

    // Should have citation
    const citation = page.locator('.quote-citation');
    await expect(citation).toBeVisible();
    await expect(citation).toContainText('Zaremba');
  });

  test('should display key takeaways', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Key Takeaways' })).toBeVisible();

    const takeaways = page.locator('.takeaways li');
    await expect(takeaways).toHaveCount(5);

    await expect(takeaways.nth(0)).toContainText('Zaremba Principle');
    await expect(takeaways.nth(1)).toContainText('Where to apply dropout');
    await expect(takeaways.nth(2)).toContainText('Where NOT to apply');
    await expect(takeaways.nth(3)).toContainText('PyTorch');
    await expect(takeaways.nth(4)).toContainText('result');
  });

  test('should display looking ahead section', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Looking Ahead' })).toBeVisible();

    const keyInsight = page.locator('.key-insight').last();
    await expect(keyInsight).toContainText('Module 5');
    await expect(keyInsight).toContainText('Experimental Results');
  });

  test('should display learning technique tags', async ({ page }) => {
    const tags = page.locator('.technique-tag .tag');
    await expect(tags.first()).toBeVisible();

    // Verify expected technique tags exist
    await expect(page.locator('.tag.active').first()).toBeVisible();
    await expect(page.locator('.tag.constructivism').first()).toBeVisible();
    await expect(page.locator('.tag.scaffolding').first()).toBeVisible();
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
    await expect(prevLink).toContainText('Module 3');

    // Should have link to next module
    const nextLink = page.locator('.nav-link.next');
    await expect(nextLink).toBeVisible();
    await expect(nextLink).toContainText('Module 5');
  });

  test('should navigate to module 3 when clicking prev', async ({ page }) => {
    await page.locator('.nav-link.prev').click();
    await expect(page).toHaveURL('/module/3');
  });

  test('should navigate to module 5 when clicking next', async ({ page }) => {
    await page.locator('.nav-link.next').click();
    await expect(page).toHaveURL('/module/5');
  });

  test('should render KaTeX equations', async ({ page }) => {
    // Check that KaTeX rendered equations are present
    const mathElements = page.locator('.katex');
    await expect(mathElements.first()).toBeVisible();

    // Should have both display and inline math
    await expect(page.locator('.math-display .katex').first()).toBeVisible();
    await expect(page.locator('.math-inline .katex').first()).toBeVisible();
  });

  test('should display code with syntax highlighting', async ({ page }) => {
    // Check that code blocks have syntax highlighting
    const codeBlock = page.locator('.code-block').first();
    await expect(codeBlock).toBeVisible();

    // Should have language indicator
    await expect(codeBlock.locator('.code-language')).toContainText('python');

    // Should have copy button
    await expect(codeBlock.locator('.code-copy')).toBeVisible();
  });

  test('should copy code when clicking copy button', async ({ page, context }) => {
    // Grant clipboard permissions for the test
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);

    const codeBlock = page.locator('.code-block').first();
    const copyButton = codeBlock.locator('.code-copy');

    // Initially should show "Copy"
    await expect(copyButton).toContainText('Copy');

    // Click copy
    await copyButton.click();

    // Should show "Copied!" feedback
    await expect(copyButton).toContainText('Copied!', { timeout: 2000 });

    // Wait for reset (2 seconds in the component)
    await page.waitForTimeout(2500);
    await expect(copyButton).toContainText('Copy');
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Module should still be visible and usable
    await expect(page.locator('.module-header h1')).toBeVisible();
    await expect(page.locator('.key-insight.highlight')).toBeVisible();

    // Comparison diagrams should stack vertically
    const comparisonDiagrams = page.locator('.comparison-diagrams');
    await expect(comparisonDiagrams).toBeVisible();

    // Exercise prompt should be visible and interactive
    const revealButton = page.locator('.reveal-button');
    await expect(revealButton).toBeVisible();
    await revealButton.click();
    await expect(page.locator('.answer-content')).toBeVisible();
  });

  test('should display architecture diagrams in correct/wrong comparison', async ({ page }) => {
    // Wrong diagram should show dropout on h_{t-1}
    const wrongDiagram = page.locator('.diagram-wrong .architecture-diagram');
    await expect(wrongDiagram).toContainText('h_{t-1}');
    await expect(wrongDiagram).toContainText('[D]');

    // Correct diagram should show dropout on x_t only
    const correctDiagram = page.locator('.diagram-correct .architecture-diagram');
    await expect(correctDiagram).toContainText('x_t');
    await expect(correctDiagram).toContainText('[D]');
  });
});
