// tests/login_fill.spec.js
import { test, expect } from '@playwright/test';

test('Fill username and password and click login', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('input[name="username"]', 'tomsmith');
  await page.fill('input[name="password"]', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  // Verify successful login
  await expect(page.locator('.flash.success')).toBeVisible();
});