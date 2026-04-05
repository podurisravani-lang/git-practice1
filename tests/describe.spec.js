import { test, expect } from '@playwright/test';

test.describe('Login Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
  });

  test('Check page title', async ({ page }) => {
    await expect(page).toHaveTitle('The Internet');
  });

  test('Login form is visible', async ({ page }) => {
    await expect(page.locator('#login button')).toBeVisible();
  });

});
