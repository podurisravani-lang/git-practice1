import { test, expect } from '@playwright/test';

test('Checkbox - multiple selection', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  const cricket = page.locator("//input[@value='Cricket']");
  const movies  = page.locator("//input[@value='Movies']");
  const hockey  = page.locator("//input[@value='Hockey']");

  // Select multiple checkboxes
  await cricket.check();
  await movies.check();

  // Assertions
  await expect(cricket).toBeChecked();
  await expect(movies).toBeChecked();
  await expect(hockey).not.toBeChecked();

  await page.waitForTimeout(3000);
});

