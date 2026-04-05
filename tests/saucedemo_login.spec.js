// tests/saucedemo_login.spec.js
import { test, expect } from '@playwright/test';

test('saucedemo login works for standard_user', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('input[data-test="username"]', 'standard_user');
  await page.fill('input[data-test="password"]', 'secret_sauce');
  await page.click('input[data-test="login-button"]');

  await expect(page.locator('.title')).toHaveText('Products');
});
