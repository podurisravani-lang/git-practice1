import { test } from '@playwright/test';

test('Dynamic attribute handling - FIXED', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // First Name - using placeholder (correct)
  await page.locator("//input[@placeholder='First Name']").fill('Avyaan');

  // Last Name
  await page.locator("//input[@placeholder='Last Name']").fill('Tester');

  // Email - dynamic name
  await page.locator("//input[@type='email']").fill('test@gmail.com');

  await page.waitForTimeout(3000);
});
