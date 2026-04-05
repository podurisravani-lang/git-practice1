import { test } from '@playwright/test';

test('Prompt Alert', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
    await dialog.accept('Avyaan'); // input text
  });

  await page.locator('#promptBtn').click();

  await page.waitForTimeout(3000);
});
