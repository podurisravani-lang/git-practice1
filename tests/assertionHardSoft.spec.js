import { test, expect } from '@playwright/test';

test('Hard and Soft Assertion Demo', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/login');

  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');

  await page.locator('button[type="submit"]').click();

  const flash = page.locator('#flash');

  // HARD assertion (critical)
  await expect(flash)
    .toContainText('You logged into a secure area!');

  // SOFT assertion (additional validation)
  await expect.soft(flash)
    .toContainText('secure');

  console.log('Test completed successfully');
});
