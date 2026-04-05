import { test } from '@playwright/test';

test('Single Frame', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Frames.html');

  // Switch to frame using name or index
  const frame = page.frame({ name: 'SingleFrame' });

  // Action inside frame
  await frame.locator('input[type="text"]').fill('Hello Frame');

  await page.waitForTimeout(3000);
});
