import { test, expect } from '@playwright/test';

test('Assertions Demo', async ({ page }) => {

  // 1. Open test page
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2. HARD ASSERT – Check page title
  await expect(page).toHaveTitle('The Internet');

  // 3. HARD ASSERT – Username input visible
  const username = page.locator('#username');
  await expect(username).toBeVisible();

  // 4. HARD ASSERT – Password input enabled
  const password = page.locator('#password');
  await expect(password).toBeEnabled();

  // 5. Fill login form
  await username.fill('tomsmith');
  await password.fill('SuperSecretPassword!');

  // 6. Click Login
  await page.locator('button[type="submit"]').click();

  // 7. HARD ASSERT – Success message
  const successMsg = page.locator('#flash');
  await expect(successMsg).toContainText('You logged into a secure area');

  // 8. SOFT ASSERT – URL check (test will NOT fail if this fails)
  await expect.soft(page).toHaveURL(/secure/);

  // 9. Wait just to see result
  await page.waitForTimeout(3000);
});
