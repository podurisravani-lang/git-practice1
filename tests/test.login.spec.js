

// tests/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  test.beforeEach(async ({ page }) => {
    // adjust the path if the login page is not at the site root
    await page.goto('https://example.com/login');
  });

  test('login form is visible', async ({ page }) => {
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('can log in with valid credentials', async ({ page }) => {
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    // replace with whatever URL or element indicates a successful login
    await expect(page).toHaveURL('https://example.com/dashboard');
  });
});