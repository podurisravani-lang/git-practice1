import { test, expect } from '@playwright/test';

test('Hidden dropdown - stable version', async ({ page }) => {

  // 1️⃣ Open login page
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  // 2️⃣ Login
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  // 3️⃣ WAIT for dashboard element (NOT URL)
  await expect(
    page.locator('span:has-text("Admin")')
  ).toBeVisible({ timeout: 15000 });

  // 4️⃣ Click Admin
  await page.locator('span:has-text("Admin")').click();

  // 5️⃣ Wait for Job Titles menu
  await expect(
    page.locator('span:has-text("Job")')
  ).toBeVisible();

  await page.locator('span:has-text("Job")').click();
  await page.locator('a:has-text("Job Titles")').click();

  // 6️⃣ Click hidden dropdown
  const dropdown = page.locator('.oxd-select-text').first();
  await dropdown.click();

  // 7️⃣ Select value from hidden list
  const option = page.locator(
    '.oxd-select-dropdown span',
    { hasText: 'Chief Executive Officer' }
  );

  await expect(option).toBeVisible();
  await option.click();

  // 8️⃣ Just to see result
  await page.waitForTimeout(3000);
});
