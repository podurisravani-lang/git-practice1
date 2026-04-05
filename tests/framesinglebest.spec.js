import { test } from '@playwright/test';

test('Single Frame using frameLocator', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Frames.html');

  await page
    .frameLocator('#singleframe')
    .locator('input')
    .fill('Playwright Frame');

  await page.waitForTimeout(3000);
});
