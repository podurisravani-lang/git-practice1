import { test, expect } from '@playwright/test';

test('Checkbox - single selection', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // Select one checkbox (Cricket)
  await page.locator("//input[@value='Cricket']").check();

  // Assertion - verify checkbox is checked
  await expect(page.locator("//input[@value='Cricket']")).toBeChecked();

  // Pause to see action
  await page.waitForTimeout(3000);
});
