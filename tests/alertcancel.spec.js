import { test } from '@playwright/test';

test('Confirm Alert - OK', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog', async (dialog) => {
  await dialog.dismiss(); // Cancel
  });

  await page.locator('#confirmBtn').click();

  await page.waitForTimeout(3000);
});


