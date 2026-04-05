import { test } from '@playwright/test';

test('Confirm Alert - OK', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
    await dialog.accept(); // OK
  });

  await page.locator('#confirmBtn').click();

  await page.waitForTimeout(3000);
});
