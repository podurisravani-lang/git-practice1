import { test } from '@playwright/test';

test('Keyboard actions', async ({ page }) => {

  await page.goto('https://www.google.com');

  // Focus search box
  await page.locator('textarea[name="q"]').click();

  // Type text
  await page.keyboard.type('playwright');

  // Press Enter
  await page.keyboard.press('Enter');

  await page.waitForTimeout(3000);

  // Select all text
  await page.keyboard.press('Control+A');

  // Delete text
  await page.keyboard.press('Backspace');

  await page.waitForTimeout(2000);
});
