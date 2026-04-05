import { test, expect } from '@playwright/test';

// Runs ONCE before all tests
test.beforeAll(async () => {
  console.log('🔵 Before All Tests');
});

// Runs BEFORE EACH test
test.beforeEach(async ({ page }) => {
  console.log('🟡 Before Each Test');
  await page.goto('https://the-internet.herokuapp.com/login');
});

// Runs AFTER EACH test
test.afterEach(async () => {
  console.log('🟠 After Each Test');
});

// Runs ONCE after all tests
test.afterAll(async () => {
  console.log('🔴 After All Tests');
});

// ---------- TESTS (MANDATORY) ----------

test('Login page title check', async ({ page }) => {
  await expect(page).toHaveTitle('The Internet');
});

test('Login form is visible', async ({ page }) => {
  await expect(page.locator('#login')).toBeVisible();
});
