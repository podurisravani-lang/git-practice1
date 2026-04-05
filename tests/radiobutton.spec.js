import { test, expect } from '@playwright/test';

test('Radio button - Male', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // Select Male radio button
  await page.locator("//input[@value='Male']").check();

  // Assertion
  await expect(page.locator("//input[@value='Male']")).toBeChecked();

  // Pause to see action
  await page.waitForTimeout(3000);
  
});
