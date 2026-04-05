import { test } from '@playwright/test';

test('Simple Alert', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // Listen to alert BEFORE clicking
  page.on('dialog', async (dialog) => {
    console.log('Alert message:', dialog.message());
    await dialog.accept(); // OK
  });

  // Click alert button
  await page.locator('#alertBtn').click();

  await page.waitForTimeout(3000);
});
