import { test, expect } from '@playwright/test';

test('Checkbox - loop through all', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // Get all hobby checkboxes
  
  const checkboxes = page.locator("//input[@type='checkbox']");

  const count = await checkboxes.count();
  console.log('Total checkboxes:', count);

  // Loop through each checkbox
  
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }


  await page.waitForTimeout(3000);

});



